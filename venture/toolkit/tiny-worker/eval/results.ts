// Reads Promptfoo's JSON results into the simple rows the report uses.
import type { SetName } from "./cases.ts";
import type { Verdict } from "./judge.ts";
import type { Row } from "./report.ts";

// Only the parts of Promptfoo's file that we use.
interface PromptfooResult {
  provider: { id: string; label?: string };
  vars: { id: string; kind: string; input: string; expected: string };
  response?: { output?: string | { category: string | null; reason: string }; error?: string; tokenUsage?: { prompt?: number; completion?: number }; metadata?: { stoppedBecause?: string } };
  error?: string | null;
  cost?: number;
  gradingResult?: {
    componentResults?: { assertion?: { type?: string } | null; reason: string; metadata?: { verdict?: Verdict; judgeCostUsd?: number } }[];
  } | null;
}

export function readResults(file: { results: { results: PromptfooResult[] } }, set: SetName): Row[] {
  return file.results.results.map((r) => {
    const output = r.response?.output;
    const answer = typeof output === "string" ? (JSON.parse(output) as { category: string | null; reason: string }) : output;
    const judged = r.gradingResult?.componentResults?.find((c) => c.assertion?.type === "llm-rubric");
    const stopped = r.response?.metadata?.stoppedBecause;
    // r.error also holds the reason a check failed, so only a run with no answer at all counts as broken.
    const error = answer ? (stopped && stopped !== "answered" ? stopped : null) : (r.response?.error ?? r.error ?? "no output");
    return {
      set,
      model: r.provider.label ?? r.provider.id,
      id: r.vars.id,
      kind: r.vars.kind,
      input: r.vars.input,
      expected: r.vars.expected,
      got: answer?.category ?? null,
      reason: answer?.reason ?? "",
      verdict: judged?.metadata?.verdict ?? (answer?.category === r.vars.expected ? "unknown" : "not judged"),
      judgeNote: judged?.reason ?? "The judge did not run.",
      costUsd: r.cost ?? 0,
      judgeCostUsd: judged?.metadata?.judgeCostUsd ?? 0,
      inputTokens: r.response?.tokenUsage?.prompt ?? 0,
      outputTokens: r.response?.tokenUsage?.completion ?? 0,
      error,
    };
  });
}
