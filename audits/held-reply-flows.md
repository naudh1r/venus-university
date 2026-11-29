# Held replies: every flow

A map of what should happen to a held reply in every case, before anything is built. ✅ = decided,
❓ = still to decide, 🔍 = to check in the code.

**The principle:** while a scene is on, nobody **texts**, but anyone can **glance** at their phone.
- The reader's composer is already closed during a scene (`composerClosed` includes `sceneActive`),
  and an ordinary reply in flight is abandoned when a scene with her starts.
- A held reply follows the same rule: it is never written or sent from a moment the contact is
  with the reader. She can have glanced at his texts, so she knows them and answers in person.
- Afterwards she answers by text at the next opening where they're apart: an **owed reply** (F).

**And at a landing, one text per person:** whatever she sends there (a plan text, an owed reply, a
held reply, a reach-out, an invite) is one text, and if she has a plan with the reader for that
slot, that text carries the plan's Yes/No (G).

## The pieces

**Why a reply is held** (only when a mod opts in, After Hours today):
- **Busy:** she's in class or at work in the slot the reader texts in (`textWhileBusy`).
- **Idle / away:** After Hours marks her idle; she replies "later, when back on the phone".
- **Asleep:** idle during After Hours' night; she replies in the morning.

**What a held reply is:** written right after the reader's texts (the slot-end wait from the bug 1
fix is undone), framed for later ("as she would after class", "later tonight, when she is back on
the phone"), kept hidden, shown at its landing. Its status line plays at the ending of the slot the
texts were sent in, and that slot's ledger reads it (`idleHeldReplies`), counted once.

**What can be on it:** text only · a Photo Feature picture (finished, or still drawing) · an
invitation for a later slot (bug 3) · a block (`data.blocked`) · a failure (retry pending).

**How a block's opening is written** (`fetchSlotIntro`, run at the previous block's scene ending,
before the next landing; one `slot_intro` call): separate lists and rolls for the plan texts and
ordinary invites (`pickSlotAskers`), an occasion invite, love-life texts, the ordinary reach-out
roll (`pickSlotReachOut`), posts and more. Today a held reply due at that landing excludes her from
**all** of them (`heldReplyDueAt`): "a written or still-pending held reply owns her text at its due
landing".

## A. She is NOT in the reader's scene that slot

| # | Case | What happens |
|---|---|---|
| A1 | Busy, reader does something else (his own class, work, relax, a scene without her) | ✅ held; status line at this slot's ending; shown at her landing |
| A2 | Idle/away, same | ✅ same |
| A3 | Asleep (night), reader stays in | ✅ same; shown in the morning |
| A4 | Reader texts her again before her landing | ✅ as today: the texts merge into one hold (`firstPlayerId`), the reply is rewritten for all of them |
| A5 | Held reply carries an invitation for a later slot | ✅ invitation arrives with the reply (bug 3, Codex's classifier fix); the ledger still owns plans already agreed |
| A6 | Held reply blocks the reader | ✅ as today: the block lands with the reply |
| A7 | She has a plan with the reader at the reply's landing | ✅ see G: the held reply carries the plan's Yes/No |

## B. She IS in the reader's scene that slot: drop the reply, she answers in person

**One rule, checked once when the scene starts:** if she is in the scene's cast, her held reply is
dropped. A scene's whole cast is present from its start; nobody joins later, and leaving early
doesn't undo the drop (she still met him).

It doesn't matter how she got into the scene, for example:
- a class they share;
- the reader going to her workplace during her shift;
- a meet-up they planned for that slot (core lets someone busy meet "before or after" her class or shift);
- the scene's cast picking her by chance (idle or away, e.g. Lina at the lounge).

If she's **not** in the cast (the class was cancelled, she's off sick or away, or the reader is
simply somewhere else), nothing is dropped: see A.

**What "drop" means (✅):**
- delete the held reply's messages (text and any picture) and clear `heldReply`; no status line,
  ledger entry or landing for it later;
- mark the reader's texts as **read** (she glanced at them, had no time to answer);
- the scene request's texting history for her includes the reader's unanswered texts, plus one line
  that she saw them just before and hadn't replied, so she can bring them up in person;
- record that she **owes** the reader a reply (F);
- decided **once the cast is known, before the scene is requested**;
- every hold kind (busy, idle/away, asleep).

## C. What's on the reply when it's dropped

| # | Reply state | What happens |
|---|---|---|
| C1 | Not written yet (call in flight) | ✅ abandon the call, as core does for an ordinary reply when a scene with her starts; its result is discarded if it lands later |
| C2 | Written, text only | ✅ dropped |
| C3 | Written, with a finished Photo picture | ✅ dropped with it, never reused; the file, now unreferenced, is cleaned by Photo's sweep (`photoNamesInSave`). The owed reply (F) may get a **new** picture through Photo's normal reach-out rules. |
| C4 | Written, picture still drawing | ✅ dropped; the draw must not recreate the message or error when done (follow Text Regeneration's path, `qa2-textregen-photo`); if Photo needs a change → Photo Feature 1.9.2 |
| C5 | Written, with a new invitation (bug 3) | ✅ let it go with the reply: it was written before they met. Plans made in the scene go through the ledger and G; the owed reply (F3) can suggest something fresh after the scene. |
| C6 | Written, with a block | ✅ drop the block with the reply. Scenes and the opening can't block (scenes can only unblock), so she doesn't block him then; she keeps the context (his texts, the scene), and her next DM reply can still block him if she's still done with him. The owed reply gets no block option. |
| C7 | Failed, retry pending | ✅ cancel the retry and drop |

## D. Timing and the ledger

| # | Case | What happens |
|---|---|---|
| D1 | Dropped reply's texts | ✅ the reader's texts were sent this slot, so this slot's text ledger reads them as usual (unanswered in the thread); the scene's ledger covers what happens in person. No heldReplies entry. |
| D2 | Status line for a dropped reply | ✅ none (no reply to report) |
| D3 | Held night (After Hours), she's in the night's stay-over or the night scene | ✅ same as B: drop; the night's ending runs no status line for it |
| D4 | Reader texts her **after** the scene, same slot? | 🔍 not possible: after the scene the next landing is a new slot. Confirm. |

## E. Saves, mods and edges

| # | Case | What happens |
|---|---|---|
| E1 | Save made while a reply is held, then loaded | ✅ hold and reply restored as today; the drop rule applies when the next scene's cast is known |
| E2 | Save made after the drop | ✅ no held reply in the save; texts marked read; the owed reply (F) is saved |
| E3 | Replay of a scene | ✅ replays are read-only and have no Bunnyboard access: they never drop a held reply, create an owed reply or touch a thread |
| E4 | After Hours switched off while a reply is held | 🔍 today's behaviour (reply still delivered at its landing?); the drop rule follows whatever holds exist |
| E5 | No mod uses held replies | ✅ nothing is ever held; nothing changes |
| E6 | Several contacts held, some in the cast | ✅ only those in the cast are dropped; the rest stay held |

## F. The owed reply: she answers by text once they're apart

A **new list** in the opening, next to the love-life texts. It is not an ordinary reach-out.

| # | Case | What happens |
|---|---|---|
| F1 | A held reply was dropped (B) | ✅ she owes the reader a reply; saved with the thread |
| F2 | Which opening writes it | ✅ the first opening where she's **free** and **not with the reader** (after After Hours' stay-over, the morning's, not the night's); otherwise it waits for the next |
| F3 | What she writes | ✅ written fresh by that `slot_intro` call: an answer to the reader's unanswered texts (listed for her), knowing what happened since (the scene's memories are in context). Instruction: "these people are answering the reader's earlier texts, which they read but couldn't answer, after seeing him at …". It's an answer, not a reach-out, so core's "not asking to meet up" rule doesn't bind it: if it suggests meeting **later**, it's classified like a held reply (Codex's bug 3 classifier) and arrives with a Yes/No invite. Never "now". |
| F4 | Picture | ✅ Photo Feature may attach a new one through its normal reach-out rules |
| F5 | Limits | ✅ not one of the "one ordinary reach-out per opening"; doesn't stop the ordinary roll and isn't stopped by it; several contacts can owe replies at once |
| F6 | Cooldowns | ✅ it's an answer, not a reach-out: no `reachOut` flag, no quiet spell, no unanswered-reach-out penalty |
| F7 | The reader texts her first, before that opening | ✅ the owed reply is cancelled; she just replies to his new text as usual |
| F8 | Always, or a chance? | ✅ a chance by closeness, rolled **once** at the first opening where she's free and apart from the reader, using her affection **after** the scene's ledger: lover 100%, devoted 90%, trusted 75%, friendly 50%, neutral 25%, annoyed 10%, hostile 0% (ordinary reach-outs, for comparison: 30/22/15/8/0/0/0). A miss means she leaves it there: no owed reply, no later retry. |
| F9 | She's also due a love-life text in that opening | ✅ one text that does both: the owed reply also carries the love-life topic (argued, turned down), written together by the same opening |

## G. Her other texts at a landing: one text per person

| # | Case | What happens |
|---|---|---|
| G1 | **Bug 3's cause.** She has a plan with the reader at a landing where her held reply is due | ✅ today the plan branch skips her (`heldReplyDueAt`), so the plan's Yes/No never comes. Fix: the held reply **carries the plan**: its prompt is told she has a plan with him at the slot it arrives ("remind him of it"), and when it lands core attaches that plan's Yes/No, as the plan branch would. |
| G2 | She was in the scene, made a plan for the next slot (the reported bug 3 case) | ✅ the held reply was dropped (B), so nothing blocks the plan text: the plan branch sends it as normal, and it also answers his earlier texts (the owed reply folds into it, F) |
| G3 | Plan text and owed reply for the same person at one opening | ✅ one text: the plan text, which also answers his texts |
| G4 | Held reply due, ordinary invite or reach-out rolls | ✅ unchanged: the held reply is her text at that landing; she's skipped by those rolls (an invite for later can ride on the held reply, A5) |
| G5 | Priority at one landing | ✅ plan text (with Yes/No) → owed reply → held reply → love-life text → ordinary invite → ordinary reach-out. Whichever she sends is her one text, and it carries the plan's Yes/No if she has one. A plan text and an owed reply also carry a love-life text due then (one text, written by the same opening; F9); a held reply doesn't, so the love-life text waits (G7). |
| G6 | Codex's bug 3 classifier fix | ✅ keep it for A (plans made **by text** while she's busy); for B it isn't needed, the plan branch handles it |
| G7 | Her held reply is due at an opening where she'd also get a love-life text | ✅ the held reply is her text for that landing (it was written before the love-life news happened). The love-life text **waits** for her next free opening; it isn't lost and isn't folded into the held reply. |
| G8 | Busy and plans | ✅ After Hours' Busy (by hand, or automatic from a class, shift or plan) only stops meeting up **now** (`hangoutCheck`) and new asks at the start of a booked block (`readerBooked`). It never stops a **plan text** or a plan's Yes/No: the plan branch stays outside every Busy check (a plan is itself what makes the reader Busy automatically). Plans for **later** are never touched by Busy either. |
| G9 | Invites on a held or owed reply | ✅ always for a **later** slot, never "now", so Busy doesn't affect them and they don't go through `hangoutCheck`. **Fix for Codex:** its bug 3 fix gates the held reply's later invite with `hangoutCheck` on the sending slot; remove that gate. |
| G10 | A plan text and a love-life text due at the same opening | ✅ one text: the plan text also carries the love-life news, as the owed reply does (F9) |

## Decisions

All settled:
- **B:** one cast check at the scene's start; the cast is always present and can only leave.
- **C5:** a dropped invitation goes with the reply; the owed reply can invite fresh (F3).
- **C6:** a dropped block goes with the reply; a later DM reply can block.
- **E3:** replays are read-only.
- **F8:** the owed reply's odds go by closeness, rolled once after the scene.
- **F9, G10:** an owed reply or a plan text carries a love-life text due at the same opening; a held reply doesn't, so the love-life text waits (G7).
- **G5:** plan text → owed reply → held reply → love-life text → ordinary invite → ordinary reach-out.
- **G8, G9:** Busy never touches plans or later invites; remove the `hangoutCheck` gate on held-reply invites.
