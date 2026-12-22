# Check of step-03-code-you-can-direct before commit

Checked on 22 December 2026 with the work-checker skill. Pass and fail come from the code's
report, [`step-check.md`](step-check.md) (no AI in it, saved unedited). The leads in part 2 are
your AI's reading: check each quote yourself before you act on it.

**Where it ran:** Claude Code in your fork, with `--run`. `--run` had nothing to run: it looks
for `venture/product/`, which does not exist until step 16, so **the 12 passing tests in
`venture/toolkit/payment-match/` were not verified by the code half.** They were run separately
in this session (`npm test` → `Tests 12 passed (12)`, `npm run typecheck` clean).

**A warning about the code half.** `selftest` reports **47 of 51 tests passed** on this machine.
The four that fail are "checks venture/CLAUDE.md when the checklist names it", "a key in a
git-ignored, untracked .dev.vars is not an exception", "finds a file the checklist names inside
venture/" and "--run reports a passing typecheck". Three of those are about finding files inside
`venture/`, so a "yes" on a file check is weaker evidence than usual here, and a missing file
could in principle be missed. In this step it did find both files it names
(`venture\toolkit\payment-match\SPEC.md`, `...\REVIEW.md`), so the failure did not bite, but the
skill's own rule is not to trust the code half while its self-test fails.

## 1. What the code found

**0 exceptions**, on the second run, after the practice score was recorded.

The first run had one: "NOTES.md: no `Practice: N of M` line". The ten questions were then
answered (9 of 10) and the score and the missed question written into `NOTES.md`, so the
exception closed. Both runs are in `step-check.md`, which holds only the latest.

## 2. Your AI's review: leads to check yourself

In the README's order.

- [ ] **Your fork is synced with the academy repo.** Not synced: `git rev-list --count
  HEAD..upstream/main` is **6**. The six commits touch `README.md`, `AGENTS.md`, `SUBMITTING.md`,
  `docs/` and the READMEs of steps 17, 34, 36 and 46 — **none of them touches step 3 or the
  toolkit**, so syncing will not change this step's instructions under you.
- [ ] **Work committed in `venture/`, notes in this step's `NOTES.md`.** Not yet: the code counts
  "5 changed or new file(s) in the step folder or venture/ not committed yet". They are
  `NOTES.md`, `SPEC.md`, `match.test.ts` (modified) and `REVIEW.md`, `match.ts` (new).
- [ ] **No secrets, personal details or customer data.** Code: none found. A separate grep of the
  six files you wrote for key-shaped strings, emails and phone numbers also found nothing. Every
  amount, id and date in the spec and the tests is made up (`C-1`, `E1`, December 2026).
- [ ] **`SPEC.md` has at least six cases, including at least two awkward ones.** 12 cases, 5 of
  them marked. Quote: "| 12 | **Awkward.** `E2` and `E10`, both 11 Dec, both 1,000, `E10` passed
  first." (`venture/toolkit/payment-match/SPEC.md`, case table).
- [ ] **The tests were committed before the code, or `NOTES.md` explains how you know.** Both.
  `git ls-tree -r c452908 -- venture/toolkit/payment-match` lists `SPEC.md`, `match.test.ts`,
  `package.json`, `package-lock.json`, `tsconfig.json` and **no `match.ts`**, and `NOTES.md` has
  a section "How I know the tests were written first" that gives that evidence.
- [ ] **All tests pass, and the diff shows Claude didn't change your tests.** `npm test` →
  `Tests 12 passed (12)`; `git diff --stat HEAD -- match.test.ts` → **11 insertions, 0
  deletions**, the one new case 12. No existing test was altered. Read the two modified files in
  GitHub Desktop yourself before you commit: that diff is the evidence the checklist means.
- [ ] **`REVIEW.md` uses the checklist and names one mistake Claude made that your review
  caught.** Sections 1 to 5 are the README's five questions in your answers; section 6 is the
  mistake. Quote: "**Entry ids are sorted as words, not as numbers.** … All eleven tests passed
  anyway" (`venture/toolkit/payment-match/REVIEW.md`, line 58).
- [ ] **`NOTES.md` starts with the "Done when" sentence, and records what you did, the Gilsdorf
  grades with evidence, and what you would do differently.** All four are there. **One blank
  left:** "Hours: in class ___ · at home ___ · with real people 0 · total ___". Only you know
  those numbers, and the academy uses them to find steps that run too long.
- [ ] **Practice questions, your score out of ten and the domains of any misses.** Recorded:
  "Practice: 9 of 10 (1 B, 2 B, 3 C D, …)" and "Missed: 1 (Domain 1, 1.2, re-read Key concepts)"
  (`NOTES.md`, Practice questions). All ten are Domain 1, objective 1.2. The one miss is question
  1, on the order of work in the build method, which is the step's own subject; `NOTES.md` says in
  your own terms why the right answer is right. Note that the skill's `selftest` crashes on this
  machine (the mock part, the same Windows fault your step 2 notes record), so each verdict was
  also checked against the README's key.
- [ ] **Decision log: the step's main decision is yours.** Quote: "| 2026-12-22 | Allocate oldest
  entry first (FIFO), but a payment that names a specific entry overrides FIFO | … | **Me**, with
  the override as the co-founder's suggestion I accepted |" (`venture/docs/decision-log.md`, line
  17). Nine rows are dated 22 December 2026, and four of them record that the spec and the tests
  were written by the co-founder at your instruction.
- [ ] **Reflection: three lines in your own words.** Present. The first two are your sentences
  from this session ("spec ke lafz ghalat hon to code bhi ghalat hoga"; "green tests mein bug
  dhoondna mushkil tha … code khud parh kar nikla"), written up in English by your co-founder.
  The third was drafted from what your own step 2 notes already named as outstanding, and you
  kept it. Read all three and change any word that is not yours.
- [ ] **Tagged `step-03-done` and pushed.** Not yet, and `main` is also **1 commit ahead of
  `origin/main`**: commit `c452908` has not been pushed either.

Other leads:

- [ ] **The departure from the step's method is the thing a grader will look at first.**
  `SPEC.md` and `match.test.ts` were written by your co-founder, not by you. The step exists to
  put something independent of the AI in front of the AI's code; with all three written by the
  same tool, your own review was the only independent check left. This is recorded honestly in
  four decision-log rows and in a header at the top of each file, and `NOTES.md` says what it
  cost ("nothing in this folder was written by a different mind from the one that wrote the
  code"). It is your call whether to leave it that way, and the honest record is what makes it
  defensible. Quote: "The academy's method asks the founder to write the spec and the tests by
  hand; I chose otherwise" (`venture/toolkit/payment-match/match.test.ts`, line 4).
- [ ] **Five weaknesses are deliberately left unfixed.** `REVIEW.md` lists them: no whole-number
  check on `amountPaisa`, zero outstanding produces a junk allocation, negative outstanding would
  allocate more than was paid, duplicate entry ids are undefined, and no test proves your input
  array is not reordered. Nothing calls `matchPayment` yet, so none is reachable today. Decide
  whether step 4 fixes them or whether they wait for the step that first calls this function.

## 3. Not checked

- The 12 tests and the typecheck: **not run by the code half** (it only runs them in
  `venture/product/`, which arrives in step 16). They were run in this session instead.
- Whether each test proves what its name claims: read case 7 and case 12 yourself, the two that
  pass entries in a deliberately wrong order.
- Whether a real shopkeeper would accept FIFO with a reference override. Nothing here is evidence
  from a real person; that starts in step 11.
- Whether the bookkeeping is right. The spec is your co-founder's draft as domain expert and no
  accountant has confirmed it, which the decision log already says ("None yet; this is the
  co-founder's bookkeeping draft, unconfirmed by an accountant").

## 4. Your decisions

- [ ] Fill the Hours line in `NOTES.md`: it is the last blank in the file.
- [ ] Sync the fork with the academy repo (6 commits behind), in GitHub Desktop.
- [ ] Read the whole diff in GitHub Desktop, then commit, tag `step-03-done` and push.
- [ ] Decide whether the five left-over weaknesses are fixed in step 4 or later, and record that
  as a new dated row if you decide to leave them.
