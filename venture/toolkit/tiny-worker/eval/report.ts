// Turns eval results into eval-report.md: score, failures, and cost, for each model, with the held-out cases kept apart.
import type { SetName } from "./cases.ts";
import { categoryIsRight } from "./check-category.ts";
import { JUDGE_MODEL, type Verdict } from "./judge.ts";

// One case, answered by one model.
export interface Row {
  set: SetName;
  model: string;
  id: string;
  kind: string;
  input: string;
  expected: string;
  got: string | null;
  reason: string;
  verdict: Verdict;
  judgeNote: string;
  costUsd: number;
  judgeCostUsd: number;
  inputTokens: number;
  outputTokens: number;
  error: string | null;
}

export interface ReportOptions {
  mock: boolean;
  aiDraftedAnswers: number;
  pricesCheckedOn: string;
}

const usd = (n: number) => `$${n.toFixed(4)}`;
const cell = (text: string) => text.replaceAll("|", "\\|").replace(/\s+/g, " ").trim();
const sum = (rows: Row[], pick: (r: Row) => number) => rows.reduce((total, r) => total + pick(r), 0);
const isRight = (r: Row) => r.error === null && categoryIsRight(r.got, r.expected);
const table = (head: string[], lines: string[][]) =>
  [head, head.map(() => "---"), ...lines].map((cells) => `| ${cells.join(" | ")} |`).join("\n");

function section(rows: Row[]): string {
  const models = [...new Set(rows.map((r) => r.model))];
  const byModel = models.map((model) => ({ model, rows: rows.filter((r) => r.model === model) }));
  const parts: string[] = [];

  const notRun = rows.filter((r) => r.error?.startsWith("Not run")).length;
  if (notRun > 0) {
    parts.push(`> **INCOMPLETE: ${notRun} of these ${rows.length} jobs never ran**, because the spending limit was reached. They count as failures below, so don't use these scores.`);
  }

  parts.push(
    table(
      ["Model", "Category right", "Cost per job", "Total cost", "Reasons: sound / weak / wrong / unknown", "Costly cases wrong"],
      byModel.map(({ model, rows: mine }) => {
        const right = mine.filter(isRight).length;
        const verdicts = (["sound", "weak", "wrong", "unknown"] as const).map((v) => mine.filter((r) => r.verdict === v).length);
        const costly = mine.filter((r) => r.kind === "costly" && !isRight(r)).map((r) => r.id);
        const total = sum(mine, (r) => r.costUsd);
        return [
          model,
          `${right} of ${mine.length} (${Math.round((right / mine.length) * 100)}%)`,
          usd(total / mine.length),
          usd(total),
          verdicts.join(" / "),
          costly.join(", ") || "none",
        ];
      }),
    ),
  );
  parts.push(`The judge (${JUDGE_MODEL}) cost ${usd(sum(rows, (r) => r.judgeCostUsd))} on top. It checks the worker; it is not part of a job's cost.`);

  for (const { model, rows: mine } of byModel) {
    const wrong = mine.filter((r) => !isRight(r));
    parts.push(`### Failures: ${model}`);
    parts.push(
      wrong.length === 0
        ? "None."
        : table(
            ["Case", "Bank line", "Worker said", "Right answer", "Worker's reason"],
            wrong.map((r) => [r.id, cell(r.input), r.error ? `no answer: ${cell(r.error)}` : (r.got ?? "no answer"), r.expected, cell(r.reason)]),
          ),
    );
    const doubtful = mine.filter((r) => isRight(r) && r.verdict !== "sound");
    if (doubtful.length > 0) {
      parts.push("Right category, but the judge did not find the reason sound:");
      parts.push(table(["Case", "Verdict", "Worker's reason", "Judge's explanation"], doubtful.map((r) => [r.id, r.verdict, cell(r.reason), cell(r.judgeNote)])));
    }
  }

  if (byModel.length > 1) {
    parts.push("### Side by side");
    for (const { model } of byModel) {
      const only = [...new Set(rows.map((r) => r.id))].filter((id) => {
        const answers = rows.filter((r) => r.id === id);
        return answers.length === byModel.length && answers.every((r) => isRight(r) === (r.model !== model));
      });
      parts.push(`- Only ${model} got wrong: ${only.join(", ") || "none"}`);
    }
  }

  parts.push("### Cost of each case");
  parts.push(
    table(
      ["Case", "Model", "Input tokens", "Output tokens", "Cost"],
      rows.map((r) => [r.id, r.model, String(r.inputTokens), String(r.outputTokens), usd(r.costUsd)]),
    ),
  );
  return parts.join("\n\n");
}

export function buildReport(rows: Row[], options: ReportOptions): string {
  const parts = ["# Eval report: the tiny worker on bank lines"];
  if (options.mock) parts.push("> **NOT A REAL RUN.** A free stand-in invented these answers to test the eval. No number here says anything about a real model.");
  if (options.aiDraftedAnswers > 0) {
    parts.push(
      `> **${options.aiDraftedAnswers} of the 20 right answers were drafted by an AI, and no accountant has confirmed them.** Until one does, a score shows agreement with that draft, not proven accuracy.`,
    );
  }
  parts.push(`Categories are checked by code. Costs come from each call's tokens and the prices read on ${options.pricesCheckedOn}.`);
  const dev = rows.filter((r) => r.set === "dev");
  const heldOut = rows.filter((r) => r.set === "held-out");
  parts.push("## The fifteen working cases", dev.length > 0 ? section(dev) : "Not run yet.");
  parts.push(
    "## Held-out cases",
    "Run these once, when the prompt is finished. Changing the worker after reading this section means they are no longer held out.",
    heldOut.length > 0 ? section(heldOut) : "Not run yet.",
  );
  return parts.join("\n\n") + "\n";
}
