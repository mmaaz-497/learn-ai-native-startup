# SPEC: payment-match

**Who wrote this.** Drafted by my co-founder (Claude Code) on 22 December 2026, at my
instruction, from the three rules I decided in our discussion on the same day. I review it,
correct it and own it. Five decisions I had not made I asked my co-founder to make; each is
marked **[co-founder decided, I accepted on 22 Dec 2026]**, and I accepted all five, rule 8
included, after it explained the trade-off.

**Draft, not evidence.** The bookkeeping in here is my co-founder's domain knowledge. A
qualified accountant must confirm it before any shopkeeper relies on it.

## What the function does

Allocate **one** customer payment against that customer's open udhaar (credit) entries, and
say exactly how much went against which entry. It computes a proposal and writes nothing.

## What it takes

- `payment`
  - `customerId`: which customer paid
  - `amountPaisa`: a whole number of paisa (Rs 2,000 is `200000`)
  - `date`: the day the payment was taken, `YYYY-MM-DD`
  - `reference`: optional. The `entryId` the customer named ("yeh 19 December wale ka hai")
- `openEntries`: that customer's unpaid or part-paid credit sales, each with
  - `entryId`, `customerId`, `date` (`YYYY-MM-DD`), `outstandingPaisa` (a whole number > 0)

**Money is whole paisa, never a decimal number.** [co-founder decided, I accepted on 22 Dec 2026] Rupees as decimals
(`2000.50`) lose precision when added, and an allocation that is one paisa off makes the
shopkeeper's register disagree with the books for ever.

## What it returns

- `allocations`: a list of `{ entryId, appliedPaisa, remainingPaisa }`, in the order applied
- `unallocatedPaisa`: whatever the payment could not be allocated to
- A **refusal** instead of an allocation where a rule below says so: `{ refused: <reason> }`

## The rules

1. **FIFO by default.** Oldest open entry first, by `date`. Two entries on the same date are
   ordered by `entryId`, **comparing any digits in the id as numbers, not as text**, so `E2`
   comes before `E10`. The result is always the same for the same input. (The first version of
   this rule just said "ordered by `entryId`". That was ambiguous, and the code took it as a
   text comparison, which put `E10` before `E2`. I found it in review and made the rule
   precise before the code was changed.)
2. **A named entry overrides FIFO.** If `reference` names an open entry of this customer,
   allocate to it first; allocate anything left over by FIFO.
3. **Overpayment is never absorbed.** Allocate what fits; return the rest as
   `unallocatedPaisa`. The function never creates an advance or a credit balance.
4. **Part payment is allowed.** An entry may be partly paid; `remainingPaisa` says what is
   still owed on it.
5. **A payment of zero or less is refused.** [co-founder decided, I accepted on 22 Dec 2026] `refused: "amount_not_positive"`.
   Nothing is allocated. A returned-goods refund is a different operation, not a negative payment.
6. **No open entries: nothing is allocated.** [co-founder decided, I accepted on 22 Dec 2026] `allocations` is empty and
   `unallocatedPaisa` is the whole payment. This is not a refusal: the money did arrive.
7. **Another customer's entry is never touched.** An entry in `openEntries` whose `customerId`
   is not the payer's is a programming mistake: `refused: "entry_belongs_to_another_customer"`.
8. **A reference that cannot be honoured is refused, not ignored.** [co-founder decided, I accepted on 22 Dec 2026] If
   `reference` names an entry that does not exist, is already settled, or belongs to someone
   else: `refused: "reference_not_open"`. **This is the most important decision in the spec.**
   Falling back to FIFO silently would recreate exactly the
   failure the override was added to prevent: the customer says one thing and the register
   says another.

## Out of scope for this function

Returned goods and credit notes, interest on old udhaar, payments split across two customers,
and any currency other than PKR. Each needs its own spec.

## Cases

| # | What goes in | What must come out |
| --- | --- | --- |
| 1 | One entry `E1` of 1,200. Payment 1,200, no reference | `E1` applied 1,200, remaining 0. Unallocated 0 |
| 2 | `E1` 3 Dec 1,200, `E2` 11 Dec 3,000, `E3` 19 Dec 800. Payment 2,000, no reference | `E1` applied 1,200 remaining 0, then `E2` applied 800 remaining 2,200. Unallocated 0 |
| 3 | One entry `E2` of 3,000. Payment 500, no reference | `E2` applied 500, remaining 2,500. Unallocated 0 |
| 4 | `E1` 1,200, `E2` 3,000, `E3` 800 (total 5,000). Payment 6,000, no reference | All three settled, remaining 0 each. Unallocated 1,000 |
| 5 | **Awkward.** `E1` 3 Dec 1,200, `E3` 19 Dec 800. Payment 800, reference `E3` | `E3` applied 800 remaining 0. `E1` untouched. Unallocated 0 |
| 6 | **Awkward.** `E1` 3 Dec 1,200 open. Payment 500, reference `E9` (does not exist) | Refused, `reference_not_open`. Nothing allocated |
| 7 | **Awkward.** `E4` and `E5`, both 11 Dec, both 1,000, `E4` first by id. Payment 1,000, no reference | `E4` applied 1,000 remaining 0. `E5` untouched. The same every run |
| 8 | **Awkward.** `E1` 1,200 open. Payment 2,500, reference `E1` | `E1` applied 1,200 remaining 0. Unallocated 1,300. No advance created |
| 9 | One entry `E1` of 1,200. Payment 0 | Refused, `amount_not_positive`. Nothing allocated |
| 10 | No open entries at all. Payment 1,000 | No allocations. Unallocated 1,000. Not a refusal |
| 11 | `E1` belongs to customer B. Payer is customer A. Payment 500 | Refused, `entry_belongs_to_another_customer` |
| 12 | **Awkward.** `E2` and `E10`, both 11 Dec, both 1,000, `E10` passed first. Payment 1,000, no reference | `E2` applied 1,000 remaining 0. `E10` untouched: ids compare as numbers, so 2 comes before 10 |

**Every amount above is in rupees for reading; the tests use paisa** (1,200 is `120000`).
