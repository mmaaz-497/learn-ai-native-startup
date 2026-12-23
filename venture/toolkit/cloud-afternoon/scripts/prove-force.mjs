// Shows that the wall tests notice a missing FORCE: removes it, runs them,
// then always puts it back and deletes the row the broken wall let in.
import { spawnSync } from "node:child_process";
import { neon } from "@neondatabase/serverless";

process.loadEnvFile(".dev.vars");
const sql = neon(process.env.MIGRATION_DATABASE_URL);
const wall = () => spawnSync(process.execPath, ["--test", "test/wall.mjs"], { stdio: "inherit" });

let withoutForce;
try {
	console.log("\n=== WITHOUT FORCE ROW LEVEL SECURITY ===");
	await sql`alter table notes no force row level security`;
	withoutForce = wall().status;
} finally {
	await sql`alter table notes force row level security`;
	const removed =
		await sql`delete from notes where company_id = 'shop-b' and body = 'Made-up intruder' returning body`;
	console.log(`FORCE is back on. Intruder rows deleted: ${removed.length}`);
}

console.log("\n=== WITH FORCE ROW LEVEL SECURITY ===");
const withForce = wall().status;
if (withoutForce === 0 || withForce !== 0) {
	throw new Error("Expected failures without FORCE and none with it.");
}
console.log("Proved: the tests fail without FORCE and pass with it.");
