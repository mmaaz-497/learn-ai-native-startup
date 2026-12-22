Done when: `venture/toolkit/tiny-worker/` runs one tool for Ledger Desk in a loop that stops on the model's answer, at five turns or past five cents; one real run's `trace.json` (tokens and cost per call, no key in it) is committed; the tests pass from a recorded answer with no key, including one that proves the turn cap stops the loop; and I can explain model, token, tool, agent loop, MCP server and AI Worker in my own words.

Route: On my own
Hours: in class 2 · at home 3 · with real people 0 · total 5

# Step 02 notes: How AI Workers Work

## What I did

I built a tiny worker that runs a loop with one tool. It lives in
`venture/toolkit/tiny-worker/`. To run it: `npm install --prefix venture/toolkit/tiny-worker`,
then from that folder `npm run typecheck` and `npm test`. A real run also needs an API key
in `.env`, which I have not set up yet, so there is no `trace.json` so far.

## Chhe lafz

- Model: In my tiny worker, the model is the part that reads the question and decides whether to answer or ask for the tool.
- Token: A token is a small piece of text. I care about it because I pay for tokens going in and coming out.
- Tool: My one tool is `lookupCategories`, which returns a made-up kiryana shop's list of bookkeeping categories. The model asks for it, and my code actually runs it.
- Agent loop: It keeps going until the model gives an answer, or it reaches five turns, or the cost goes past five cents.
- MCP server: It is a program that offers tools to agents in a standard way. My tiny worker does not use one.
- AI Worker: It is an agent that is given a job and does it under human oversight. It has limits: five turns and five cents. For each result I can see its cost: trace.json will record tokens and cost per call, and I add the calls together. My tiny worker has no memory and no approval step yet.

(My co-founder filled in the tool's name and what it returns, changed "records" to "will record" because there has been no real run yet, and added the last sentence about memory and approval.)

## Dr. Gilsdorf rounds

Graded by my co-founder with the end-of-step prompt, on `venture/toolkit/tiny-worker/` and this file. Two rounds.

| Area | Round 1 | Round 2 | Evidence for round 2 |
| --- | --- | --- | --- |
| Correctness | 7.5/10 | 8.5/10 | `npm run typecheck` clean and `npm test` 4 of 4 passing, with the SDK now resolved from the project's own `node_modules`. Still no real run, so `trace.json` does not exist and the fixtures are hand-written, not recorded |
| Safety and privacy | 9.5/10 | 9.5/10 | `git check-ignore` proves `.env` is ignored; `.env.example` holds only a placeholder; no `sk-ant` string, email or phone number in any file git would track; all shop data is made up ("Made-up Kiryana Store"); the error handler never prints the key |
| Clarity for a reader | 8/10 | 8/10 | Every file comments why each part exists, and `loop.ts` is five numbered steps. Held back because this file still has no "What I did", "What I would do differently" or Reflection, and the decision log's kiryana row still says "To add: founder" under Why |

**What changed between the rounds:** round 1 found that `@anthropic-ai/sdk` had been installed in the repo root instead of in `venture/toolkit/tiny-worker/`. The typecheck passed anyway, because Node and TypeScript look for `node_modules` in parent folders too, so the mistake was invisible. On a fresh clone the real run would have failed. The stray root `package.json`, `package-lock.json` and `node_modules` were removed, `@anthropic-ai/sdk` was declared in `tiny-worker/package.json`, and the install was redone there with `npm install --prefix`.

**Gaps I am accepting for now, and why:**

- **Correctness 8.5, not 9.5.** The checklist asks for `trace.json` from one real run and a fixture recorded from it. Neither exists yet, because I have not set up the Console workspace and key. The step is not finished until that run happens, so this gap closes before I tag it.
- **Clarity 8, not 9.5.** Three sections of this file and one cell of the decision log are mine to write, and my co-founder is not allowed to write them for me.

**Caution:** these grades are my co-founder's own, on its own code, so they are not independent evidence. No second AI has reviewed this step; step 6 is the first milestone that asks for one. The tests and the checklist are the real checks, and a 9.5 would not make the missing real run acceptable.

## Practice questions

Practice: 6 of 11 (1 A, 2 C, 3 A, 4 D, 5 C D, 6 A, 7 D, 8 C, 9 C, 10 A, 11 B)

Missed: 1 (Domain 4, 4.2, re-read Key concepts), 4 (Domain 4, 4.2, re-read Key concepts), 6 (Domain 1, 1.3, re-read Key concepts), 7 (Domain 4, 4.2, re-read Key concepts), 9 (Domain 4, 4.2, re-read Key concepts)

Answered one at a time with the practice-questions skill. Its self-test still fails on Windows (in the mock part), so every verdict was also checked against the answer key in the step's README.

### Book questions (Learn first lessons)

Score: 18 of 24. Answered all at once on 22 December 2026; question 10 was left blank at first (answered A later, not right).

Missed: 4, 5, 10 (lessons 21.1, 21.1, 21.8), 17, 21, 22 (lesson 17.1). Full table: `work/book-practice-score.md`.

## What I would do differently

I would install a package in the same folder where it is used, and then run the tests to
check it there. This time `@anthropic-ai/sdk` went into the repo root instead of
`tiny-worker/`. The typecheck still passed, because Node looks in parent folders too, so the
mistake stayed invisible until round 1 and would have broken a fresh clone.

## Reflection

- What I learned: the caps are the real safety in an AI Worker, not the model. Five turns and
  five cents are what stop a loop that would otherwise keep calling the tool and keep costing
  money, so I now write the limit before I write the loop.
- What was hard, and how I got past it: `@anthropic-ai/sdk` was installed in the repo root
  instead of in `tiny-worker/`, and because Node also looks in parent folders the typecheck
  passed, so the mistake was invisible. I found it in round 1, removed the stray root files,
  declared the package in `tiny-worker/package.json`, and installed it there with
  `npm install --prefix`.
- What I will learn next on my own: setting up the Console workspace and key, then doing one
  real run so that `trace.json` records tokens and cost per call and the fixtures come from a
  recorded answer instead of being hand written.
