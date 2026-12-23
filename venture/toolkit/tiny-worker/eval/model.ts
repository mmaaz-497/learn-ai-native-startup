// Who answers the calls: the real API, or (with EVAL_MOCK=1) a stand-in that costs nothing and needs no key.
import Anthropic from "@anthropic-ai/sdk";
import type { CallModel } from "../src/loop.ts";
import { fakeModel } from "./fake-model.ts";

let client: Anthropic | undefined;

export function modelCaller(): CallModel {
  if (process.env.EVAL_MOCK === "1") return fakeModel;
  client ??= new Anthropic(); // reads the key from the environment
  return (request) => client!.messages.create(request);
}
