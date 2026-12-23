// The worker's answer in a fixed format, so code can check the category exactly instead of searching a paragraph for it.
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { z } from "zod";
import { CATEGORY_CODES } from "./tools.ts";

// NONE is a real answer: no category fits, or only the shop's owner can settle it.
const AnswerSchema = z.object({
  reason: z.string().describe("Why, in one or two sentences. For NONE, say what is missing or what to ask the owner."),
  category: z.enum([...CATEGORY_CODES, "NONE"]).describe("The category's code, or NONE."),
});
export type Answer = z.infer<typeof AnswerSchema>;

// What we send with each call, so the API holds the model to the schema above.
const { type, schema } = zodOutputFormat(AnswerSchema);
export const answerFormat = { type, schema };

// We still check the answer ourselves. Anything that doesn't fit is no answer at all, never a guess at what was meant.
export function parseAnswer(text: string): Answer | null {
  try {
    return AnswerSchema.parse(JSON.parse(text));
  } catch {
    return null;
  }
}
