import { env, exports } from "cloudflare:workers";
import { readRows } from "./rows.ts";

export { CompanyCounter } from "./company-counter.ts";

const COMPANY = /^[a-z0-9-]{1,40}$/;
const COUNT_PREFIX = "/count/";

function badCompany(): Response {
	return Response.json(
		{ error: "Use 1 to 40 lowercase letters, digits or hyphens." },
		{ status: 400 },
	);
}

// Toolkit only: here the caller names the company, in the path or in a test
// header. From step 20 on, it always comes from the signed-in user.
export default {
	async fetch(request): Promise<Response> {
		const { pathname } = new URL(request.url);

		if (pathname === "/hello") {
			return new Response("Hello from ledger-desk-toolkit");
		}

		if (pathname.startsWith(COUNT_PREFIX)) {
			const company = pathname.slice(COUNT_PREFIX.length);
			if (!COMPANY.test(company)) {
				return badCompany();
			}
			const counter = exports.CompanyCounter.getByName(`company:${company}`);
			return Response.json({ company, count: await counter.increment() });
		}

		if (pathname === "/rows") {
			const company = request.headers.get("x-test-company") ?? "";
			if (!COMPANY.test(company)) {
				return badCompany();
			}
			return Response.json({ company, rows: await readRows(env.DATABASE_URL, company) });
		}

		return new Response("Not found", { status: 404 });
	},
} satisfies ExportedHandler;
