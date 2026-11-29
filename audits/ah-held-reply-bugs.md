# Held replies and After Hours Busy

## Bug 1. Reply written before a scene in the sending slot

The original implementation in `23a162c5` already matched the reader's and contact's schedules against `nextSlot(game.date, game.time)`. The held-reply stack retained that rule. It covered a text sent before a shared class, missed a text at that class's own landing and had no rule for a shift or another shared scene. The held-night and reader-commitment changes did not introduce the gap.

A normal landing's text is stamped with that landing's `date` and `time`. A late-night hold has a separate prompt clock and file stamp, and its `late` stamp reads back through the phone's slot helper. A busy reply now records the slot of the active commitment when it is queued. On the covered crossing, after attendance and scene history are recorded, an active shared class supplies attendance and the ending cast determines whether the contact shared the scene. Replies with a shared scene get the scene's summary. The existing next-class wait is kept when the sending-slot scene does not include the contact. The reply's normal landing remains its delivery point.

When the contact is absent, the usual commitment context is used without a shared-scene summary. The call still waits until the boundary so the game can tell whether a scene was shared. Only a mod-enabled held reply takes this route. The in-flight and awaiting-reply checks prevent a second write during the boundary. The focused integration tests cover a same-slot class, a workplace scene, an absent contact, repeat settlement and a non-opting-in mod.

## Bug 2. Busy chip showed the commitment

The chip used `busyWhy` to append the commitment to Busy. The chip now renders **Busy** for either source of that status. The commitment still controls the automatic state and the rest-of-block Available override. It is also still used by `readerBooked`, `hangoutCheck` and the hidden DM prompt. `commitmentWords` is still used by that prompt, so it stays. The document and version were updated to 0.7.15, and the old wording-only test was removed.

## Bug 3. Held replies skipped invitations

The held branch has returned before the classifier since the original implementation. The slot-ending ledger already reads held replies and can file the plans it recognizes. The missing part was the invitation and Yes/No footer.

The held reply now asks `hangoutCheck` using its sending slot, then classifies for a concrete slot later than sending and no earlier than delivery. Immediate requests are excluded. The result is saved with the hidden reply and exposed as an invitation with the actual reply at the chat landing. A failed check still lets the reply arrive. Accepting a plan in the current open slot follows the ordinary meet-up path. A future plan accepted through the footer is put on the calendar if that contact and slot do not already have an event.

The ledger owns calendar plans already agreed in the exchange. Classification itself creates no calendar event. Yes reuses a ledger plan already on the calendar, while a newly accepted offer is represented in the calendar seen by the next ledger's existing-plan check. The phone's current-commitment warning applies only when the decision could start a meet-up now.

The rule tests cover a future offer hidden before delivery, an invitation already standing, immediate and missed slots, and an ordinary reply without a hold. The boundary integration tests exercise the classifier and invitation through the real text-store flow.

## Branches
- `hooks/ah-2-held-replies` — `133b26ba`
- `hooks/ah-3-phone` — `75d386e8`
- `naudh1r-core` — `2f2d3491`
- `mod/after-hours-kit` — `3433a205`
- `mod/bunnyfeeds-kit` — `8afce197`
- `mod/photo-feature-kit` — `e7ab09d1`
- `test/org-main-after-hours` — `65bd1f41`

The core implementation is `133b26ba`. The phone follow-up is `75d386e8`.
The After Hours 0.7.15 commit is `76ecfd3b`. The playtest branch merges the phone hooks directly,
following its existing setup for installed mods. This preserves its separate core and mod packages.

## Checks

Typecheck, kit API report checks and the desktop build passed on every branch.
The full suites used two workers. The playtest branch used a 20-second test timeout.
The table records the full runs before any isolated retry.

| Branch | Files passed / failed / skipped | Tests passed / failed / skipped |
| --- | ---: | ---: |
| `hooks/ah-2-held-replies` | 224 / 1 / 3 | 2893 / 1 / 4 |
| `hooks/ah-3-phone` | 223 / 2 / 3 | 2917 / 2 / 4 |
| `naudh1r-core` | 227 / 1 / 3 | 2943 / 1 / 4 |
| `mod/after-hours-kit` | 228 / 1 / 3 | 2974 / 1 / 4 |
| `mod/bunnyfeeds-kit` | 231 / 1 / 3 | 2979 / 1 / 4 |
| `mod/photo-feature-kit` | 248 / 1 / 3 | 3614 / 1 / 4 |
| `test/org-main-after-hours` | 418 / 13 / 3 | 5622 / 42 / 4 |

Every full run hit the known Linux `getComfyOutputFilePath` assertion. On the phone
branch, one unrelated relationship test timed out in the full run. All 43 tests in that
file passed on its own at the default timeout. The playtest run also had 41 failures
from tests that require Photo Feature in the bundle. The branch deliberately tests
Photo Feature as a separately installed mod.

The focused held-reply and texting run passed 76 tests. A separate two-case calendar
smoke test reproduced both accepting an offer already filed by the ledger and
accepting an unfiled future offer. Both cases ended with one calendar event.

## Verification limits

The separate `app.log` was unavailable in the workspace. The diagnosis used the
sequence in the brief, the source history and the automated checks. The live model
was not called in the regression tests. The delivery behavior was exercised with a
stubbed model reply and classifier response. Release packages and the catalogue are
left to the separate release session.
