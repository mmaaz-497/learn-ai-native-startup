// Reads the golden set. The five held-out cases load only when asked for by name, so they can't slip into daily runs.
import { readFileSync } from "node:fs";

export type SetName = "dev" | "held-out";
export interface GoldenCase {
  id: string;
  kind: "common" | "awkward" | "costly";
  held_out: boolean;
  input: string;
  expected: string;
  why: string;
  answer_status: string;
}

export function loadCases(set: SetName): GoldenCase[] {
  const lines = readFileSync(new URL("../golden/cases.jsonl", import.meta.url), "utf8").trim().split("\n");
  return lines.map((line) => JSON.parse(line) as GoldenCase).filter((c) => c.held_out === (set === "held-out"));
}
