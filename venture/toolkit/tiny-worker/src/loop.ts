// The agent loop: call the model, run the tool it asks for, send the result back, and stop for one of a few clear reasons.
import type Anthropic from "@anthropic-ai/sdk";
import { type Answer, answerFormat, parseAnswer } from "./answer.ts";
import { costUsd } from "./pricing.ts";
import { lookupCategories, lookupCategoriesTool } from "./tools.ts";

// One model call. The real run passes the SDK; the tests pass recorded answers, so they need no key and no network.
export type CallModel = (request: Anthropic.MessageCreateParamsNonStreaming) => Promise<Anthropic.Message>;

export type StoppedBecause = "answered" | "turn_cap" | "cost_cap" | "refused" | "unexpected";

// One line of the trace per model call: what it cost, how long it took, and what the model asked for.
export interface TraceEntry {
  turn: number;
  model: string;
  stopReason: string | null; // the API's own reason the call ended: end_turn, tool_use, max_tokens, refusal...
  inputTokens: number;
  outputTokens: number;
  costUsd: number;
  ms: number;
  toolCalls: { name: string; input: unknown }[];
}

export interface RunResult {
  answer: Answer | null;
  stoppedBecause: StoppedBecause;
  detail: string;
  totalCostUsd: number;
  trace: TraceEntry[];
}

export interface RunOptions {
  task: string;
  callModel: CallModel;
  model?: string;
  maxTurns?: number;
  maxCostUsd?: number;
}

// The job description the model gets with every call.
const SYSTEM =
  "You keep the books for a small kiryana (grocery) shop. For each bank line, look up the shop's categories " +
  "with lookupCategories, then give exactly one category's code and say why in one or two sentences. " +
  "DR is money out of the bank account and CR is money in. " +
  "If no category fits, or only the owner could settle it, answer NONE instead of guessing.";

export async function runWorker(options: RunOptions): Promise<RunResult> {
  const { task, callModel, model = "claude-opus-5-5", maxTurns = 5, maxCostUsd = 0.05 } = options;

  // The conversation so far. The API remembers nothing, so every call resends all of it (that is why input tokens grow each turn).
  const messages: Anthropic.MessageParam[] = [{ role: "user", content: task }];
  const trace: TraceEntry[] = [];
  let totalCostUsd = 0;
  let turn = 0;

  const stop = (stoppedBecause: StoppedBecause, detail: string, answer: Answer | null = null): RunResult => ({
    answer,
    stoppedBecause,
    detail,
    totalCostUsd,
    trace,
  });

  while (true) {
    turn += 1;

    // 1. Call the model with the conversation and the tool list.
    const started = Date.now();
    const response = await callModel({
      model,
      max_tokens: 2000, // a cap on ONE call's output, so a single call can't run far past the dollar cap
      system: SYSTEM,
      tools: [lookupCategoriesTool],
      output_config: { effort: "low", format: answerFormat }, // a one-line categorisation doesn't need deep thinking
      messages,
    });

    // 2. Write down what this call cost, before anything else can go wrong.
    const cost = costUsd(response.model, response.usage);
    totalCostUsd += cost;
    const toolUses = response.content.filter((block): block is Anthropic.ToolUseBlock => block.type === "tool_use");
    trace.push({
      turn,
      model: response.model,
      stopReason: response.stop_reason,
      inputTokens: response.usage.input_tokens,
      outputTokens: response.usage.output_tokens,
      costUsd: cost,
      ms: Date.now() - started,
      toolCalls: toolUses.map((t) => ({ name: t.name, input: t.input })),
    });

    // 3. Why did the model stop writing? Only "end_turn" (an answer) and "tool_use" (a request) are normal.
    if (response.stop_reason === "end_turn") {
      const text = response.content
        .filter((block): block is Anthropic.TextBlock => block.type === "text")
        .map((block) => block.text)
        .join("\n");
      const answer = parseAnswer(text);
      if (!answer) return stop("unexpected", `The answer on turn ${turn} was not in the agreed format.`);
      return stop("answered", `The model answered on turn ${turn}.`, answer);
    }
    if (response.stop_reason === "refusal") {
      return stop("refused", `The model declined the task on turn ${turn}.`);
    }
    if (response.stop_reason !== "tool_use") {
      return stop("unexpected", `The call ended with stop reason ${response.stop_reason} on turn ${turn}.`);
    }

    // 4. The two caps, written in code, checked before we spend money on another call.
    if (turn >= maxTurns) {
      return stop("turn_cap", `Stopped after ${turn} turns without an answer (the cap is ${maxTurns}).`);
    }
    if (totalCostUsd > maxCostUsd) {
      return stop("cost_cap", `Stopped at $${totalCostUsd.toFixed(4)}, past the $${maxCostUsd} cap, without an answer.`);
    }

    // 5. Run each tool the model asked for, and send every result back in one message for the next call.
    messages.push({ role: "assistant", content: response.content });
    messages.push({ role: "user", content: toolUses.map(runTool) });
  }
}

// Turn one tool request into a tool result. A failure goes back to the model as an error, so it can recover or say so.
function runTool(toolUse: Anthropic.ToolUseBlock): Anthropic.ToolResultBlockParam {
  try {
    if (toolUse.name !== lookupCategoriesTool.name) throw new Error(`Unknown tool ${toolUse.name}`);
    return { type: "tool_result", tool_use_id: toolUse.id, content: lookupCategories(toolUse.input) };
  } catch (error) {
    return { type: "tool_result", tool_use_id: toolUse.id, content: String(error), is_error: true };
  }
}
