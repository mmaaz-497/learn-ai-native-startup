import { neon } from "@neondatabase/serverless";

export interface Note {
	company_id: string;
	body: string;
}

/**
 * Reads the notes of one company. The query has no WHERE clause on purpose:
 * the policy in the database decides which rows come back.
 */
export async function readRows(databaseUrl: string, company: string): Promise<Array<Note>> {
	const sql = neon(databaseUrl);
	const [, rows] = await sql.transaction([
		// `true` keeps the company inside this transaction only.
		sql`select set_config('app.company_id', ${company}, true)`,
		sql`select company_id, body from notes order by body`,
	]);
	return rows.map((row) => ({ company_id: String(row.company_id), body: String(row.body) }));
}
