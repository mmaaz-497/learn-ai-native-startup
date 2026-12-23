// One real run: call the real model, print what happened, and save the trace and the model's answers.
// Needs ANTHROPIC_API_KEY in .env. Run it with: npm start
import Anthropic from "@anthropic-ai/sdk";
import { mkdirSync, writeFileSync } from "node:fs";
import { runWorker } from "./loop.ts";
import { PRICES_CHECKED_ON } from "./pricing.ts";

const task =
  process.argv[2] ??
  "Suggest a category for the bank line 'CITY WHOLESALE GROCERS 18,500.00 DR' and say why.";

const client = new Anthropic(); // reads the key from the environment; never write a key in code

// Keep every real answer, so the tests can replay this exact run later with no key.
const recorded: Anthropic.Message[] = [];

try {
  const result = await runWorker({
    task,
    callModel: async (request) => {
      const response = await client.messages.create(request);
      recorded.push(response);
      return response;
    },
  });

  writeFileSync("trace.json", JSON.stringify({ task, pricesCheckedOn: PRICES_CHECKED_ON, ...result }, null, 2) + "\n");
  mkdirSync("test/fixtures", { recursive: true });
  writeFileSync("test/fixtures/recorded-real-run.json", JSON.stringify(recorded, null, 2) + "\n");

  for (const entry of result.trace) {
    const tools = entry.toolCalls.map((t) => `${t.name}(${JSON.stringify(t.input)})`).join(", ") || "none";
    console.log(
      `turn ${entry.turn}: stop=${entry.stopReason} tools=${tools} in=${entry.inputTokens} out=${entry.outputTokens} ` +
        `cost=$${entry.costUsd.toFixed(4)} ${entry.ms}ms`,
    );
  }
  console.log(`\nStopped because: ${result.stoppedBecause}. ${result.detail}`);
  console.log(`Total cost: $${result.totalCostUsd.toFixed(4)}`);
  console.log(`\nAnswer:\n${result.answer ? `${result.answer.category}: ${result.answer.reason}` : "(none)"}`);
} catch (error) {
  // Typed errors from the SDK, most specific first. The message never contains the key.
  if (error instanceof Anthropic.AuthenticationError) console.error("The key was refused. Check ANTHROPIC_API_KEY in .env.");
  else if (error instanceof Anthropic.RateLimitError) console.error("Rate limited or over the workspace's limit. Try again later.");
  else if (error instanceof Anthropic.APIError) console.error(`API error ${error.status}: ${error.message}`);
  else throw error;
  process.exitCode = 1;
}
