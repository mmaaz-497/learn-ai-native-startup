# Clean-up

Everything step 5 made outside this repo, how to delete it, and proof that it is gone. I delete each one myself; my co-founder only checks. Drafted by my co-founder on 23 December 2026.

**Not part of this step, so never touched:** the `learn-mcp-...` Workers in the same Cloudflare account, Cloudflare's auto-created budget alert, and any other Neon project.

| # | Resource | Where | How I delete it | Deleted | How we know it is gone |
| --- | --- | --- | --- | --- | --- |
| 1 | Worker `ledger-desk-toolkit`, with its address, versions and logs setting | Cloudflare | `npx cf workers delete ledger-desk-toolkit` | not yet | |
| 2 | Durable Object namespace `ledger-desk-toolkit_CompanyCounter`, with every counter | Cloudflare | Expected to go with the Worker; to be checked | not yet | |
| 3 | Secret `DATABASE_URL` on the Worker | Cloudflare | Expected to go with the Worker | not yet | |
| 4 | The Neon project made for this step, with the `notes` table, its made-up rows, and the roles `toolkit_owner` and `toolkit_worker` | Neon | Neon console: the project's settings, then delete the project | not yet | |
| 5 | `.dev.vars` and `.dev.vars.deploy`, which hold the connection strings | My computer | Delete both files, after the Neon project | not yet | |
| 6 | `cf`'s sign-in, kept in a plain text file | My computer | `npx cf auth logout`, last | not yet | |

**Kept on purpose, or my decision to make:** the budget alert "Academy step 5: 5 dollar budget alert". It costs nothing and warns me about later steps too.

After row 4, `npm run test:wall`, `npm run prove:force` and the three tests in `test/rows.test.ts` cannot pass any more, because the table they check is gone. Their results are recorded in step 5's `NOTES.md`.
