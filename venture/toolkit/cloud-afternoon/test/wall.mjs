// Proves the wall in the database itself, on the real Neon table.
// Run with: node --test test/wall.mjs
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { neon } from "@neondatabase/serverless";

process.loadEnvFile(".dev.vars");
const worker = neon(process.env.DATABASE_URL);
const admin = neon(process.env.MIGRATION_DATABASE_URL);

const roles = {
	// What the Worker uses. It doesn't own the table, so ENABLE alone filters it.
	toolkit_worker: { sql: worker, before: [] },
	// The table's owner. Only FORCE filters it, so these fail when FORCE is removed.
	toolkit_owner: { sql: admin, before: ["set local role toolkit_owner"] },
};

for (const [role, { sql, before }] of Object.entries(roles)) {
	const run = async (company, query, params = []) => {
		const setup = before.map((statement) => sql.query(statement));
		if (company !== undefined) {
			setup.push(sql.query("select set_config('app.company_id', $1, true)", [company]));
		}
		const who = sql.query("select current_user as name");
		const results = await sql.transaction([...setup, who, sql.query(query, params)]);
		assert.equal(results.at(-2)[0].name, role);
		return results.at(-1);
	};

	describe(`as ${role}`, () => {
		it("company A sees its own rows, and only those", async () => {
			const rows = await run("shop-a", "select company_id from notes");
			assert.equal(rows.length, 2);
			assert.ok(rows.every((row) => row.company_id === "shop-a"));
		});

		it("company A gets nothing when it asks for company B's rows", async () => {
			const query = "select * from notes where company_id = 'shop-b'";
			assert.equal((await run("shop-b", query)).length, 1, "company B's row must exist");
			assert.deepEqual(await run("shop-a", query), []);
		});

		it("no company set means no rows, not every row", async () => {
			assert.deepEqual(await run(undefined, "select * from notes"), []);
		});

		it("company A cannot write a row into company B's books", async () => {
			await assert.rejects(
				run("shop-a", "insert into notes (company_id, body) values ('shop-b', 'Made-up intruder')"),
				/violates row-level security policy/,
			);
		});
	});
}
