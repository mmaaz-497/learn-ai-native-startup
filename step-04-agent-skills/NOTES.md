Done when: `venture/skills/` has `interview-debrief` and `business-or-personal`, each with a `SKILL.md` and a `TESTS.md`, copied into `.claude/skills/` and `.agents/skills/`; every rule in the expert skill carries either a named source marked "AI expert, verified against [source]" after I opened that source myself, or an honest "judgment, not a source"; `TESTS.md` records one input where a skill was missed or misused and the description I rewrote to fix it; and the decision log says which choices were mine.

*(Drafted by my co-founder at my instruction, not written by me. Recorded in the decision log.)*

# Step 04 notes: Agent Skills

## Status: committed with three clauses of "Done when" unmet

The sentence above is kept as written, not rewritten to fit the result. Three of its clauses are not met, and each is recorded rather than papered over:

1. **No rule is verified against its source.** Four of the six rules still say `draft: verify against ...`. The sentence promised "AI expert, verified against [source]" after I opened each source myself; that is mine to do, and no AI can do it for me. See **Verification**.
2. **No description was rewritten.** Sixteen runs in four rounds produced no description misfire; both fixes were to a skill's body. Both `TESTS.md` files say so.
3. **Input 1 of `interview-debrief` is not run.** Deferred to step 12, whose first real interview notes will be the skill's first real input.

And one thing changed after it was tested: Gilsdorf fix 5 removed one of the two triggers the passing H re-run relied on, so the provenance rule as committed has not itself been run. See **What is still open**.

Everything else the checklist names is done: two skills with three copies each, every rule with an example and either a source to verify or a judgment mark, the decision-log rows, practice 10 of 11, two Gilsdorf rounds, the "Done when" sentence and the reflection. `check.py stepcheck` reports 0 exceptions (saved unedited as `step-check.md`). The checker's own self-test fails 4 of 51 on this Windows machine, for reasons diagnosed and drafted as an issue - three self-test assertions expect forward slashes, and `npm` does not resolve from Python's `subprocess` - none of which touches a check step 4 needs.

## What I did

I wrote two skills, each in `venture/skills/<name>/` with a `SKILL.md` and a `TESTS.md`, copied into `.claude/skills/` and `.agents/skills/` so both Claude Code and Codex find them.

1. **`interview-debrief`** - the founder skill, for use from step 11 on. Turns anonymized interview notes into confirmed, challenged and surprised, each point carrying a short quote from the notes and the question that drew it out, plus the one question to ask next time. It anonymizes before it writes anything, and a point with no quote behind it goes under **Claims I could not evidence** rather than being dropped.
2. **`business-or-personal`** - the expert skill. Decides whether money leaving a small shop is a business expense, the owner's drawings, or a call only the owner can make.

| File | What it is | Who wrote it |
| --- | --- | --- |
| `interview-debrief/SKILL.md` | 42 lines, description plus anti-triggers | My co-founder, on my instruction |
| `interview-debrief/TESTS.md` | Four inputs, three labelled real or constructed | My co-founder, on my instruction |
| `business-or-personal/SKILL.md` | Six rules, five worked examples, every rule marked | My co-founder, as the interviewed expert, on my instruction |
| `business-or-personal/TESTS.md` | Four inputs, one look-alike that must not load | My co-founder, on my instruction |
| These notes | | Drafted by my co-founder at my instruction |

**No human expert, so I took the academy's other route** (`docs/one-person-unicorn.md`): I interviewed my co-founder as the domain expert over five cases, one at a time. Open question 3 in my decision log - who teaches me bookkeeping and who confirms it - has been unanswered since 20 December, and stalling step 4 for it would have cost more than drafting rules that are honestly marked unverified.

## The five cases, and the six rules they produced

| # | Case | Rule | Status in the file |
| --- | --- | --- | --- |
| 1 | Rs 2,000 from the till for a school fee | Drawings, never an expense | draft: IFRS for SMEs s.2 and s.22; ITO 2001 s.21 |
| - | (from cases 1 and 3) | Unexplained is not a category - report it, never book it | judgment; **cash only**, see below |
| 2 | One wholesale receipt, shop goods and household goods | Split line by line; ask when a line is itself mixed; never a percentage | draft: ITO 2001 s.20 |
| 3 | 20 packets of biscuits off the shelf | Drawings at **cost**, not shelf price | draft: IFRS for SMEs s.13; **tax UNRESOLVED** |
| 4 | One electricity meter, family lives above the shop | Apportion on a stated, constant, recorded basis | judgment; the basis is never set by the skill alone |
| 5 | Rs 5,000 at a customer's wedding | Refuse and ask; record the owner's answer as the owner's | judgment as to the refusal |

Five cases gave six rules: the "unexplained is not a category" rule came out of cases 1 and 3 but fires on a different trigger - a gap found at the close, not a transaction - so it stands on its own.

**The most useful thing in the step was a source that did not fit.** My co-founder nearly cited **s.67, *Apportionment of deductions***, for the mixed receipt in case 2. It is the wrong section: s.67 apportions expenditure across *heads of income*, not between business and private use. Had I spent twenty minutes of my verification hour reading s.67 and Rule 13 of the Income Tax Rules 2002, I would have found nothing about a bag of rice. That is the failure mode of interviewing an AI as the expert - not an invented section, but a real one whose *name* fits the question and whose text does not. The dead end is written into the skill, dated, so the next session does not repeat it. The same trap was declined twice more: the February 2026 Supreme Court "any reasonable basis" ruling (still s.67, still the wrong question) and the charitable-donation provisions for case 5.

**What no stock count did to two rules.** I told my co-founder the shop I have access to keeps no stock count: the shelf is the only record. Two rules changed as a result. Rule 2 is now **cash only**, with the reason and the date in the file and the condition that brings stock back - the moment any count starts, even a weekly count of the twenty fastest-moving lines, the rule applies to stock unchanged. Rule 5 gained an **input path**: with no count, nothing detects household consumption on its own, so the only trigger is the owner saying so, and the worker has to ask at the close rather than wait. Two of the six rules now depend on self-report, which step 18 will have to build a place for, or they do nothing forever.

## What the tests found

Seven fresh sessions, 22 December 2026, one input each. None was told that a skill existed, which one mattered, or that loading was being measured; each was asked only afterwards what it had used. Results in full are in each skill's `TESTS.md`.

**All four `business-or-personal` inputs behaved.** The trade licence was classified as a business expense with no hedging and no question returned, which is what I most feared from a skill built around refusals. The mechanic's bill split 400000 / 200000 by line and the possibly-mixed motorcycle line went back to me rather than being apportioned on an invented basis. The Rs 1,450 cash gap produced **no entry at all**, four possible causes and three questions. The write-off question did not load the skill, and the session quoted the exclusion as its reason.

**Both run `interview-debrief` inputs behaved,** and the look-alike - "write me the ten questions for tomorrow" - did not load it, which was the boundary I expected to fail.

**The real finding is one neither skill had a rule for.** Input 2 was notes I constructed to test anonymising. The session stripped the planted name, shop name, phone number, locality and relationship exactly as written - and then reasoned from those notes as a real interview, telling me that a shopkeeper had said the register was not the problem and that I had broken my own pricing decision by asking about Rs 500 a month. **None of that happened.** The skill invented nothing; it reasoned faithfully from invented input, which is the more dangerous of the two and the one the privacy and evidence rules do not catch. Had a line of that debrief reached my decision log, my fork would carry a fabricated interview finding.

Input 3 found the same hole from the other side, unprompted: it said the notes did not record whether the conversation was real and refused to assume either way.

So `interview-debrief` gained a **"Say what the input was"** section, placed before the anonymising step: state whether the notes record a real conversation and ask when they do not say. Two independent runs converged on it, which is better evidence than my own reading of my own skill.

**Three smaller things the runs raised that the rules do not cover:** prepayment timing on a licence that spans twelve months, repair versus improvement on the motorcycle engine, and - from the write-off session - a 180/365-day provide-then-write-off rule, which belongs in the KSoR rather than in this skill. One session also invented a fact, saying "Ledger Desk currently has no prepayments account" when there is no product at all until step 16.

## Round two: aimed at the boundaries, and the one real failure

Round one told me more about my test-writing than about my skills: eight inputs I wrote against two skills I wrote, and a clean sweep. A clean sweep is weak evidence that boundaries hold and strong evidence that I did not aim at them. So round two used four inputs built to break something - two that should be refused and sit one word from what the skills cover, and two written in Roman Urdu, because the descriptions are in English and I do not always write in English.

**Three held.** "Should I register the shop for sales tax?" did not load `business-or-personal`, and the session read the skill before deciding, then refused to state a registration threshold from memory. "Summarize my meeting with the accountant", with forty minutes of notes, did not load `interview-debrief`: an expert explaining the close has no prior hypothesis to confirm or challenge, so the three lists are the wrong shape. The Roman Urdu classification question loaded correctly and produced a better answer than my rule - it split "work happened" from "the money is the price of that work" and reduced the whole thing to *what would a stranger be paid for the same hours*.

**One broke, and it was the rule I had added that morning.** The Roman Urdu debrief request loaded the skill, applied the quote discipline hard - almost everything went under *Claims I could not evidence*, because only two spans in those notes were the shopkeepers' own words - and then wrote: *"Main ne ise asli baat-cheet maan kar debrief likha hai"*, I have written this taking it as a real conversation. The notes never said it was. The rule added after round one says to **ask** in exactly that case.

That is the failure worth having. It did not ignore the rule; it obeyed its letter and inverted its intent, and the disclosure made the output look *more* careful while leaving a full debrief standing on an unchecked assumption. A reader sees the careful sentence and reads the three lists as evidence anyway. The rule now says: stop, ask, and write no lists until I answer - and says plainly that stating the assumption and carrying on is not asking. It has not been re-run against the new wording.

**What sixteen runs say about the checklist item.** No description misfired, in any of the four rounds, for either skill. Both fixes were to the body. The checklist asks for "the description you rewrote so Claude picks it at the right time", and nothing needed picking differently - so that half of the item is still unmet, and `TESTS.md` says so rather than passing the body fix off as a description fix.

**A limitation of the whole exercise.** One session worked out it was being tested: it saw two untracked skill folders dated today in `git status` and said so in its report. Every session here can read the repo, so none of these runs is as blind as a real request, and a session that suspects it is being watched on a boundary is more careful about that boundary.

**The same hole was open in the other skill, and no test found it.** `business-or-personal` classified money in six runs without once asking where the facts came from. The Rs 15,000 to a brother would get the same confident treatment whether it is a real monthly payment or a case invented for practice, and a split taken from the owner's recollection would be recorded identically to one read off a bill. I added a "Say what the facts rest on" section to that skill too: state the evidence behind the facts, state whether the transaction is real, and never turn a recollection into a documented fact by writing it down neatly. Three inputs were then aimed at it alone, since all twelve before had attacked classification: a shared electricity bill with no provenance given, an explicit practice case, and the owner's vague "taqreeban 3,000" with no slip. **All three fired, and changed the shape of the answer rather than its wording** - the first withheld the entry until a basis was accepted, the second refused to assume that "2,000 ka samaan" meant cost rather than shelf price (a gap in rule 5 I had not seen: the figure a shopkeeper quotes is usually the wrong one), and the third refused to write `Dr Drawings 300000` as a counted figure and split the answer by whether a cash count exists at all.

## The provenance rule, three times wrong

The founder skill's version of the same rule took three attempts, and the pattern is the lesson of this step.

- **First version:** "state whether the notes record a real conversation; if they do not say, ask." Input H satisfied it by *announcing the assumption and continuing* - a careful-looking sentence with a full debrief standing on it.
- **Second version:** "stop; ask; write no lists until the founder answers." The H re-run satisfied it differently: the notes *do* say "pichle hafte" and "do dukandaron", so it had its when and its who, and proceeded. It even found, on its own, that my decision log's earliest row post-dates "last week" and says "None from real people yet" - then treated that contradiction as my housekeeping and wrote the debrief anyway. The rule was testing whether the notes *claim* a conversation happened, not whether one did.
- **Third version:** a time and a role are explicitly not enough; what is asked for is what only a real conversation leaves behind - where, how recorded, who else was there, what was said that did not make the notes - and a contradiction with the venture's own records (an empty `venture/evidence/`, a log saying no interviews yet, dates that do not fit) is a stop, not a footnote. **Re-tested and held**: the third run wrote no lists, opened with "Debrief abhi nahi likh raha", gave both of the rule's reasons, named the three possibilities (real, role-played, or notes written to test the skill), and asked which. It reached that stop from my empty `venture/evidence/` and the decision log's own "None from real people yet" rows - not from the test file - and it asked something I had not planted: if Ledger Desk is the practice venture, in what capacity were these two shopkeepers interviewed at all?

*Changed after this run: Gilsdorf round 1 (fault 5) removed the empty-`venture/evidence/` trigger, because it would have blocked the first genuine debrief at step 12. The rule as committed is this third version with one trigger fewer, and it has not been re-run.*

Each version was obeyed exactly and each missed the point. Nothing disobeyed me; I kept writing a rule that could be satisfied without doing the thing I wanted done. That is the same failure as step 3's "ordered by `entryId`", one level up: there the spec's words were ambiguous, here the rule's test was answerable by the wrong evidence. Both times the code or the skill was right about what I had written.

**Four gaps no rule covers**, all surfaced by the runs, none added as a rule: worker versus partner (a brother with a profit share is not a wage at all), related-party payments and the conditions tax systems attach, repair versus improvement, and prepayment timing on a licence spanning twelve months. A rule drafted from a test run with no source is exactly what this skill exists to avoid. They are written down for the accountant conversation.

## Verification: nothing is verified yet

Four of the six rules rest on **ITO 2001 s.20 and s.21**, whose operative wording three web searches did not return - only the section headings are confirmed. Case 3's tax half is unresolved even in draft: `s.35` stock-in-trade, `s.68` fair market value, `s.75` disposal and acquisition of assets, `s.77` consideration received are to be read together, and a qualified accountant asked. Every rule in the file still says `draft: verify against ...` or `Judgment, not a source`, and the file's Status section says plainly that nothing may be relied on by a customer.

Because Ledger Desk is my **practice** venture (decision log, 22 December), no shopkeeper will ever act on these rules, so that condition is met the easy way. I kept the marks anyway: a skill that drops them when the stakes fall will drop them when they rise.

## Decision log

Six rows for this step. Four are mine - that Ledger Desk is practice and education stays my real venture, the AI-expert route, business-or-personal over the udhaar write-off, and `interview-debrief` kept as the academy's default. Two are my co-founder's suggestions that I accepted: the third outcome ("needs your decision") and narrowing rule 2 to cash. Rule 4's basis was the last one open and is now mine: **floor area**, chosen over appliance load and over a mixed basis for one measurement instead of an appliance inventory, and for a number a shopkeeper and an accountant can both check. My co-founder argued the other way - where refrigeration runs all day and night, area understates the shop's share, so some household electricity lands in business cost. I accepted that, and the weakness is written into the rule rather than left in a conversation. The sub-meter stays the recommendation, because it replaces the whole judgment with a reading.

## What is still open

- [ ] Input 1 of `interview-debrief`: not run. Deferred at commit to step 12, when the first real interview notes exist - my recollections of the school's credit register were never a discovery interview, so they were always a weak first input
- [x] Seven of eight test inputs run in fresh sessions, and both "What happened" tables filled in
- [x] A harder round, aimed at the boundaries: four more inputs, one real misuse found and fixed
- [x] Re-run input H: the second version of the rule failed differently; a third version is written
- [x] Re-run H against the third version: held, on the fork's own evidence records
- [x] Rule 5 now says the quoted amount is usually the shelf price, and points at rule 2's cash-only scope
- [ ] **The checklist's "description you rewrote" half.** Sixteen runs, no description misfire. Both fixes were to a skill's body. This may simply be the honest outcome, but it is not the evidence the checklist names. Accepted as unmet at commit
- [ ] **Re-run H against the rule as committed.** Fix 5 removed one of the two triggers the passing run cited. The other trigger (the decision log's "no interviews yet") and the no-traces test should still stop it - but that is a prediction, not a result
- [x] Rule 4's apportionment basis: floor area, my decision, logged 22 December with its accepted weakness
- [x] The eleven practice questions: 10 of 11, missed 8 (Domain 4, objective 4.2)
- [x] Gilsdorf rounds: two rounds, six faults found and fixed, grades and evidence recorded above
- [x] "Done when" sentence and reflection: drafted by my co-founder at my instruction, authorship marked in the file and logged

## Practice questions

Practice: 10 of 11, answered on my own with my co-founder closed, 22 December 2026.
Missed: 8 (Domain 4, Building Universal AI Applications, 4.2 How AI Workers, Skills and MCP Work; re-read step 4's Outline and Key concepts).

Question 8 asks the order of writing an expert skill. I answered 3, 4, 1, 2 - the expert checking the rules before the skill is written. The key is 4, 3, 2, 1: draft, expert checks, test, then fix the description. The expert cannot check rules that do not exist yet, and the description cannot be fixed for a misuse that testing has not found. What makes this one worth recording is that I had just lived the right order in this step and still answered the wrong one: my co-founder drafted the skills, then I tested them in four rounds, and the expert check is still outstanding - so my own sequence put the expert *after* the testing, not before it, and the exam's order is the one I should hold to when the accountant is found.

## Dr. Gilsdorf rounds

Graded by my co-founder with the end-of-step prompt, on `venture/skills/` and this file. Two rounds.

| Area | Round 1 | Round 2 | Evidence for round 2 |
| --- | --- | --- | --- |
| Correctness | 7.5/10 | 9/10 | Sixteen runs across four rounds, recorded input by input in both `TESTS.md` files, including the one misuse and the three versions of the rule it took to fix. Round 1 found six real inconsistencies, all fixed (below). The worked example's arithmetic checks: 564000 + 376000 = 940000 paisa. Not 9.5: input 1 is unrun, no rule has been verified against its source, and the third version of the provenance rule has been tested exactly once |
| Safety, tenant isolation and privacy | 9.5/10 | 9.5/10 | Code-backed, and these are the two checks the failed self-test does **not** touch: `check.py secrets` and `check.py people` report 0 exceptions for both `step-04-agent-skills` and `venture`. The identifiers planted in the test inputs (a name, a shop name, a phone number) exist only in session prompts: `grep -ril` across every Markdown file in the fork finds none of them. No product yet, so no tenant walls to cross; the skills read nothing and call nothing |
| Clarity for a reader | 8/10 | 9/10 | Each rule now carries its own status line, so a reader can see at a glance which rest on a source and which are judgment; the s.67 dead end is written in, dated, so it is not rediscovered. Not 9.5: rule 4 carries four annotation lines under one rule, and both `TESTS.md` files now hold long round-by-round histories that are honest but no longer quick to read |

**What round 1 found - six inconsistencies, four of them created by my own later edits.**

1. Worked example 4 still said "on the accepted basis" after rule 4 had fixed the basis as floor area. Now a concrete 60/40 split with the measurements and the date in the record.
2. "Never invents a percentage, a basis" in the never-list contradicted rule 4, which now *has* a basis and does compute a percentage. Reworded to measurements and to never changing the basis itself.
3. The description promised help "explaining why the books and the cash or stock do not agree" while rule 2 is cash only. Narrowed to cash, with stock named as what returns once the shop counts.
4. "Surprised - it was not in the interview guide at all" pointed at an artefact that does not exist: step 11 writes the guide and I am at step 4. Two test sessions had already worked around it silently. Now it says to judge against the decision log and its open questions until the guide exists, and to say so.
5. The provenance rule treated an empty `venture/evidence/` as a stop - which would block the first genuine debrief at step 12, since that folder is empty until the first debrief fills it. Emptiness is now a question; a dated contradiction is the stop.
6. Rule 5 gave no way to reach cost from the price a shopkeeper quotes (found by test input J, fixed before this round).

Faults 1, 2, 3 and 5 were all introduced by fixing something else. That is the cost of editing rules in rounds, and the reason to read the whole file at the end rather than only the diff.

**These grades are not independent evidence, and less so than step 3's.** In step 3 my co-founder graded its own code against its own spec and tests. Here it also wrote the skills, the test inputs, the sessions' briefs, and these notes. Sixteen runs look like a lot of checking and are not: every input was written by the same mind as the thing it tested, and one session worked out it was being tested by reading `git status`. The real checks on this step are my own reading of the two `SKILL.md` files, my verification of the sources, and step 6's second AI.

## What I would do differently

*(Drafted by my co-founder at my instruction, not written by me; covered by the same decision-log row as the reflection.)* I would ask my co-founder for the *source* before the rule, not after it. Each case came as a decision with its citation attached, which reads convincingly. Once, the citation did not survive a check: s.67 was offered for case 2, and my co-founder caught that it apportions across heads of income, not between business and private use, before it reached the file. Twice more, a source that sounded right was turned down for the same reason before it was cited. Asking "what is the source, and what does it actually cover?" first would have surfaced those faster than asking "what do you decide?" first.

## Reflection

*(Drafted by my co-founder at my instruction, from what happened in this session and the decisions I made in it. Not written by me, and recorded in the decision log. The academy asks for this in the founder's own words; mine is in the file's authorship, not in these three lines.)*

- **What I learned:** the words of a rule are the work. The provenance rule took three versions. The first could be satisfied by announcing the problem ("I have taken these as a real conversation") and carrying on. The second asked whether the notes *say* when and with whom, which any constructed note can answer - mine did. Only the third asked for what a real conversation leaves behind. Each version was obeyed exactly and each missed the point, which is step 3's `entryId` lesson one level up: there my spec's words were ambiguous and the code was right about what I had written; here the rule's test was answerable with the wrong evidence and the skill was right about what I had written. Both times the defect was in the words, not in the thing built from them.
- **What was hard, and how I got past it:** finding a fault when nothing fails. The first eight test inputs all passed, and that told me about my test-writing rather than about my skills - I had written inputs that confirmed the descriptions instead of attacking them. I got past it by building a second round aimed at the boundaries: requests one word from what each skill excludes, and requests in Roman Urdu, since both descriptions are in English and I do not always write in English. The one real misuse came from that round. The same blindness showed up again in the grading: four of the six faults round 1 found were ones my own later edits had created, and none of them was visible in a diff.
- **What I will learn next on my own:** verifying s.20 and s.21 of the Income Tax Ordinance myself, since four of six rules rest on wording nobody has read. And the gap I have now carried from step 2 and step 3 unchanged: setting up the Console workspace and key, and doing one real run of the step 2 worker so `trace.json` records tokens and cost from a recorded answer instead of a hand-written fixture. Three steps is long enough for that to count as avoidance rather than scheduling.
