// Runs the eval and writes the report.
//   node eval/run.ts dev        the fifteen working cases on both models  (COSTS MONEY)
//   node eval/run.ts held-out   the five held-out cases on both models    (COSTS MONEY)
//   add --mock for a free run with invented answers, or --first 2 for only the first two cases
// The spending limit for one run is $1. Change it with EVAL_MAX_USD.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { PRICES_CHECKED_ON } from "../src/pricing.ts";
import { loadCases, type SetName } from "./cases.ts";
import { buildReport, type Row } from "./report.ts";
import { readResults } from "./results.ts";

process.chdir(resolve(dirname(fileURLToPath(import.meta.url)), ".."));
const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { mock: { type: "boolean", default: false }, first: { type: "string" } },
});
const set = positionals[0];
if (set !== "dev" && set !== "held-out") {
  console.error("Say which cases to run: dev or held-out.");
  process.exit(1);
}

if (!values.mock) {
  if (existsSync(".env")) process.loadEnvFile(".env");
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key || key === "put-your-key-here") {
    console.error("No API key. Put yours in .env (see .env.example), or add --mock for a free run with invented answers.");
    process.exit(1);
  }
}

const folder = values.mock ? "results/mock" : "results";
mkdirSync(folder, { recursive: true });
const fileFor = (name: SetName) => `${folder}/${name}.json`;
const run = spawnSync(
  process.execPath,
  ["node_modules/promptfoo/dist/src/entrypoint.js", "eval", "-c", "promptfooconfig.yaml", "-o", fileFor(set), `${folder}/${set}.html`,
    "--no-cache", "--no-share", "--no-progress-bar", "-j", "2"],
  {
    stdio: "inherit",
    env: {
      ...process.env,
      EVAL_SET: set,
      EVAL_MOCK: values.mock ? "1" : "0",
      ...(values.first ? { EVAL_FIRST: values.first } : {}),
      PROMPTFOO_CONFIG_DIR: resolve(".promptfoo"), // keep its history in this folder, not the home folder
      PROMPTFOO_DISABLE_TELEMETRY: "1",
      PROMPTFOO_DISABLE_UPDATE: "1",
      PROMPTFOO_FAILED_TEST_EXIT_CODE: "0", // a wrong answer is a result, not a crash
    },
  },
);
if (run.status !== 0) process.exit(run.status ?? 1);

const rows: Row[] = (["dev", "held-out"] as const)
  .filter((name) => existsSync(fileFor(name)))
  .flatMap((name) => readResults(JSON.parse(readFileSync(fileFor(name), "utf8")), name));
const aiDrafted = [...loadCases("dev"), ...loadCases("held-out")].filter((c) => c.answer_status.includes("AI draft")).length;
const reportFile = values.mock ? `${folder}/eval-report.md` : "eval-report.md";
writeFileSync(reportFile, buildReport(rows, { mock: values.mock, aiDraftedAnswers: aiDrafted, pricesCheckedOn: PRICES_CHECKED_ON }));
const spent = rows.filter((r) => r.set === set).reduce((total, r) => total + r.costUsd + r.judgeCostUsd, 0);
console.log(`\nReport: ${reportFile}\n${values.mock ? "Mock run: nothing was spent." : `This run cost about $${spent.toFixed(4)}.`}`);
