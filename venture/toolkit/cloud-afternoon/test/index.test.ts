import { evictDurableObject } from "cloudflare:test";
import { exports } from "cloudflare:workers";
import { expect, it } from "vite-plus/test";

async function get(path: string): Promise<Response> {
	return exports.default.fetch(`https://example.com${path}`);
}

interface Count {
	company: string;
	count: number;
}

async function count(company: string): Promise<Count> {
	const response = await get(`/count/${company}`);
	expect(response.status).toBe(200);
	return response.json<Count>();
}

// Counters outlive a test, so each test uses companies no other test uses.
it("says hello", async () => {
	const response = await get("/hello");
	expect(response.status).toBe(200);
	expect(await response.text()).toBe("Hello from ledger-desk-toolkit");
});

it("keeps two companies' counters apart", async () => {
	expect(await count("shop-a")).toEqual({ company: "shop-a", count: 1 });
	expect(await count("shop-a")).toEqual({ company: "shop-a", count: 2 });
	expect(await count("shop-b")).toEqual({ company: "shop-b", count: 1 });
	expect(await count("shop-a")).toEqual({ company: "shop-a", count: 3 });
	expect(await count("shop-b")).toEqual({ company: "shop-b", count: 2 });
});

it('keeps a company\'s count in the object named "company:<company>", even after it leaves memory', async () => {
	await count("shop-evicted");
	await evictDurableObject(exports.CompanyCounter.getByName("company:shop-evicted"));
	expect(await count("shop-evicted")).toEqual({ company: "shop-evicted", count: 2 });
	expect(await exports.CompanyCounter.getByName("company:shop-evicted").increment()).toBe(3);
});

it("loses no count when requests arrive together", async () => {
	await Promise.all(Array.from({ length: 10 }, async () => count("shop-busy")));
	expect(await count("shop-busy")).toEqual({ company: "shop-busy", count: 11 });
});

it.each(["/count/", "/count/Shop-A", "/count/shop%20a", "/count/shop-busy/extra"])(
	"refuses the company name in %s",
	async (path) => {
		expect((await get(path)).status).toBe(400);
	},
);

it("answers 404 for an unknown route", async () => {
	expect((await get("/nothing-here")).status).toBe(404);
});

it.each([undefined, "", "Shop A"])("refuses /rows for the company header %s", async (company) => {
	const headers = company === undefined ? undefined : { "x-test-company": company };
	const response = await exports.default.fetch("https://example.com/rows", { headers });
	expect(response.status).toBe(400);
});
