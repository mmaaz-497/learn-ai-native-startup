---
name: interview-debrief
description: Turns anonymized customer-interview notes into three lists - what the interview confirmed, what it challenged and what was surprising - each point carrying a short quote from the notes and the question that drew it out, plus the one question to ask next time. Use when the founder pastes or points to notes from a customer discovery interview, or asks for a debrief, a write-up or "what did we learn" from one or more interviews. Not for market or competitor research, reviews or forum posts, writing an interview guide before an interview, or summarising a meeting that was not a discovery interview.
---

# Interview debrief

Input: the founder's rough notes from one discovery interview. Several interviews: one debrief each, then a short "across these interviews" section at the end.

## Say what the input was

Before the lists, establish that the conversation happened. A time and a role in the notes - "last week, two shopkeepers" - are **not** that: constructed or role-played notes carry a date and a role as easily as real ones do. What distinguishes a real conversation is what it leaves behind: where it took place, how it was written down, who else was there, what was said that did not make the notes.

If that is not on the page, **stop. Ask, and write no lists until the founder answers.** Stating the assumption and carrying on is not asking. "I have taken these as a real conversation" looks careful and is not: the assumption is the thing that had to be checked, and the debrief below it reads as evidence from then on.

**A contradiction with the venture's own records is a stop, not a footnote.** If the decision log says no one has been interviewed yet, or its dates do not fit the notes, raise it and wait. Those records are the founder's account of what has really happened; notes that disagree with them are the likeliest thing in the fork to be unreal.

An empty `venture/evidence/` is not by itself a contradiction - it is normal until step 12, and the first real debrief has to be the one that fills it. Mention it, ask, and go on once the founder answers.

Notes that were role-played with an AI, or constructed to test something, produce three lists indistinguishable from real ones - same quotes, same contradictions, same confidence - and they are worth nothing. A finding from unverified notes is never written as though a customer said it.

## Identify no one

Before writing anything, read the notes for personal names, shop or company names, phone numbers, email addresses, street addresses, an exact location, social handles, and relationships that single a person out ("my cousin who runs...").

- Replace each with a role and a letter: `Shopkeeper B`, `a grocery shop in a residential market`.
- Never carry one into the output, not even inside a quote.
- Say at the top which kinds you replaced, and tell the founder to fix the source notes too.
- Never invent an identifier to fill a gap.

## The three lists

**Confirmed** - the interview supports something the founder already believed.
**Challenged** - it contradicts something the founder wrote down *before* the interview. Name what it contradicts (the decision log row, the problem statement, the open question).
**Surprised** - it was in neither the interview guide nor anything the founder had written down. Until step 11 produces a guide, judge this against `venture/docs/decision-log.md` and its open questions, and say that is what you judged against.

Each point is one line, in this shape:

`- **<the point in the founder's own words>** - "<quote>" (asked: "<the question>")`

- The quote is 15 words or fewer and appears in the notes **exactly** as written. Never smooth it, never join two people's words, and note `(translated)` if the note is a translation.
- The question is the one from the notes that drew the quote out. If the notes do not record it, write `(question not recorded)` - do not reconstruct it.
- A point with no quote behind it is not a point. Put it under **Claims I could not evidence**, with the line it came from, so the founder can decide whether it is memory or evidence.
- Where the notes are silent, write "the notes do not say". Never fill the gap.

## What to ask next time

One line: the single question this interview showed was missing, and why it matters.

## Output

Markdown in the chat, unless the founder asks for a file; a file goes in `venture/evidence/` as `interview-<n>-debrief.md`.

Never write to `venture/docs/decision-log.md`. A debrief is evidence; what to do about it is the founder's decision.
