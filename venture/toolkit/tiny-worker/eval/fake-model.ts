// A stand-in for the API, to prove the eval works before it costs anything. Its answers are INVENTED: they copy the golden
// set and get a few wrong on purpose, so the report has failures to show. Nothing here says how good a real model is.
import type Anthropic from "@anthropic-ai/sdk";
import type { CallModel } from "../src/loop.ts";
import { loadCases } from "./cases.ts";

const WRONG_ON_PURPOSE: Record<string, Record<string, string>> = {
  "claude-opus-5-5": { c17: "NONE" },
  "claude-haiku-5-5": { c16: "3000", c17: "NONE", c19: "4000", c18: "6010" },
};

function message(model: string, stop: string, content: unknown[], input: number, output: number): Anthropic.Message {
  const usage = { input_tokens: input, output_tokens: output };
  return { id: "msg_fake", type: "message", role: "assistant", model, stop_reason: stop, stop_sequence: null, content, usage } as unknown as Anthropic.Message;
}

export const fakeModel: CallModel = async (request) => {
  const { model, messages } = request;
  if (!request.tools) {
    return message(model, "end_turn", [{ type: "text", text: '{"explanation":"Invented by the stand-in.","verdict":"sound"}' }], 500, 60);
  }
  if (messages.length === 1) {
    return message(model, "tool_use", [{ type: "tool_use", id: "toolu_fake", name: "lookupCategories", input: { type: "all" } }], 900, 60);
  }
  const task = String(messages[0]!.content);
  const found = [...loadCases("dev"), ...loadCases("held-out")].find((c) => task.includes(c.input));
  if (!found) throw new Error("The stand-in model knows only the golden set's bank lines.");
  const category = WRONG_ON_PURPOSE[model]?.[found.id] ?? found.expected;
  return message(model, "end_turn", [{ type: "text", text: JSON.stringify({ reason: "Invented by the stand-in.", category }) }], 1700, 90);
};
