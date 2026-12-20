Done when: my forked academy repo is cloned and open in Claude Code, my permission rules are in place, and the `venture/` skeleton with an honest founder bio and a decision log from the co-founder interview is committed and pushed by me, with me able to explain fork, clone, diff, commit and push in my own words.

# Step 01 notes: Your Founder Workspace

## What I did

- Forked the academy repo, cloned it with GitHub Desktop, and opened the folder in Claude Code (Code tab of Claude Desktop).
- Had my co-founder explain fork, clone, diff, commit and push in plain words, using this repo.
- Reviewed my permission rules and added the two that were missing.
- Created the `venture/` skeleton: `CLAUDE.md`, `AGENTS.md`, `docs/decision-log.md`, an empty `evidence/`, and `founder-bio.md`.
- Wrote the four-part brief for my founder bio with my co-founder asking me one question at a time.
- Sat the co-founder interview: ten questions on Ledger Desk.
- Read the diff in GitHub Desktop and committed it myself as `step-01: founder workspace`.

## Permissions: what Claude may run without asking

From `.claude/settings.local.json`, which is git-ignored, so it stays on my computer only. The rules apply to both Bash and PowerShell.

**Allowed without asking:**

- `npm test`
- `npm run dev`
- `npx cf dev`

**Must ask me first:** deploys, rollbacks, deletes, D1 and Neon database commands, `psql`, migrations, deleting a git branch, deleting files (`rm`, `Remove-Item`, `del`, `git rm`, `git clean`), and installing anything (`npm install`, `npm ci`, `npm add`, `npm uninstall`, `pip install`, `winget install`).

**Never allowed:** `git commit`, `git push`, and creating or changing Cloudflare secrets.

I added the delete and install rules in this step, because the first two were missing. Step 1 asks for them.

What these rules do not cover: they match the words of a command, so a script that deletes a file from inside is not caught. Reading the diff before every commit is still my job.

## Founder bio: Dr. Gilsdorf rounds

`venture/founder-bio.md`, written from my own four-part brief. Two rounds.

| Area | Round 1 | Round 2 | Evidence for round 2 |
| --- | --- | --- | --- |
| Clear | 8/10 | 9.5/10 | The ask is in the heading, and each section does one job |
| Specific | 8/10 | 8.5/10 | The register-then-software example is real, but there is no figure for how much time it took |
| Honest | 7/10 | 9.5/10 | Ledger Desk is named as the current project, Stockroom is called a learning project, and "no customers and no finished product" is stated plainly |

**What changed between the rounds:** round 1 did not mention Ledger Desk at all, made Stockroom read like a finished product, and buried the actual request in the last paragraph. Round 2 names Ledger Desk, calls Stockroom a learning project, and puts the request in the heading and in a section of its own.

**Why I stopped at two rounds:** "Specific" can only rise if I supply a real figure for the time fee entry took, and I don't remember one. My co-founder is not allowed to invent it.

**Caution:** these grades are my co-founder's own, so they are not independent evidence. I have not shown this bio to a second AI or to a real person yet, so I am treating the round 2 numbers as one opinion from inside the repo, not as proof that the bio works. The real check is whether someone who does not know me reads it and still understands what I am asking for.

## Co-founder interview

Ten questions on Ledger Desk. The decisions went into `venture/docs/decision-log.md`, with the three open questions below the table.

What we agreed:

1. Ledger Desk stays the venture; school owners are for later.
2. First customer: a kiryana shop whose owner works alone and keeps credit in a register.
3. The problem: credit has no system, it is hard to track and hard to chase. I saw this in a relative's stationery shop, not in a kiryana shop.
4. Build the full outstanding balance first; reminders later, with the shopkeeper's approval.
5. Three-month target: one real shop's credit running in Ledger Desk.

My test: if fewer than five of five kiryana owners say credit is a big problem and that they have already tried to solve it, I change the customer or the problem.

The three open questions: why a kiryana owner would pay, how we beat the register, and who teaches and confirms the bookkeeping.

**Where my co-founder disagreed with me:** I first set "talk to five shopkeepers" as the three-month target. It argued that those five conversations are one or two weeks of work and are already my test, so they cannot also be the target. I raised it to one real shop using it.

## Practice questions

Practice: 9 of 11 (1 B, 2 D, 3 A, 4 A C, 5 A, 6 B, 7 C, 8 B, 9 D, 10 D, 11 A)

Missed: 4 (Domain 1, 1.1, re-read Key concepts), 9 (Domain 1, 1.1, re-read Key concepts)

Answered one at a time with the practice-questions skill, with my co-founder explaining each question after I had answered it. The skill's self-test fails on Windows, so the score was checked against the answer key in the step's README.

## What I would do differently

- I would write the bio honestly in round 1 instead of fixing it in round 2. I already knew Ledger Desk has no customers, I just did not want to type it.
- I would note the real numbers while the work is happening. I lost the "Specific" point because I never wrote down how long the school fee entry took by hand, and now I cannot get that figure back.
- I would stop debugging a broken tool sooner. The practice-questions self-test fails on Windows and I wasted time on it before using the answer key in the README.

## Reflection

- What I learned: git is only four steps for me right now. Fork is my copy, clone brings it to my laptop, diff shows what changed, commit saves it with a reason. The permission file is my own brake, not a limit on Claude.
- What was hard, and how I got past it: writing an honest bio. Saying "no customers and no finished product" felt bad, so my first draft hid it. I got past it by letting my co-founder grade the draft instead of arguing with it.
- What I will learn next on my own: how to ask five kiryana owners about credit without pushing them to the answer I want. I also need to re-read Domain 1, 1.1, because both my wrong answers came from there.