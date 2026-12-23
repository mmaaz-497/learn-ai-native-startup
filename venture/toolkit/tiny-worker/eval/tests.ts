// Hands the golden set to Promptfoo as test cases. EVAL_SET chooses the set, and EVAL_FIRST keeps only the first few.
import { loadCases } from "./cases.ts";

export default function tests() {
  const set = process.env.EVAL_SET === "held-out" ? "held-out" : "dev";
  const first = Number(process.env.EVAL_FIRST ?? "20");
  return loadCases(set)
    .slice(0, first)
    .map((c) => ({
      description: `${c.id} (${c.kind})`,
      vars: { id: c.id, kind: c.kind, input: c.input, expected: c.expected, why: c.why },
    }));
}
