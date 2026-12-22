// Allocate one customer payment against that customer's open udhaar (credit) entries.
// Written to SPEC.md: FIFO by default, a named entry overrides FIFO, overpayment is never
// absorbed, and some inputs are refused rather than guessed at.
// This function decides nothing on its own and writes nothing: it returns a proposal.

export interface OpenEntry {
  entryId: string;
  customerId: string;
  date: string; // YYYY-MM-DD
  outstandingPaisa: number; // a whole number of paisa, greater than zero
}

export interface Payment {
  customerId: string;
  amountPaisa: number; // a whole number of paisa
  date: string; // YYYY-MM-DD
  reference?: string; // the entryId the customer named, if any
}

export interface Allocation {
  entryId: string;
  appliedPaisa: number; // how much of the payment went against this entry
  remainingPaisa: number; // what is still owed on this entry afterwards
}

export type RefusalReason =
  | "amount_not_positive"
  | "reference_not_open"
  | "entry_belongs_to_another_customer";

export type MatchResult =
  | { allocations: Allocation[]; unallocatedPaisa: number }
  | { refused: RefusalReason };

// Oldest first; a tie on the same date is broken by entryId, so the same input always gives
// the same answer. Sorting a copy, because the caller's list is not ours to reorder.
function oldestFirst(entries: OpenEntry[]): OpenEntry[] {
  return [...entries].sort((a, b) =>
    a.date === b.date ? compareEntryIds(a.entryId, b.entryId) : compareDates(a.date, b.date),
  );
}

// YYYY-MM-DD sorts correctly as text, because every part is padded to the same width.
function compareDates(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

// Rule 1: digits inside an entry id compare as NUMBERS, so E2 comes before E10.
// Comparing them as text put E10 first, because "1" comes before "2" one character at a time.
function compareEntryIds(a: string, b: string): number {
  return a.localeCompare(b, "en", { numeric: true });
}

export function matchPayment(payment: Payment, openEntries: OpenEntry[]): MatchResult {
  // Rule 5: nothing is allocated for a payment of zero or less.
  if (payment.amountPaisa <= 0) {
    return { refused: "amount_not_positive" };
  }

  // Rule 7: an entry from someone else must never be touched, so the whole call is refused.
  if (openEntries.some((entry) => entry.customerId !== payment.customerId)) {
    return { refused: "entry_belongs_to_another_customer" };
  }

  // Rules 1 and 2: the order entries are paid in. A named entry goes first, then FIFO.
  let order = oldestFirst(openEntries);
  if (payment.reference !== undefined) {
    const named = order.find((entry) => entry.entryId === payment.reference);
    // Rule 8: a reference we cannot honour is refused, never quietly replaced by FIFO.
    if (!named) {
      return { refused: "reference_not_open" };
    }
    order = [named, ...order.filter((entry) => entry.entryId !== named.entryId)];
  }

  // Rules 3 and 4: pay each entry in turn, part-paying the one the money runs out on,
  // and keep whatever is left over instead of absorbing it.
  const allocations: Allocation[] = [];
  let left = payment.amountPaisa;

  for (const entry of order) {
    if (left <= 0) break;
    const applied = Math.min(left, entry.outstandingPaisa);
    allocations.push({
      entryId: entry.entryId,
      appliedPaisa: applied,
      remainingPaisa: entry.outstandingPaisa - applied,
    });
    left -= applied;
  }

  return { allocations, unallocatedPaisa: left };
}
