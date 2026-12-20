# Check of step-01-your-founder-workspace before commit

Third check, 20 December 2026, with the work-checker skill. Pass and fail come from the code's report, [`step-check.md`](step-check.md) (no AI in it, saved unedited). The leads in part 2 are your AI's reading: check each quote yourself before you act on it. This AI also helped write the work it is reviewing.

**Where it ran:** Claude Code in your fork, with `--run` and git checks. There is no product yet, so no typecheck or tests apply. The checker's self-test was not run by the AI (it runs `git commit` in a temporary folder), and there is no record here that you have run it.

**Ready to commit:** yes. The code found nothing, and no lead below blocks a commit.

## 1. What the code found

0 exceptions.

## 2. Your AI's review: leads to check yourself

Submission checklist:

- [ ] **Fork synced.** Can't tell from the files.
- [ ] **Work committed, with notes.** Not yet: commit `NOTES.md`, the two check reports and `decision-log.md`.
- [ ] **No secrets, personal details or customer data.** The code found none. It does not look for names: see below.
- [ ] **`venture/CLAUDE.md`.** Evidence found: "Ledger Desk does the bookkeeping and the monthly close for small businesses and retailers."
- [ ] **First dated decision.** Evidence found: "2026-12-20 | Start with Ledger Desk, the academy's default venture" (`venture/docs/decision-log.md`, line 7).
- [ ] **A Gilsdorf round on the bio.** Evidence found: "| Honest | 7/10 | 9.5/10 |" (`NOTES.md`, line 41).
- [ ] **No permission to commit or push, and the allowed list.** Evidence found: "**Never allowed:** `git commit`, `git push`" (line 27).
- [ ] **"Done when" sentence, what you did, what you would do differently.** Evidence found (lines 1, 5 and 75).
- [ ] **Practice questions.** Evidence found: "Practice: 9 of 11" (line 69).
- [ ] **Reflection.** Evidence found (lines 83 to 85).
- [ ] **Tagged and pushed.** Not yet.

Other leads:

- [ ] **Who did what.** "my first draft hid it" (line 84): round 1 was drafted by your co-founder from your answers. "I wasted time on it" (line 79): your co-founder ran the failing self-test in step 1; say this only if you mean your own run in step 00.
- [ ] **Words in your log that were not yours.** Your AI wrote "A shopkeeper telling me the balance on its own is worth nothing to them without the reminders" (line 10) and "A shopkeeper raising money on their own in one of the five conversations" (line 12).
- [ ] **Empty cells.** "To add: founder" is still in the log (lines 7, 8, 11 and 12).
- [ ] **Your name in the bio.** `venture/founder-bio.md` has your own name, while `venture/CLAUDE.md` says "Never write a real person's name".

## 3. Not checked

Whether the fork is synced, the permission rules by running a blocked command, and what you have actually re-read.

## 4. Your decisions

- [ ] The empty and AI-written cells (`venture/docs/decision-log.md`).
- [ ] Whether your name stays in the bio.
