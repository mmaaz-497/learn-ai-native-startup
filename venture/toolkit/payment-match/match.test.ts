// Tests for payment-match, one per case in SPEC.md.
//
// WHO WROTE THIS: my co-founder (Claude Code) wrote these tests on 22 December 2026, at my
// instruction, from the cases in SPEC.md, which it also drafted. The academy's method asks the
// founder to write the spec and the tests by hand; I chose otherwise and recorded that choice
// in venture/docs/decision-log.md. They still come before match.ts, so the order of the
// commits is honest: these tests were written and committed while no code existed.
//
// Amounts are whole paisa. The rs() helper keeps the cases readable in rupees.
import { describe, expect, it } from "vitest";
import { type MatchResult, type OpenEntry, matchPayment } from "./match.ts";

const rs = (rupees: number): number => rupees * 100;

// A customer's open credit sale. Every entry here belongs to "C-1" unless a case says otherwise.
function entry(entryId: string, date: string, outstandingRupees: number, customerId = "C-1"): OpenEntry {
  return { entryId, customerId, date, outstandingPaisa: rs(outstandingRupees) };
}

// The three entries the spec's discussion used: 3 Dec 1,200, 11 Dec 3,000, 19 Dec 800.
const E1 = entry("E1", "2026-12-03", 1200);
const E2 = entry("E2", "2026-12-11", 3000);
const E3 = entry("E3", "2026-12-19", 800);

function pay(amountRupees: number, reference?: string) {
  return { customerId: "C-1", amountPaisa: rs(amountRupees), date: "2026-12-22", reference };
}

// Narrows the result to the allocating shape, and fails the test if it was refused.
function allocated(result: MatchResult) {
  if ("refused" in result) throw new Error(`Expected an allocation, got a refusal: ${result.refused}`);
  return result;
}

describe("payment-match: allocating one payment against open udhaar entries", () => {
  it("case 1: settles a single entry exactly", () => {
    const result = allocated(matchPayment(pay(1200), [E1]));

    expect(result.allocations).toEqual([{ entryId: "E1", appliedPaisa: rs(1200), remainingPaisa: 0 }]);
    expect(result.unallocatedPaisa).toBe(0);
  });

  it("case 2: allocates oldest first, whatever order the entries arrive in", () => {
    // Deliberately out of date order: the function must sort by date, not trust the input.
    const result = allocated(matchPayment(pay(2000), [E2, E3, E1]));

    expect(result.allocations).toEqual([
      { entryId: "E1", appliedPaisa: rs(1200), remainingPaisa: 0 },
      { entryId: "E2", appliedPaisa: rs(800), remainingPaisa: rs(2200) },
    ]);
    expect(result.unallocatedPaisa).toBe(0);
  });

  it("case 3: part-pays one entry and leaves the rest outstanding", () => {
    const result = allocated(matchPayment(pay(500), [E2]));

    expect(result.allocations).toEqual([{ entryId: "E2", appliedPaisa: rs(500), remainingPaisa: rs(2500) }]);
    expect(result.unallocatedPaisa).toBe(0);
  });

  it("case 4: settles every entry and reports the overpayment as unallocated", () => {
    const result = allocated(matchPayment(pay(6000), [E1, E2, E3]));

    expect(result.allocations).toEqual([
      { entryId: "E1", appliedPaisa: rs(1200), remainingPaisa: 0 },
      { entryId: "E2", appliedPaisa: rs(3000), remainingPaisa: 0 },
      { entryId: "E3", appliedPaisa: rs(800), remainingPaisa: 0 },
    ]);
    expect(result.unallocatedPaisa).toBe(rs(1000));
  });

  it("case 5 (awkward): a named entry is paid instead of the oldest one", () => {
    const result = allocated(matchPayment(pay(800, "E3"), [E1, E3]));

    expect(result.allocations).toEqual([{ entryId: "E3", appliedPaisa: rs(800), remainingPaisa: 0 }]);
    expect(result.unallocatedPaisa).toBe(0);
    // The customer named E3, so the older E1 must be left exactly as it was.
    expect(result.allocations.map((a) => a.entryId)).not.toContain("E1");
  });

  it("case 6 (awkward): refuses a reference to an entry that is not open, instead of falling back to FIFO", () => {
    const result = matchPayment(pay(500, "E9"), [E1]);

    expect(result).toEqual({ refused: "reference_not_open" });
  });

  it("case 7 (awkward): breaks a same-date tie by entry id, the same way every run", () => {
    const E5 = entry("E5", "2026-12-11", 1000);
    const E4 = entry("E4", "2026-12-11", 1000);
    // E5 is passed first on purpose: the tie-break must come from the id, not the input order.
    const result = allocated(matchPayment(pay(1000), [E5, E4]));

    expect(result.allocations).toEqual([{ entryId: "E4", appliedPaisa: rs(1000), remainingPaisa: 0 }]);
    expect(result.unallocatedPaisa).toBe(0);
  });

  it("case 8 (awkward): a named entry is settled and the excess stays unallocated, with no advance created", () => {
    const result = allocated(matchPayment(pay(2500, "E1"), [E1]));

    expect(result.allocations).toEqual([{ entryId: "E1", appliedPaisa: rs(1200), remainingPaisa: 0 }]);
    expect(result.unallocatedPaisa).toBe(rs(1300));
  });

  it("case 9: refuses a payment of zero", () => {
    const result = matchPayment(pay(0), [E1]);

    expect(result).toEqual({ refused: "amount_not_positive" });
  });

  it("case 10: a customer with no open entries is not a refusal; the whole payment is unallocated", () => {
    const result = allocated(matchPayment(pay(1000), []));

    expect(result.allocations).toEqual([]);
    expect(result.unallocatedPaisa).toBe(rs(1000));
  });

  it("case 12 (awkward): compares digits in the entry id as numbers, so E2 is paid before E10", () => {
    const E10 = entry("E10", "2026-12-11", 1000);
    const E2same = entry("E2", "2026-12-11", 1000);
    // E10 is passed first, and sorting ids as text would put it first too ("E1..." < "E2").
    // Numbers are what the spec means: entry 2 was raised before entry 10.
    const result = allocated(matchPayment(pay(1000), [E10, E2same]));

    expect(result.allocations).toEqual([{ entryId: "E2", appliedPaisa: rs(1000), remainingPaisa: 0 }]);
    expect(result.unallocatedPaisa).toBe(0);
  });

  it("case 11: refuses when an entry belongs to another customer", () => {
    const otherCustomersEntry = entry("E1", "2026-12-03", 500, "C-2");
    const result = matchPayment(pay(500), [otherCustomersEntry]);

    expect(result).toEqual({ refused: "entry_belongs_to_another_customer" });
  });
});
