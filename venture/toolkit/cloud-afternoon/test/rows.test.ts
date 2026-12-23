import { env, exports } from "cloudflare:workers";
import { expect, it } from "vite-plus/test";

// These read the real Neon table, so they need DATABASE_URL in .dev.vars. The
// step deleted that database: without it they are reported as skipped, not passed.
const wall = it.skipIf(!env.DATABASE_URL);

async function rows(company: string, path = "/rows"): Promise<Array<unknown>> {
	const response = await exports.default.fetch(`https://example.com${path}`, {
		headers: { "x-test-company": company },
	});
	expect(response.status).toBe(200);
	const body = await response.json<{ rows: Array<unknown> }>();
	return body.rows;
}

const shopA = [
	{ company_id: "shop-a", body: "Made-up note 1 of shop A" },
	{ company_id: "shop-a", body: "Made-up note 2 of shop A" },
];

wall("gives each company only its own rows", async () => {
	expect(await rows("shop-a")).toEqual(shopA);
	expect(await rows("shop-b")).toEqual([
		{ company_id: "shop-b", body: "Made-up note 1 of shop B" },
	]);
});

wall("gives company A nothing of company B's, even when the address asks for it", async () => {
	expect(await rows("shop-a", "/rows?company=shop-b")).toEqual(shopA);
});

wall("gives an unknown company no rows", async () => {
	expect(await rows("shop-nobody")).toEqual([]);
});
