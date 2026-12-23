// The tiny worker as a Promptfoo provider: Promptfoo hands it one bank line, and gets back the answer, the tokens and the cost.
import type { ApiProvider, ProviderOptions, ProviderResponse } from "promptfoo";
import { modelCaller } from "./eval/model.ts";
import { spend } from "./eval/spend.ts";
import { runWorker } from "./src/loop.ts";

export default class TinyWorkerProvider implements ApiProvider {
  readonly #model: string;

  constructor(options: ProviderOptions) {
    this.#model = String(options.config?.model);
  }

  id(): string {
    return `tiny-worker:${this.#model}`;
  }

  async callApi(prompt: string): Promise<ProviderResponse> {
    try {
      spend.check();
      const result = await runWorker({ task: prompt, callModel: modelCaller(), model: this.#model });
      spend.add(result.totalCostUsd);
      const input = result.trace.reduce((sum, call) => sum + call.inputTokens, 0);
      const output = result.trace.reduce((sum, call) => sum + call.outputTokens, 0);
      return {
        // A run without an answer still goes to the checks, and fails them, so its cost is counted too.
        output: JSON.stringify(result.answer ?? { category: null, reason: result.detail }),
        cost: result.totalCostUsd,
        tokenUsage: { prompt: input, completion: output, total: input + output },
        metadata: { stoppedBecause: result.stoppedBecause, trace: result.trace },
      };
    } catch (error) {
      return { error: error instanceof Error ? error.message : String(error) };
    }
  }
}
