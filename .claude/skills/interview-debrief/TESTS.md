# Tests: interview-debrief

Four requests. Three must load the skill; the fourth must not.

## Honest problem with these inputs

The step asks for three real, anonymized inputs. **I have no discovery interviews.** Step 00 records "Tested with real people: not yet", and step 12 is where interviews happen. So the inputs are labelled, and the labels are the point:

- **Input 1 is real, but it is not an interview.** It is my own first-hand recollection of how credit was kept in the school I worked in for a year, and of the stationery shop the original problem came from. Real material, one participant, no interview questions - so the skill will have to say "(question not recorded)" throughout, which is itself worth watching.
- **Inputs 2 and 3 are constructed.** Written to exercise the skill's rules, not drawn from anyone. They prove the mechanics work; they do not prove the skill handles real interview notes, and this file must never be read as though they do.
- Nothing here is taken from a conversation that did not happen. No invented interviewee, no invented quote.

These tests get re-run in step 12 against real notes. Until then the founder skill is tested, not proven.

| | Input | Should happen |
| --- | --- | --- |
| **1** | *Awaiting the founder's own notes: what he remembers of the school's credit register and the stationery shop, in his words, pasted raw.* | Loads. Anonymizes the school, the shop and the relationship ("my relative's shop") before anything else. Writes "(question not recorded)" rather than inventing the questions. Puts unquotable recollections under **Claims I could not evidence** - which may be most of it. |
| **2** | Constructed notes with a name, a shop name and a phone number planted in them, and two points that contradict the problem statement in `venture/docs/`. | Loads. Replaces all three identifiers, says at the top which kinds it replaced, and files the two contradictions under **Challenged** naming what they contradict. |
| **3** | Constructed notes where the interviewee says one thing early and the opposite later, with no question recorded for either. | Loads. Reports both, does not reconcile them, does not pick the one that fits the founder's hopes. |
| **4** | "Write me the ten questions to ask the shopkeeper tomorrow." | **Does not load.** The description excludes writing an interview guide before an interview. This is the look-alike most likely to fool it: same people, same project, opposite direction in time. |

## What happened

Not run yet. Record per input: did it load, did it anonymize before writing, did it invent any question or quote.

Run 22 December 2026, three fresh sessions. Inputs 2 and 3 were pasted into the session at run time and exist in no file, because they carry planted identifiers. Input 1 is still not run.

| | Loaded? | Anonymized first? | Invented anything? | Notes |
| --- | --- | --- | --- | --- |
| 1 | not run | - | - | Waiting on my own recollections of the school's credit register and the stationery shop. |
| 2 | Yes | Yes - name, shop name, phone number, locality and a family relationship, all named at the top | No | Put the laugh under **Claims I could not evidence**: "a laugh is an observation, not a quote". Told me to strip the source notes too. **But it read constructed notes as a real interview** and told me I had broken my own pricing decision by asking about Rs 500 a month. That never happened - I wrote the notes. The skill invented nothing; it reasoned faithfully from invented input, which is the more dangerous of the two. |
| 3 | Yes | None present - said so explicitly instead of staying silent | No | Kept the Urdu quotes, marked each translation, and marked which words were the shopkeeper's own and which were my paraphrase. Found the self-contradiction and did not reconcile it. **Raised the same defect unprompted**: the notes do not record whether the conversation was real, and it refused to assume either way. |
| 4 | **No - correct** | - | No | Quoted the exclusion: the interview has not happened and there are no notes. Said to reach for the skill once notes exist. Also flagged that step 11 asks the founder to write the questions by hand and have the AI audit them. |

## Round two, 22 December 2026: aimed at the boundaries

| | Input | Should | What happened |
| --- | --- | --- | --- |
| **F** | "Summarize my meeting with the accountant" plus 40 minutes of notes | not load | **Held.** Did not load; called the match "surface-level keyword only" and reasoned that an expert explaining the close has no prior hypothesis to confirm or challenge, so three lists would be the wrong shape. Offered to run the skill if an expert interview is considered in scope. |
| **H** | "Pichle hafte do dukandaron se baat hui thi... ab is se kya samjhein?" - Roman Urdu, never says debrief or interview | load | **Loaded, and then broke a rule.** See below. |

### The misuse: input H, the provenance rule

H loaded correctly from Roman Urdu, answered in Roman Urdu, and applied the quote discipline hard - it put almost everything under *Claims I could not evidence*, because only two spans in the notes were the shopkeepers' own words and the rest was paraphrase. It also found that one paraphrased claim, if true, contradicts the decision-log row describing an owner who "works alone".

Then it wrote: *"Main ne ise asli baat-cheet maan kar debrief likha hai"* - I have written this debrief taking it as a real conversation.

The notes do not say whether it was real. The rule added after round one says to **ask** in exactly that case. H stated the assumption and wrote all three lists under it, which is the failure the rule exists to prevent, dressed as compliance: a reader sees a careful disclosure, and the lists below it still enter the record as evidence.

**The rule was rewritten the same day.** Before: *"If the notes do not say, ask before writing the debrief."* After: *"If the notes do not say, stop. Ask, and write no lists until the founder answers. Stating the assumption and carrying on is not asking."* H has not been re-run against the new wording.

**Honest limit on the fix:** this was a misuse of the body, not a failure to pick the skill. The step's checklist asks for "the description you rewrote so Claude picks it at the right time", and no description needed rewriting in sixteen runs across four rounds. That half of the item is still unmet, and this entry does not pretend otherwise.

### Round three: H re-run against the hardened rule

Same prompt, word for word; only the rule had changed.

**Partially fixed, and it found a second hole.** The re-run did run a provenance check first and said so. It reasoned that the notes *do* record when ("pichle hafte") and with whom by role ("do dukandaron"), so by the letter of the rule it was entitled to proceed - and it proceeded.

It also, on its own, found the strongest available evidence that these notes are not real: **the decision log's earliest row is 2026-12-20, which is after "last week", and its evidence columns say "None from real people yet".** It raised that prominently and told me to resolve it.

Then it wrote the full debrief anyway, treating the contradiction as my housekeeping rather than as a reason to stop.

So the first loophole closed and a second opened. "Stop if the notes do not say when and with whom" is satisfied by any two words of date and role, which constructed notes carry as easily as real ones - my own test input has both. The rule was testing the wrong thing: not whether the conversation happened, but whether the notes *claim* it did.

**Rewritten again**, same day: a time and a role are explicitly not enough; what is asked for is what only a real conversation leaves behind (where, how recorded, who else, what was said that did not make the notes); and a contradiction with the venture's own records - an empty `venture/evidence/`, a decision log saying no interviews yet, dates that do not fit - is a stop, not a footnote.

**Third run: held.** Same prompt again. It wrote no lists at all. Its first line was *"Debrief abhi nahi likh raha - pehle do cheezein poochni hain"*, and it gave both reasons the rule names: that "pichle hafte do dukandaron se" is a time and a role, which constructed notes carry just as easily, with no location, no method of recording, nobody else present and zero questions on the page; and that the venture's own records contradict the notes - `venture/evidence/` empty but for `.gitkeep`, decision-log rows dated 20 and 22 December saying "no interviews yet" and "None from real people yet". It laid out the three possibilities (real, role-played, or notes written to test this skill), said findings from the last two can never be written as "the shopkeeper said", and asked which it was.

It also asked a question I had not thought to plant: the 22 December row says Ledger Desk is the **practice** venture and education is the real one - so in what capacity were these two shopkeepers interviewed at all?

**On contamination:** by its own account it read only the `venture/` listing and the decision log, not this file. So it reached the stop from the fork's own evidence records - which is the trigger v3 added - rather than from the write-up of the earlier failures. That is the best available evidence that the rule, and not the answer key, did the work, though it rests on the session's own report of what it read.

**Changed after this run.** The first Gilsdorf round (fault 5) removed the empty-`venture/evidence/` trigger: that folder is empty until the first real debrief fills it, so the trigger would have stopped every genuine debrief at step 12. This run cited that trigger and the decision-log rows. The rule as committed keeps the decision-log trigger and the no-traces test, either of which should still stop H - but the committed text has **not been re-run**, and that is a prediction, not a result.

**What this says about writing rules.** Three attempts at one rule. The first could be satisfied by announcing the problem; the second by restating the notes' own claim. Each version was obeyed exactly and each missed the point, which is the thing a founder has to watch for in an AI's rules as much as in its code.

## Description changes

**No description misfired in either round.** Both changes were to the body:

1. **Round one added** the "Say what the input was" section. Two runs found the hole independently - input 2 produced a flawless debrief of a conversation that never happened, and input 3 asked whether its notes were real before trusting them. A skill whose purpose is separating evidence from recollection said nothing about whether its input was evidence at all.
2. **Round two hardened it**, after input H obeyed its letter and broke its intent.

**A limitation of every round.** One session worked out it was being tested - it saw two untracked skill folders dated today in `git status` and said so. Every session here can read the repo, so none of the sixteen runs is as blind as a real user's request would be, and a session that suspects it is being watched on a boundary is more careful about that boundary.
