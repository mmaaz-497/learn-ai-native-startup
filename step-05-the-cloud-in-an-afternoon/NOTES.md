Done when: a Cloudflare billing notification was set before the first deploy; the deployed Worker answers `/hello`, `/count/<company>` and `/rows`; tests prove that company A cannot read or write company B's rows and that a query with no company set returns nothing, with the row-level security tests seen failing before they passed; `cloud.png` shows `/rows`; and `CLEANUP.md` records every resource as deleted by me.

*(Drafted by my co-founder at my instruction, not written by me. Recorded in the decision log.)*

Route: *to fill in: Semester edition / Fast track / On my own*
Hours: *to fill in*

# Step 05 notes: The Cloud in an Afternoon

## Before the first deploy

- [x] Cloudflare account ready, and `cf` signed in to it
- [x] Cloudflare billing notification set on 23 December 2026, before any deploy in this step: a `billing_budget_alert` that emails me when the account's total usage charges reach $5. Cloudflare's own auto-created budget alert ($10, $20, $50 and $100) was already on, and stays on. The step names `billing_usage_alert`, which watches one product; the budget alert watches total spend in dollars. An alert only tells me; it does not stop spending
- [x] Neon account ready, on the Free plan
- [x] Neon Free plan limits, read by my co-founder from [Neon's plans page](https://neon.com/docs/introduction/plans) on 23 December 2026, not from my own dashboard: $0 a month; 100 CU-hours of compute per project a month, up to 2 CU, sleeping after 5 minutes idle; 1 GB of Postgres storage per project (20 GB across all projects), and writes that need more fail; 5 GB of outgoing data per project a month, after which the compute is suspended

## What I did

*(Drafted by my co-founder from what was run on 23 December 2026. Deleting is still to come.)*

`venture/toolkit/cloud-afternoon/` holds a Worker named `ledger-desk-toolkit`, deployed on 23 December 2026 at `https://ledger-desk-toolkit.maaz-mcp.workers.dev` until I delete it:

- `/hello` answers with a greeting.
- `/count/<company>` adds one to a Durable Object named `company:<company>`. The name decides whose counter it is, so whoever picks the name picks the company.
- `/rows` reads the Neon table `notes` for the company in the `x-test-company` header. Its query has no `WHERE`, so the policy in the database does all the filtering.

To run it, from that folder: `npm test` (the routes), `npm run test:wall` (the wall in Neon) and `npm run dev`.

### The wall, proved

`test/wall.mjs` checks four things on the real Neon table: company A sees only its own rows; asking for company B's rows returns nothing; no company set returns nothing; and company A cannot write a row for company B. Each runs as two roles.

| Role | With `FORCE` | Without `FORCE` |
| --- | --- | --- |
| `toolkit_owner`, which owns the table | 4 of 4 pass | **0 of 4 pass** |
| `toolkit_worker`, which the Worker uses | 4 of 4 pass | 4 of 4 pass |

`npm run prove:force` repeats this: it removes `FORCE`, runs the tests, always puts it back, and deletes the row the broken wall let in.

The Worker's role passes either way because it does not own the table, so `ENABLE` alone filters it. `FORCE` matters for the owner. Neon's own role, `neondb_owner`, has `BYPASSRLS` and is never filtered, so the Worker must never use its connection string.

### The deploy

Cloudflare refuses the first deploy of a new Worker whose required secret is missing, and a secret cannot be set before the Worker exists. So I ran `cf deploy --secrets-file` myself, with a git-ignored file that held only the `toolkit_worker` connection string, never Neon's own role.

Called on the public address: `/hello` answered; `/count/shop-a` gave 1, 2 and then 3, with `/count/shop-b` at 1 in between; `/rows` gave `shop-a` its two rows and `shop-b` its one; `shop-a` asking for `/rows?company=shop-b` still got only its own; and no company got a 400.

**A limit of this toolkit:** the caller names the company in a header, so anyone who knows the address can read either made-up company's rows. The database wall holds, but it trusts whoever sets the company. From step 20 on, that comes from the sign-in.

## Dr. Gilsdorf rounds

*To fill in.*

## What I would do differently

*To fill in.*

## Practice

Practice: *to fill in*
Missed: *to fill in*

## Reflection

- What I learned:
- What was hard, and how I got past it:
- What I will learn next on my own:
