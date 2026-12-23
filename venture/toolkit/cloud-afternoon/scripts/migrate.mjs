// Runs the migration, then gives the Worker's role a random password and writes
// its connection string into .dev.vars. Never prints a secret.
import { randomBytes } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { Client } from "@neondatabase/serverless";

process.loadEnvFile(".dev.vars");
const adminUrl = process.env.MIGRATION_DATABASE_URL;
if (!adminUrl) {
	throw new Error("MIGRATION_DATABASE_URL is empty in .dev.vars. Paste the Neon string there.");
}

const client = new Client(adminUrl);
await client.connect();
try {
	const { rowCount } = await client.query(
		"select 1 from pg_roles where rolname = 'toolkit_worker'",
	);
	if (rowCount === 0) {
		await client.query(readFileSync("migrations/0001_notes.sql", "utf8"));
		console.log("Migration applied.");
	} else {
		console.log("Migration was already applied. Setting a new Worker password only.");
	}

	// Hex only, so it is safe inside the quotes. ALTER ROLE takes no parameters.
	const password = randomBytes(32).toString("hex");
	await client.query(`alter role toolkit_worker password '${password}'`);

	const workerUrl = new URL(adminUrl);
	workerUrl.username = "toolkit_worker";
	workerUrl.password = password;
	const file = readFileSync(".dev.vars", "utf8");
	const line = /^DATABASE_URL=.*$/m;
	if (!line.test(file)) {
		throw new Error("No DATABASE_URL line in .dev.vars.");
	}
	writeFileSync(
		".dev.vars",
		file.replace(line, () => `DATABASE_URL="${workerUrl.href}"`),
	);
	console.log("DATABASE_URL written to .dev.vars for role toolkit_worker.");
} finally {
	await client.end();
}
