# REVIEW: match.ts

**Who wrote this.** The answers below are mine. My co-founder asked me the five questions from
the step's review checklist, one at a time, and typed my answers into this file without
changing what I said. It corrected two of my answers before I gave the final version, and I say
where below. The spec, the tests and the code in this folder were all written by my co-founder
at my instruction; that is recorded in `venture/docs/decision-log.md`.

Reviewed on 22 December 2026, against `SPEC.md`, with all eleven tests passing.

## 1. Does the code do only what the spec says?

Yes, apart from the mistake in section 6. It does not add anything the spec did not ask for:
it does not create an advance out of an overpayment, it does not reorder the list of entries I
pass in, and it does not quietly fix bad input.

## 2. Did Claude change a test to make it pass?

No. `git diff HEAD -- match.test.ts` came back empty after the code was written, so the tests
are exactly as they were committed, before `match.ts` existed. This is evidence, not my opinion.

## 3. Is any case in the spec untested?

No — every one of the spec's eleven cases has a test. But the gap is in the spec, not in the
tests. Two of its rules say things the cases table never covers: that money is whole paisa, and
that `outstandingPaisa` is greater than zero. Because no case was written for them, no test
exists either. (My first answer here was just "no". My co-founder pointed out that the spec's
rules promise more than its cases test.)

## 4. What happens with empty input, a wrong type or a huge list?

An empty list of entries is handled, and case 10 tests it: nothing is allocated and the whole
payment comes back as unallocated.

A wrong type is not handled at all. There is no error handling in `match.ts` — no `try`, no
`catch`, no message. There are only three refusals, and they cover only three situations: a
payment of zero or less, a reference that is not open, and an entry belonging to another
customer. Anything else gets no check:

- `amountPaisa: 150.5` is allocated as half-paisa amounts, silently
- `outstandingPaisa: -500` makes the leftover grow, so more money is allocated than was paid,
  and nothing complains

So on a wrong type the function does not fail loudly. It gives a wrong answer quietly, which is
worse. (My first answer was that error handling was there and would show a proper message. That
was wrong, and I corrected it after my co-founder showed me the two cases above.)

A huge list was not tested by anyone.

## 5. Is there anything you can't explain?

No. My co-founder took me through all 84 lines. The function rests on two decisions: the order
the entries are paid in (`oldestFirst` and the reference override) and how much goes on each
one (`Math.min(left, entry.outstandingPaisa)`). Everything else is guarding against bad input.

## 6. The mistake my review caught

**Entry ids are sorted as words, not as numbers.** The spec says a tie on the same date is
broken by `entryId`. `compare()` in `match.ts` does that with `a < b`, which compares text:

```
['E10','E4','E2'] sorted by this rule → ['E10','E2','E4']
```

`E10` came first, even though it is the newest entry. All eleven tests passed anyway, because
every id in them was `E1` to `E5`, where sorting as text and sorting as numbers give the same
answer. The first time a customer had more than nine open entries, a payment would have gone
against the wrong one, FIFO would have been broken, and no test would have said a word.

This is the thing the step warns about: code that passes every test and still breaks the spec.

**What I did about it.** I had it fixed, in the order the method asks for:

1. The root cause was my spec, not the code. Rule 1 only said "ordered by `entryId`", which can
   honestly be read either way. I made the rule say that digits compare as numbers, and added
   case 12 to the spec.
2. Case 12 was written as a test next, and it failed, as it should have:
   `expected [ { entryId: 'E10' } ] to deeply equal [ { entryId: 'E2' } ]`.
3. Only then was `compare()` replaced, by `compareDates` for the dates and `compareEntryIds`
   for the ids. Twelve tests pass now, and the typecheck is clean.

```
old rule (text):    E1, E10, E2, E21, E4
new rule (numeric): E1, E2, E4, E10, E21
```

No existing test was changed to make this pass; one new case was added.

My co-founder listed six weaknesses in its own code and I chose this one as the mistake,
because it is the only one that is wrong *while the tests are green*. The others (no check on
whole numbers, no check on zero or negative outstanding, duplicate entry ids, and no test
proving my input list is not reordered) are real, and I am leaving them written down here
rather than fixing them now.
