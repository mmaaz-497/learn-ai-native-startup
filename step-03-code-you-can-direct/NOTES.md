Done when: `venture/toolkit/payment-match/SPEC.md` has 12 cases, 5 of them awkward (a reference that overrides FIFO, a reference that names no open entry, two entries raised the same day, a payment bigger than everything open, and an entry id whose digits must compare as numbers); `match.test.ts` was written before `match.ts` and committed while `match.ts` did not yet exist; all 12 tests pass and the diff shows no existing test was changed to make the code pass; `REVIEW.md` names the entry-id sorting mistake, `E10` paid before `E2`, that my review caught; and I can explain every branch in `match.ts` in my own words.

Route: On my own
Hours: in class 0 · at home 3 · with real people 0 · total 3

# Step 03 notes: Code You Can Direct

## What I did

I built `matchPayment`, the first piece of Ledger Desk's own business logic. It takes one
payment from a kiryana customer and the entries still open in that customer's udhaar
(credit) register, and decides which entries the money pays off. It lives in
`venture/toolkit/payment-match/`. To run it: `npm install --prefix venture/toolkit/payment-match`,
then from that folder `npm run typecheck` and `npm test`.

Four files, and who wrote each one is recorded at the top of each:

| File | What it is | Who wrote it |
| --- | --- | --- |
| `SPEC.md` | The rules and 12 cases | Drafted by my co-founder, on my instruction |
| `match.test.ts` | 12 Vitest tests, one per case | Written by my co-founder, on my instruction |
| `match.ts` | The implementation | My co-founder, to the spec |
| `REVIEW.md` | My review of the code | My five checklist answers, typed up by my co-founder |

**I departed from the step's method on purpose.** Step 3 asks the founder to write `SPEC.md`
and the failing tests by hand, so that something independent of the AI checks the AI's code.
I told my co-founder to write both instead. It objected once each time and then did it, and it
recorded the departure in each file's header and in four rows of the decision log. What this
cost me is real: nothing in this folder was written by a different mind from the one that wrote
the code, so my own review was the only check left. That is also why the one mistake the review
found matters more than the twelve green tests.

**The four decisions in the spec were mine** (decision log, 22 December 2026): the function
allocates kiryana udhaar rather than reconciling bank lines; allocation is oldest first (FIFO);
overpayment is reported as unallocated and never turned into an advance. The fourth, that a
named reference overrides FIFO and that an unusable reference is refused rather than quietly
falling back to FIFO, was my co-founder's suggestion, which I accepted after it argued that a
silent fallback gets the total right and the story wrong.

**Money is whole paisa, never rupees with decimals.** 1,200 rupees is `120000`. The spec says
so and the tests have a helper that converts, so no test can drift into floating point.

## How I know the tests were written first

- `git show --stat c452908` is the commit `step-03: spec and failing tests for payment-match`.
  Inside `venture/toolkit/payment-match/` it contains `SPEC.md`, `match.test.ts`,
  `package.json`, `package-lock.json` and `tsconfig.json` (and, outside that folder, this file
  and the decision log). `git ls-tree -r c452908` on that folder shows no `match.ts`.
- The first run after that commit failed with `Cannot find module './match.ts'`: the tests
  existed and the code did not.
- `git diff --stat HEAD` since then shows `match.test.ts` with **11 insertions and 0 deletions**:
  one new case was added, and no existing test was altered to make the code pass.

## Dr. Gilsdorf rounds

Graded by my co-founder with the end-of-step prompt, on `venture/toolkit/payment-match/` and
this file. Two rounds.

| Area | Round 1 | Round 2 | Evidence for round 2 |
| --- | --- | --- | --- |
| Correctness | 7/10 | 9/10 | `npm run typecheck` clean, `npm test` 12 of 12 passing, every one of the spec's 12 cases has a test. Round 1 found a real bug that all 11 tests of the time still passed through (below). Not 9.5: five known weaknesses are documented in `REVIEW.md` and deliberately left unfixed |
| Safety, tenant isolation and privacy | 9.5/10 | 9.5/10 | A pure function: no network, no database, no file access, so nothing can leak. Every amount, id and date is made up (`C-1`, `E1`, December 2026). A grep of my own six files for key-shaped strings, emails and phone numbers finds nothing. `git check-ignore` proves `node_modules/` is ignored. Rule 7 already refuses an entry belonging to another customer, which is the same instinct tenant isolation will need in step 20 |
| Clarity for a reader | 8/10 | 9/10 | Each rule in `SPEC.md` is numbered and the 12 cases are a table a bookkeeper could check; `match.ts` names its decisions (`oldestFirst`, `compareEntryIds`) instead of inlining them, and each refusal has a named reason rather than a bare `false`. Not 9.5 while the hours line above is blank |

**What round 1 found: entry ids were being sorted as text.** `['E10','E4','E2']` came out as
`['E10','E2','E4']`, so a payment would have gone to entry 10 before entry 2. All 11 tests
passed anyway, because every id in them was `E1` to `E5`, where text order and number order
happen to agree. The fault was mine before it was the code's: my spec said only "ordered by
`entryId`", which can be read either way. Fixed in the method's order, which is the part worth
remembering: the spec rule was made precise first, then case 12 was added and **failed**, then
the code changed, then 12 of 12 passed.

```
old rule (text):    E1, E10, E2, E21, E4
new rule (numeric): E1, E2, E4, E10, E21
```

**Gaps I am accepting for now, and why.** Five more weaknesses are listed in `REVIEW.md`:
`amountPaisa` is not checked for being a whole number, an entry with zero outstanding produces
a pointless zero allocation, a negative outstanding would make the function allocate more than
was paid, two entries with the same id are undefined, and no test proves the caller's array is
left unmutated. None can be reached from Ledger Desk today, because nothing calls this function
yet. They are written down rather than fixed so that the next step either fixes them or finds
them again.

**Caution: these grades are not independent evidence.** They are my co-founder's grades on its
own code, written to its own spec and checked by its own tests. Step 2's grades were already
its own code; this time the spec and the tests are its too, so there is even less here that
could have disagreed with it. The 12 passing tests, the checklist and my own review are the
real checks, and a 9.5 would not have made the `E10` bug acceptable. Step 6 is the first
milestone that asks for a second AI.

## Practice questions

Practice: 9 of 10 (1 B, 2 B, 3 C D, 4 D, 5 A, 6 B, 7 C, 8 A, 9 D, 10 C)

Missed: 1 (Domain 1, 1.2, re-read Key concepts)

Answered with the practice-questions skill, the first three one at a time and the rest in one
go at my request. Full score table: `work/practice-score.md`. The skill's own `selftest` crashes
on this machine, in the mock part, the same Windows fault my step 2 notes record, so every
verdict was also checked against the answer key in the step's README.

**Question 1, the one I missed.** It asked which order of work follows the build method. I chose
"let the agent write the function, then ask the agent to write tests that cover everything the
function already does". The answer is to write the spec and the failing tests first. Tests
written to fit finished code only prove the code does what it does, never what it should: if the
function split the tax the wrong way, a test written from it would be green too. This step is the
proof. My eleven tests were written from the spec and the `E10` bug still slipped past them;
written from the code, nothing could have caught it, because the test would have recorded the
wrong order as correct.

## What I would do differently

I would write a case for every rule that turns on a word like "ordered", "first" or "matching",
before I let any code be written against it. My rule 1 said "ordered by `entryId`" and sounded
finished. It was not: it could be read as text order or as number order, and the code picked the
one I did not mean. A word like that hides its second reading until a case forces it out, and a
case costs one line.

I would also keep the spec and the tests out of the hands that write the code. I told my
co-founder to write all three this time, and the only check left was my own reading of the code.
It worked here, but it worked because I actually read it.

(The two paragraphs above are my own position, drafted into these words by my co-founder from
what I said in the session. The reflection below is mine; the third line was drafted from what
my step 2 notes already said was outstanding, and I kept it.)

## Reflection

- What I learned: if the spec's words are wrong, the code will be wrong too. Here the words were
  not wrong, they were open to two readings: "ordered by `entryId`" can mean text order or number
  order. The code was right about what I had written, and what I had written was not precise
  enough. The spec is the part that has to be exact.
- What was hard, and how I got past it: finding a bug while every test was green. Eleven tests
  passed and none of them pointed at anything, because every id in them ran from `E1` to `E5`,
  where text order and number order happen to agree. I got past it by reading the code myself,
  line by line, instead of trusting the tests.
- What I will learn next on my own: setting up the Console workspace and key, then doing one real
  run of the step 2 worker so that `trace.json` records tokens and cost per call and the fixtures
  come from a recorded answer instead of being hand written. That gap is still open from step 2,
  and nothing in step 3 closed it.
