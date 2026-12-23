// A limit on what one eval run may spend, across every model and the judge. It is checked before each job,
// so a run can go past it only by the jobs already under way.
export class Spend {
  total = 0;
  readonly limitUsd: number;
  constructor(limitUsd: number) {
    this.limitUsd = limitUsd;
  }
  add(usd: number): void {
    this.total += usd;
  }
  check(): void {
    if (this.total >= this.limitUsd) {
      throw new Error(`Not run: the eval reached its spending limit of $${this.limitUsd} (spent $${this.total.toFixed(4)}).`);
    }
  }
}

// One shared total for the whole process, even if Promptfoo loads this file more than once.
const shared = globalThis as { __evalSpend?: Spend };
export const spend = (shared.__evalSpend ??= new Spend(Number(process.env.EVAL_MAX_USD ?? "1")));
