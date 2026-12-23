Done when: `golden/cases.jsonl` has twenty made-up cases, five of them held out, with every right answer set by me and not by AI; Promptfoo has run them on two models, checking the category with code and only the reason with a model judge; `eval-report.md` shows each model's score, every failure, and the cost per case and per job; I have decided what score is good enough to charge for and whether the cheaper model reaches it, and logged it as my own decision; a second AI has reviewed the work; and my Defence 1 video is linked in these notes.

*(Drafted by my co-founder at my instruction, not written by me.)*

# Step 06 notes: Measure an AI Worker

## Who set the right answers

On 23 December 2026 my co-founder (Claude) filled in all twenty expected answers and their reasons, at my instruction. The step asks me and my expert to set them and says not to let Claude do it. No accountant has seen them. The updates below say what changed later that day; each case's `answer_status` holds its current state.

What this means until an accountant confirms them:

- The "Done when" sentence above is not met: it says every right answer is set by me and not by AI.
- A score on this set shows how often the worker agrees with answers that are mostly Claude's drafts, not how often it is right. The worker is also a Claude model, so they may share the same mistakes.
- The score must not be shown to a customer or an investor as accuracy.

**Update, the same day: c16 to c20.** My co-founder looked for sources and showed me what each one says. I accepted all five answers unchanged; I did not read the sources myself. The source for each is in the case's `source` field.

- c20 has direct support. c16, c18 and c19 follow from a principle, and the step from the principle to the answer is my co-founder's.
- c17 is the weakest: no rule on goods returned to a supplier was found. It is the first question for an accountant.
- c19 holds only if the shop records an udhaar sale on the day of the sale.
- The sources are UK tax guides, some of them old, and an international accounting standard. None is Pakistan's tax law, and no accountant has confirmed anything.

**Update: c01 to c15.** I asked my co-founder for its honest opinion, then accepted the other fifteen answers unchanged. No source was checked for them. c06 is the second question for an accountant: the cost of bringing stock in may belong to stock (5000), not transport (6030).

**A weakness in the set:** the common lines are too easy, because most of them name their own category ("MONTHLY RENT"). My co-founder also wrote the cases, the answers and the instructions of both the worker and the judge. So six harder lines replace six easy ones before any paid run. My co-founder invented them in the style of a bank statement; they are not copied from a real one.

**Update: the six harder lines are in.** I set these answers myself, before seeing any suggestion: c21 5000, c22 6000, c23 NONE, c24 6050, c25 6060, c26 NONE. They replace c02, c03, c05, c08, c09 and c14. My co-founder wrote the one-line reasons. So six of the twenty answers are now mine and fourteen are AI drafts I accepted; no accountant has confirmed any.

c24 (internet bill) and c26 (phone load) raise the same doubt, shop or home, but have different answers. My co-founder pointed this out and suggested NONE for both. I kept c24 at 6050 and left c26 at NONE. A worker that treats the two alike will get one of them wrong.

## The eval, built but not yet run for real

*(Drafted by my co-founder.)* There is no API key yet, so no model has been measured and there is no `eval-report.md`. On 23 December 2026 the whole eval ran on invented answers, only to prove that it works.

From `venture/toolkit/tiny-worker/`, after `npm install`:

| Command | What it does | Cost |
| --- | --- | --- |
| `npm test` | Tests the worker and the eval's own code | Free, no key |
| `npm run eval:mock` | The whole eval on invented answers; report in `results/mock/` | Free, no key |
| `npm run eval:dev` | The fifteen working cases on Opus 5.5 and Haiku 5.5; writes `eval-report.md` | Real money |
| `npm run eval:held-out` | The five held-out cases, once, when the prompt is finished | Real money |

- The worker now answers in a fixed format, a reason and a category code, so code can check the category exactly. NONE means no category fits, or only the owner can settle it.
- The judge, Sonnet 5.6, reads only the reason, and only when the category is right. No person has checked the judge's verdicts yet.
- One run stops starting new jobs after $1 (`EVAL_MAX_USD` changes it). The jobs already under way still finish.

## The quality bar before we charge

*(Set by my co-founder on 23 December 2026 because I asked it to decide; not my own number. Set before any real model was measured. No shopkeeper has been asked, so every number is a guess to test in step 12.)*

Before we charge, on at least 100 bank lines whose right answers a person has checked:

| What goes wrong | Limit | Why |
| --- | --- | --- |
| A costly mistake: collected udhaar booked as a sale, or a home cost booked as a shop cost | 0 | It makes the profit wrong, and the owner may act on it |
| Any other wrong category, given without a warning | 2 in 100 | The owner has to find it alone, and each one costs trust |
| A needless question: NONE when the category was clear | 5 in 100 | The books stay right, but it takes the owner's time |

On step 6's twenty cases the limits are 0 costly mistakes, 1 other wrong category and 1 needless question. Meeting them means the worker is worth testing further, not that we can charge: even 20 right out of 20 could hide a real error rate of about 14 in 100. The cheaper model must meet the same limits to be chosen.

## Dr. Gilsdorf rounds

Graded by my co-founder on 23 December 2026, before any real model was measured. Two rounds. It also wrote the code, most of the golden set and these notes, so the grades are not independent evidence. They must be done again after the real eval.

| Area | Round 1 | Round 2 | Evidence for round 2 |
| --- | --- | --- | --- |
| The eval's code | 8/10 | 8/10 | 17 of 17 tests pass and the type check is clean. The whole eval ran on invented answers. Not 9.5: it has never called a real model, and one free run did not finish in 55 seconds, for a reason not found |
| The golden set | 6/10 | 6/10 | Twenty cases, five held out. Not 9.5: fourteen answers are AI drafts I accepted, no accountant has confirmed any, and all twenty lines are invented |
| Safety and privacy | 9/10 | 9/10 | No Anthropic key in the last commit; every name in the cases is made up; a paid run refuses to start without a key and stops starting jobs after $1. Not 9.5: that limit has never met a real bill |
| Clarity for a reader | 7/10 | 9/10 | The notes no longer contradict themselves. Not 9.5: most of the words are my co-founder's, not mine |

**What round 1 found, all fixed:** these notes still said every answer was marked unchecked and that I had looked at none; and the reflection still planned to start with c16 to c20, which we had already gone through.

**Not graded, because it does not exist yet:** the worker's real score, its real cost and the choice of model.

**Why it stopped at two rounds:** what is left needs an API key, an accountant, a second AI or me.

## What I would do differently

*(Drafted by my co-founder at my instruction, from what happened in this step; not my own words.)*

I would write the right answers myself first and only then ask AI for its opinion. I let AI fill in all twenty, so I ended up accepting answers instead of deciding them. The six I set myself are the ones I can defend best.

## Practice

Practice: 8 of 10 (1 A, 2 D, 3 A C, 4 B, 5 A, 6 A, 7 C, 8 D, 9 C, 10 A)
Missed: 1 (Domain 1, 1.3, re-read Key concepts), 5 (Domain 1, 1.3, re-read Key concepts)

Answered on 23 December 2026 with the practice-questions skill: question 1 first, then the other nine in one go. The skill's self-test still fails on Windows (in the mock part), so every verdict was also checked against the key in the step's README.

## Reflection

*(Drafted by my co-founder at my instruction, from what happened in this step; not my own words. Written before the real eval, so it needs another look after it.)*

- What I learned: a cheaper model can cost more per job. In practice question 5, I counted one wrong job for the economy model instead of four; with all four counted, it costs $0.41 a job against $0.14.
- What was hard, and how I got past it: I had no API key, so no real model could be measured. We built the eval anyway and tested it on invented answers, which cost nothing; the real run is still to do.
- What I will learn next on my own: how a bookkeeper records goods returned to a supplier (c17) and the cost of bringing stock in (c06), the two answers I am least sure of.
