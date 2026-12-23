Done when: a Cloudflare billing notification was set before the first deploy; the deployed Worker answers `/hello`, `/count/<company>` and `/rows`; tests prove that company A cannot read or write company B's rows and that a query with no company set returns nothing, with the row-level security tests seen failing before they passed; `cloud.png` shows `/rows`; and `CLEANUP.md` records every resource as deleted by me.

*(Drafted by my co-founder at my instruction, not written by me. Recorded in the decision log.)*

Route: On my own
Hours: in class 0 · at home about 3 · with real people 0 · total about 3

# Step 05 notes: The Cloud in an Afternoon

## Before the first deploy

- [x] Cloudflare account ready, and `cf` signed in to it
- [x] Cloudflare billing notification set on 23 December 2026, before any deploy in this step: a `billing_budget_alert` that emails me when the account's total usage charges reach $5. Cloudflare's own auto-created budget alert ($10, $20, $50 and $100) was already on, and stays on. The step names `billing_usage_alert`, which watches one product; the budget alert watches total spend in dollars. An alert only tells me; it does not stop spending
- [x] Neon account ready, on the Free plan
- [x] Neon Free plan limits, read by my co-founder from [Neon's plans page](https://neon.com/docs/introduction/plans) on 23 December 2026, not from my own dashboard: $0 a month; 100 CU-hours of compute per project a month, up to 2 CU, sleeping after 5 minutes idle; 1 GB of Postgres storage per project (20 GB across all projects), and writes that need more fail; 5 GB of outgoing data per project a month, after which the compute is suspended

## What I did

*(Drafted by my co-founder from what was run on 23 December 2026. Everything it made in the cloud was deleted the same day.)*

`venture/toolkit/cloud-afternoon/` holds a Worker named `ledger-desk-toolkit`, deployed on 23 December 2026 at `https://ledger-desk-toolkit.maaz-mcp.workers.dev` and deleted the same day:

- `/hello` answers with a greeting.
- `/count/<company>` adds one to a Durable Object named `company:<company>`. The name decides whose counter it is, so whoever picks the name picks the company.
- `/rows` reads the Neon table `notes` for the company in the `x-test-company` header. Its query has no `WHERE`, so the policy in the database does all the filtering.

To run it, from that folder: `npm install`, then `npm test` and `npm run dev`. With no database, `npm test` passes 12 tests and skips the 3 that read Neon, and `/rows` cannot answer.

To check the wall again: make a new, empty Neon project; copy `.dev.vars.example` to `.dev.vars` and paste the project's connection string as `MIGRATION_DATABASE_URL`; then run `npm run migrate`, `npm run test:wall` and `npm run prove:force`.

### The wall, proved

`test/wall.mjs` checks four things on the real Neon table: company A sees only its own rows; asking for company B's rows returns nothing; no company set returns nothing; and company A cannot write a row for company B. Each runs as two roles.

| Role | With `FORCE` | Without `FORCE` |
| --- | --- | --- |
| `toolkit_owner`, which owns the table | 4 of 4 pass | **0 of 4 pass** |
| `toolkit_worker`, which the Worker uses | 4 of 4 pass | 4 of 4 pass |

`npm run prove:force` repeats this: it removes `FORCE`, runs the tests, puts it back even when they fail, and deletes the row the broken wall let in. It counts any failure as proof, a lost connection included, so read which tests failed: on 23 December it was the four in the table, each for the right reason (company B's row came back, or the write was accepted).

The Worker's role passes either way because it does not own the table, so `ENABLE` alone filters it. `FORCE` matters for the owner. Neon's own role, `neondb_owner`, has `BYPASSRLS` and is never filtered, so the Worker must never use its connection string.

### The deploy

Cloudflare refuses the first deploy of a new Worker whose required secret is missing, and a secret cannot be set before the Worker exists. So I ran `cf deploy --secrets-file` myself, with a git-ignored file that held only the `toolkit_worker` connection string, never Neon's own role.

Called on the public address: `/hello` answered; `/count/shop-a` gave 1, 2 and then 3, with `/count/shop-b` at 1 in between; `/rows` gave `shop-a` its two rows and `shop-b` its one; `shop-a` asking for `/rows?company=shop-b` still got only its own; and no company got a 400. [cloud.png](cloud.png) shows `/rows` answering both companies.

**A limit of this toolkit:** the caller names the company in a header, so while it was live, anyone who knew the address could read either made-up company's rows. The database wall holds, but it trusts whoever sets the company. From step 20 on, that comes from the sign-in.

### Deleted

I deleted the Worker (its Durable Object and secret went with it), the Neon project, the two local files with connection strings and `cf`'s sign-in. My co-founder checked each one; [CLEANUP.md](../venture/toolkit/cloud-afternoon/CLEANUP.md) has the proof. The $5 budget alert stays on. The Neon tests cannot run again unless the project is made again.

### What the wall does not prove

- **Changes and deletes.** `toolkit_worker` may only read and add rows, so no test tries to change or delete another company's row.
- **A hijacked Worker.** The Worker sets the company itself, so code running inside it could set any company. The policy catches a forgotten filter, not a Worker under someone else's control.

## Dr. Gilsdorf rounds

Graded by my co-founder with the end-of-step prompt, on 23 December 2026. Two rounds. It also wrote the code, the tests and these notes, so the grades are not independent evidence.

| Area | Round 1 | Round 2 | Evidence for round 2 |
| --- | --- | --- | --- |
| Correctness | 7/10 | 9/10 | `npm test`: 12 pass, 3 skipped; type and lint checks clean. The wall tests passed 8 of 8 on Neon, and 4 failed without `FORCE`, before the database was deleted. Not 9.5: they cannot run again without a new database, and `prove:force` counts any failure as proof |
| Safety, tenant isolation and privacy | 9/10 | 9/10 | No secret, email or phone number found by the checker; neither Neon password format appears in the last five commits; the address still gives 404. Not 9.5: the limits under "What the wall does not prove" |
| Clarity for a reader | 8/10 | 9/10 | The notes now say how to run everything, how to build the database again and what was not proved. Not 9.5: my route, hours and reflection were still missing when it was graded; I added them afterwards |

**What round 1 found, all fixed:** `npm test` failed on a fresh copy because its database was deleted, and now skips those three tests openly; `CLEANUP.md` failed the formatting check; the notes did not say how to rebuild the database or what the wall leaves unproved; and the decision log still said the wall was untested.

**Why it stopped at two rounds:** what is left needs a new database, or me.

## What I would do differently

Kharch pehle dekhunga. (I will look at the cost first.)

*(I picked this from two short answers my co-founder suggested; the English is its translation.)*

## Practice

Practice: 9 of 10 (1 A, 2 C, 3 D, 4 C D, 5 A, 6 B, 7 D, 8 B, 9 C, 10 A)
Missed: 3 (Domain 1, 1.1, re-read Key concepts)

Answered on 23 December 2026, all ten in one go, before seeing the answers. My co-founder and I had talked through several of the same ideas earlier that day, so part of this score is fresh memory.

## Reflection

*(My own answers in Roman Urdu, with only the spelling tidied. The English in brackets is my co-founder's translation.)*

- What I learned: is mein apni app ko Cloudflare se connect karna aur Neon se connect karna seekha, jis mein cost napi ke user barhe to cost barhegi. (I learned to connect my app to Cloudflare and to Neon, and worked out the cost: as users grow, the cost grows.)
- What was hard, and how I got past it: kuch itna khas nahi. (Nothing in particular.)
- What I will learn next on my own: research ke cost kaise control ki ja sakti hai, best practices kya hain, aur koi masla aa jaye ya cost zyada lag rahi ho to kya karna hai. (Research how to control cost, what the best practices are, and what to do when something goes wrong or the cost is too high.)
