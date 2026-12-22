// Tests that run the loop from saved model answers: no key, no network, no cost, and the same result every time.
// The hand-written-*.json fixtures are written by hand in the API's response shape (no real run yet).
// After the real run, test/fixtures/recorded-real-run.json holds the model's real answers.
import type Anthropic from "@anthropic-ai/sdk";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { type CallModel, runWorker } from "../src/loop.ts";

const TASK = "Suggest a category for the bank line 'CITY WHOLESALE GROCERS 18,500.00 DR' and say why.";

function loadFixture(name: string): Anthropic.Message[] {
  return JSON.parse(readFileSync(new URL(`./fixtures/${name}`, import.meta.url), "utf8")) as Anthropic.Message[];
}

// Plays saved answers back in order instead of calling the model, and keeps every request the loop sent.
// With repeatLast, the last answer is played forever: a model that never stops asking for the tool.
function player(answers: Anthropic.Message[], repeatLast = false) {
  const requests: Anthropic.MessageCreateParamsNonStreaming[] = [];
  const callModel: CallModel = async (request) => {
    requests.push(structuredClone(request));
    const answer = answers[requests.length - 1] ?? (repeatLast ? answers.at(-1) : undefined);
    if (!answer) throw new Error(`The loop made call ${requests.length}, but the fixture has only ${answers.length} answers.`);
    return answer;
  };
  return { callModel, requests };
}

describe("tiny worker loop", () => {
  it("runs the tool once with the model's input, sends the result back, and stops on the answer", async () => {
    const { callModel, requests } = player(loadFixture("hand-written-answers.json"));
    const result = await runWorker({ task: TASK, callModel });

    // The tool was asked for once, with the input the model gave.
    const toolCalls = result.trace.flatMap((entry) => entry.toolCalls);
    expect(toolCalls).toEqual([{ name: "lookupCategories", input: { type: "expense" } }]);

    // The second call carried the tool's result back to the model, tied to the right request.
    expect(requests).toHaveLength(2);
    const lastMessage = requests[1]!.messages.at(-1)!;
    expect(lastMessage.role).toBe("user");
    const toolResult = (lastMessage.content as Anthropic.ToolResultBlockParam[])[0]!;
    expect(toolResult.tool_use_id).toBe("toolu_handwritten_01");
    expect(toolResult.is_error).toBeUndefined();
    expect(String(toolResult.content)).toContain("Stock purchases");

    // The loop stopped because the model answered.
    expect(result.stoppedBecause).toBe("answered");
    expect(result.answer).toContain("5000 Stock purchases");

    // Cost: (900 x $4 + 120 x $20) / 1M = $0.006, plus (1500 x $4 + 200 x $20) / 1M = $0.010.
    expect(result.totalCostUsd).toBeCloseTo(0.016, 6);
  });

  it("stops at the turn cap, with a clear reason, when the model keeps asking for the tool", async () => {
    const { callModel, requests } = player(loadFixture("hand-written-keeps-asking.json"), true);
    const result = await runWorker({ task: TASK, callModel });

    expect(result.stoppedBecause).toBe("turn_cap");
    expect(result.detail).toBe("Stopped after 5 turns without an answer (the cap is 5).");
    expect(requests).toHaveLength(5);
    expect(result.answer).toBeNull();
  });

  it("stops at the dollar cap, before another call, when a run gets expensive", async () => {
    const { callModel, requests } = player(loadFixture("hand-written-expensive.json"), true);
    const result = await runWorker({ task: TASK, callModel });

    // One call costs (6000 x $4 + 1500 x $20) / 1M = $0.054, already past the $0.05 cap.
    expect(result.stoppedBecause).toBe("cost_cap");
    expect(requests).toHaveLength(1);
    expect(result.totalCostUsd).toBeCloseTo(0.054, 6);
  });

  it("refuses to price a model it has no price for, instead of counting it as free", async () => {
    const [answer] = loadFixture("hand-written-answers.json");
    const unknown = { ...answer!, model: "some-unpriced-model" };
    const { callModel } = player([unknown]);

    await expect(runWorker({ task: TASK, callModel })).rejects.toThrow("No price for model some-unpriced-model");
  });
});
