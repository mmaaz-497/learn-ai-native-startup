// What a call costs. Every call is billed by tokens: input tokens (what we send) and output tokens (what the model writes, thinking included).

// US dollars per million tokens, from Anthropic's published price table (standard rate, prompts under 100K tokens).
// Check https://platform.claude.com/docs/en/about-claude/pricing before you trust a cost: prices change.
export const PRICES_CHECKED_ON = "2026-12-23";
const PRICES: Record<string, { input: number; output: number }> = {
  "claude-opus-5-5": { input: 4, output: 20 },
  "claude-sonnet-5-5": { input: 2, output: 10 },
  "claude-sonnet-5-6": { input: 2, output: 10 },
  "claude-haiku-5-5": { input: 0.1, output: 0.5 },
};

// The cost of one call. The model name comes from the response, so we price the model that actually answered.
export function costUsd(model: string, usage: { input_tokens: number; output_tokens: number }): number {
  const price = PRICES[model];
  // An unknown model must stop the run: pricing it at zero would switch the dollar cap off without anyone noticing.
  if (!price) throw new Error(`No price for model ${model}. Add it to src/pricing.ts from the pricing page.`);
  return (usage.input_tokens * price.input + usage.output_tokens * price.output) / 1_000_000;
}
