# Check of step 07 before commit

Checked on 24 December 2026 with the work-checker skill. Pass and fail come from the code's report, [`step-check.md`](step-check.md) (no AI in it, saved unedited). The leads in part 2 are your AI's reading: check each quote yourself before you act on it.

**Where it ran:** Claude Code in your fork, with `--run`. There is no product yet, so no typecheck or tests apply.

**A warning about the code half.** The checker's `selftest` passes 47 of 51 tests on this machine. The skill's own rule is not to trust the code half until that is fixed. The four failures are about finding files the checklist names, a git-ignored `.dev.vars` and the typecheck.

**Who reviewed:** the same AI that drafted the files, so this is not an independent review.

## 1. What the code found

The first run had one exception: "NOTES.md: no Gilsdorf round with a grade out of 10 in NOTES.md". The grades were added, and the check was run again. The saved report is the last run.

## 2. Your AI's review: leads to check yourself

- [ ] **Fork synced.** Evidence missing: `main` was 8 commits behind the academy repo on 24 December 2026. Sync it before the tag. One of those commits adds three questions to this step's instruction 2, to be answered by you in `NOTES.md`; The answers were added to `NOTES.md` after this check.
- [ ] **All six sections, with evidence or an open question.** Evidence found, but the four PPP questions are answered "Not known" or "Unclear": "None of the four PPP questions can be answered from evidence yet" (`vertical-decision.md`, section 6). A grader may ask for more.
- [ ] **Argued against before scoring.** Evidence found: "My co-founder argued this as a sceptical investor, before the scores were set" (`vertical-decision.md`, section 5). The strongest objection has an answer, and the file says "This does not settle it".
- [ ] **Work or software.** Evidence found: "What would change my mind" (`vertical-decision.md`, section 4). Both reasons are your co-founder's, accepted by you.
- [ ] **The company's instructions and the decision log.** Evidence found: "School fees venture (name to be decided)" (`venture/CLAUDE.md`, line 1) and seven rows dated 2026-12-24.
- [ ] **The main decision is yours, made first.** The rows for fees, finished work and the school venture say "Me". The final wording of the work says "The co-founder's suggestion I accepted".
- [ ] **NOTES.md in your own words.** Evidence missing: "Drafted by my co-founder at my instruction, not written by me" stands on the "Done when" sentence, the reflection and what you would do differently.
- [ ] **Practice questions.** Evidence found: "Practice: 10 of 11" (`NOTES.md`).

Other leads:

- [ ] **The founder bio was out of date.** It said "My first project is Ledger Desk". It was updated after this check; read it before you show it to a school owner.
- [ ] **Step 6 is still open.** The README asks for step 6, or a pass on all seven toolkit tests, before this step.

## 3. Not checked

Whether you did the required reading; whether the school facts are as you remember them.

## 4. Your decisions

- [ ] Whether to rewrite the reflection and the "Done when" sentence in your own words before the tag.
- [ ] Whether to tag step 7 while step 6 is open.
