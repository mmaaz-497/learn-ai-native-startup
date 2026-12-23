// Tests for the eval's own code: no key, no network, no cost. A wrong eval is worse than none, so it is tested too.
import { describe, expect, it } from "vitest";
import { loadCases } from "../eval/cases.ts";
import { categoryIsRight } from "../eval/check-category.ts";
import { judgeReason } from "../eval/judge.ts";
import { buildReport, type Row } from "../eval/report.ts";
import { Spend } from "../eval/spend.ts";
import { parseAnswer } from "../src/answer.ts";
import type { CallModel } from "../src/loop.ts";

// A judge model that always says the same thing, and counts how often it was asked.
function fakeJudge(text: string, stopReason = "end_turn") {
  const seen = { calls: 0 };
  const callModel = (async () => {
    seen.calls += 1;
    return {
      model: "claude-sonnet-5-6",
      stop_reason: stopReason,
      content: [{ type: "text", text }],
      usage: { input_tokens: 1000, output_tokens: 100 },
    };
  }) as unknown as CallModel;
  return { seen, callModel };
}

const question = { input: "SHOP RENT 1.00 DR", expected: "6000", why: "Rent.", category: "6000", reason: "It is rent." };

function row(change: Partial<Row>): Row {
  return {
    set: "dev", model: "claude-opus-5-5", id: "c01", kind: "common", input: "A LINE", expected: "5000", got: "5000",
    reason: "Stock.", verdict: "sound", judgeNote: "Fine.", costUsd: 0.01, judgeCostUsd: 0.002, inputTokens: 100, outputTokens: 10,
    error: null, ...change,
  };
}

describe("the golden set", () => {
  it("has twenty cases with an answer each, five held out, and never mixes the two sets", () => {
    const dev = loadCases("dev");
    const heldOut = loadCases("held-out");
    expect(dev).toHaveLength(15);
    expect(heldOut).toHaveLength(5);
    expect(new Set([...dev, ...heldOut].map((c) => c.id)).size).toBe(20);
    for (const c of [...dev, ...heldOut]) expect(c.expected).not.toBe("");
  });
});

describe("the category check", () => {
  it("passes only the exact code", () => {
    expect(categoryIsRight("5000", "5000")).toBe(true);
    expect(categoryIsRight("6000", "5000")).toBe(false);
    expect(categoryIsRight(null, "NONE")).toBe(false); // no answer is not the same as answering NONE
  });

  it("refuses an answer that is not in the fixed format, or uses a code the shop does not have", () => {
    expect(parseAnswer('{"reason":"Rent.","category":"6000"}')).toEqual({ reason: "Rent.", category: "6000" });
    expect(parseAnswer('{"reason":"Rent.","category":"9999"}')).toBeNull();
    expect(parseAnswer("6000 Shop rent")).toBeNull();
  });
});

describe("the judge", () => {
  it("is not paid to read a reason when the category is already wrong", async () => {
    const { seen, callModel } = fakeJudge('{"explanation":"Good.","verdict":"sound"}');
    const result = await judgeReason({ ...question, category: "5000" }, callModel);
    expect(seen.calls).toBe(0);
    expect(result).toMatchObject({ verdict: "not judged", costUsd: 0 });
  });

  it("gives its verdict and what it cost", async () => {
    const { callModel } = fakeJudge('{"explanation":"Thin.","verdict":"weak"}');
    // (1000 x $2 + 100 x $10) / 1M = $0.003
    const result = await judgeReason(question, callModel);
    expect(result).toMatchObject({ verdict: "weak", explanation: "Thin." });
    expect(result.costUsd).toBeCloseTo(0.003, 6);
  });

  it("counts anything it cannot read as unknown, never as a pass", async () => {
    expect((await judgeReason(question, fakeJudge("Looks sound to me").callModel)).verdict).toBe("unknown");
    expect((await judgeReason(question, fakeJudge('{"explanation":"x","verdict":"sound"}', "refusal").callModel)).verdict).toBe("unknown");
  });
});

describe("the spending limit", () => {
  it("refuses the next call once the limit is reached", () => {
    const spend = new Spend(0.05);
    spend.add(0.04);
    expect(() => spend.check()).not.toThrow();
    spend.add(0.02);
    expect(() => spend.check()).toThrow("spending limit");
  });
});

describe("the report", () => {
  const options = { mock: false, aiDraftedAnswers: 0, pricesCheckedOn: "2026-12-23" };

  it("gives each model's score, cost per job and failures, with the right answer beside the wrong one", () => {
    const report = buildReport([row({}), row({ id: "c02", got: "6000", verdict: "not judged", costUsd: 0.03 })], options);
    expect(report).toContain("| claude-opus-5-5 | 1 of 2 (50%) | $0.0200 |");
    expect(report).toContain("| c02 | A LINE | 6000 | 5000 |");
  });

  it("keeps the held-out score apart from the rest", () => {
    const report = buildReport([row({}), row({ set: "held-out", id: "c13", got: "6000" })], options);
    const [dev, heldOut] = report.split("## Held-out cases");
    expect(dev).toContain("1 of 1 (100%)");
    expect(heldOut).toContain("0 of 1 (0%)");
  });

  it("names the failures the cheaper model added", () => {
    const report = buildReport([row({}), row({ model: "claude-haiku-5-5", got: "NONE", costUsd: 0.0004 })], options);
    expect(report).toContain("Only claude-haiku-5-5 got wrong: c01");
  });

  it("counts a run that broke as a failure, not as a missing case", () => {
    const report = buildReport([row({}), row({ id: "c02", got: null, error: "turn_cap" })], options);
    expect(report).toContain("1 of 2 (50%)");
    expect(report).toContain("no answer: turn_cap");
  });

  it("warns that the score is incomplete when the spending limit stopped some cases", () => {
    const report = buildReport([row({}), row({ id: "c02", got: null, error: "Not run: the eval reached its spending limit of $1." })], options);
    expect(report).toContain("INCOMPLETE: 1 of these 2 jobs never ran");
    expect(buildReport([row({})], options)).not.toContain("INCOMPLETE");
  });

  it("says at the top when an AI drafted the answers or the run was not real", () => {
    const report = buildReport([row({})], { ...options, mock: true, aiDraftedAnswers: 20 });
    expect(report).toContain("NOT A REAL RUN");
    expect(report).toContain("20 of the 20 right answers were drafted by an AI, and no accountant has confirmed them");
  });
});
