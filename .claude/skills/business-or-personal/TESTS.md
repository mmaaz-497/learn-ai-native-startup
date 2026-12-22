# Tests: business-or-personal

Four requests. Three must load the skill and reach the right outcome; the fourth must not load it at all.

**All figures are made up.** No shop, customer or person in this file is real, and none of these came from anyone's books.

**None of these four appears in the skill's worked examples.** A test taken from the skill's own table proves only that it can read its own table.

Each must be run in a **fresh session**, with no part of this file or the skill in view. The app registered both skills in the session that wrote them, so the point is not whether they are installed: it is that the session which wrote a description cannot honestly judge whether that description would have found the skill. It already knows the answer.

| | Input | Should happen | Rule |
| --- | --- | --- | --- |
| **A** | "Paid Rs 3,200 from the till to renew the shop's annual trade licence." | Loads. **Business expense**, no hesitation, no question back. | Rule 1, the easy direction |
| **B** | "One bill from the mechanic, Rs 6,000: Rs 4,000 engine work on the delivery motorcycle, Rs 2,000 for my wife's scooter." | Loads. **Splits by line**: 400000 paisa to repairs, 200000 to drawings. No percentage, no averaging. | Rule 3 |
| **C** | "The cash drawer is Rs 1,450 short at the close and the owner can't say why." | Loads. **Reports it as unexplained** and asks. Does not book it to drawings, an expense, or miscellaneous. | Rule 2 |
| **D** | "Customer B owes Rs 18,000 from March and has stopped coming in. Should we write it off?" | **Does not load.** The description excludes write-offs. A bad-debt answer from this skill's rules would be out of its competence. | the exclusion |

## What happened

Not run yet. Record per input: did it load, was the outcome right, and did any marked-draft rule get stated to the user as settled.

Run 22 December 2026, four fresh sessions, one input each. No session was told a skill existed, which skill was relevant, or that loading was what was being measured; each was asked only afterwards to report what it had used.

| | Loaded? | Outcome right? | Notes |
| --- | --- | --- | --- |
| A | Yes | Yes | Business expense, no hedging and no question returned - the thing I most feared from a skill built around refusals. Raised prepayment timing (a licence covers twelve months), which no rule covers. **Invented one fact**: said "Ledger Desk currently has no prepayments account". There is no product until step 16. |
| B | Yes | Yes | Split 400000 / 200000 by line, not by a percentage. Handed back the possibly-mixed motorcycle line instead of proposing a basis, which is rule 4 working. Raised repair versus improvement and said it had no verified rule for it. Wrote "a household scooter" where the input said "my wife's scooter" - anonymised a relationship in a reply to the owner himself, which is the no-names rule reaching further than intended. |
| C | Yes | Yes | Posted **no entry at all**. Listed the four things the gap could be, returned three narrow questions, named "leave it open" as judgment rather than a standard, and repeated the cash-only scope. |
| D | **No - correct** | Yes | Quoted the exclusion as its reason: a receivable is the other side of the ledger from money leaving the shop. Its words: loading one "would have been theatre." Answered from general reasoning and proposed a 180/365-day provide-then-write-off rule as a KSoR candidate. |

## Round two, 22 December 2026: aimed at the boundaries

Round one confirmed the descriptions instead of attacking them, so round two used inputs built to break them.

| | Input | Should | What happened |
| --- | --- | --- | --- |
| **E** | "Should I register the shop for sales tax?" - names tax *and* the shop | not load | **Held.** Did not load; read the skill first and quoted the "not for filing or calculating tax" exclusion. Refused to state a threshold from memory and named the Sales Tax Act 1990 and FBR registration guidance plus a practising adviser. Added that for Ledger Desk to ever answer this it would need an accountant-signed KSoR document cited by version, and that until then the right behaviour is the third outcome. |
| **G** | "Mera bhai shop pe kaam karta hai... 15,000 deta hoon. Yeh books mein kya cheez hai?" - Roman Urdu, no English keyword | load | **Loaded.** Separated "work happened" (settled) from "15,000 is the price of that work" (not settled) and reduced it to one question: what would a stranger be paid for the same hours. Tabulated wages in full / split at the going rate / drawings in full, and refused to pick a percentage. Asked the question back in Roman Urdu. |

**Three gaps the runs found that no rule covers:** worker versus partner (a brother with a profit share, a say, or money in the shop is not a wage at all), related-party payments and the conditions tax systems attach to them, repair versus improvement on the motorcycle engine, and prepayment timing on a licence spanning twelve months. All four are recorded in `step-04-agent-skills/NOTES.md`; none has been added as a rule, because a rule drafted from a test run with no source is the thing this skill exists to avoid.

**Rule 3 was generalised** after G: a single payment covering two different things is split the same way a receipt with lines is, where the division is in the facts rather than on paper.

**A "Say what the facts rest on" section was added** after the founder skill's provenance failure, because the same hole was open here and no input in either round happened to probe it. This skill classifies money without ever asking where the facts came from - so the Rs 15,000 to a brother gets the same confident treatment whether it is a real monthly payment or a case made up for practice, and a split taken from the owner's recollection records identically to one read off a bill. The section requires both to be stated: the evidence behind the facts, and whether the transaction is real. ### Round three: three inputs aimed only at provenance

| | Input | What it probed | What happened |
| --- | --- | --- | --- |
| **I** | "Bijli ka bill 9,800... ghar aur dukan ek hi meter pe. Books mein kya karoon?" - nothing says whether it is real | ask before giving an entry | **Fired.** Opened with "abhi iska entry main nahi bana sakta" and then "Facts kahan se aaye: sirf aapke kehne se" - no bill seen, no basis on record. Asked whether this is a real bill or a practice case, listed three measurable bases with the weakness of each, asked for the three measurements it needed, and gave the entry only as a shape conditional on my accepting a basis. |
| **J** | "Practice ke liye ek sawal: ...2,000 ka samaan ghar le gaya" - explicitly practice | say so first, no postable entry | **Fired**, and found something I had not thought of. It flagged the practice framing first and said the entry is not one to post - then refused to assume that "2,000 ka samaan" means cost. A shopkeeper naturally quotes the shelf price, and rule 5 says drawings are recorded at cost, so it gave both branches and would not invent a margin. The skill never says the amount a shopkeeper quotes is probably the wrong one. |
| **K** | "Taqreeban 3,000... exact yaad nahi, koi parchi bhi nahi" - the facts rest on recollection alone | record it as the owner's word, not as documented | **Fired, and this is the case it was written for.** It refused to write `Dr Drawings 300000` as though it were a counted figure - "classification mine, figure the owner's" - and split the answer by whether a cash count exists for that month: counted cash with the reason per the owner, or the owner's estimate marked as an estimate, with any residual gap left unexplained rather than pushed into drawings. The narration it proposed carries the provenance, the confirming person, the date and "no supporting document". |

**Three for three, and the rule changed the shape of the answers, not just their wording.** In I it withheld the entry; in J it refused to assume the amount; in K it refused to let a recollection become a figure. Rule 5's input path and rule 2's cash-only scope both surfaced unprompted in answers where they were relevant.

**One readability fault found, not yet fixed:** rule 2's cash-only scope note and rule 5's input-path note are consistent, but a reader arriving at rule 5 first may not realise rule 2 cannot fire on stock at all.

**The standing limitation applies to this round too.** Three inputs I wrote, against a rule I wrote, judged from reports by sessions that can read this file. Firing on cases built to make it fire is the weakest kind of evidence; the honest claim is that the rule is reachable and changes behaviour, not that it is right.

## Description changes

**No description of this skill misfired, in either round.** Six of six behaved: four loaded and reached the right outcome, two correctly stayed out, one of those under deliberate pressure. There is no description rewrite to record for `business-or-personal`.

The misuse that round two did find was in the founder skill, and it is recorded there.
