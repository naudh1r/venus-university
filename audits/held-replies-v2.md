# Held replies v2

## Branches and restore points

| Branch | Restore point | Updated tip |
| --- | --- | --- |
| `hooks/ah-2-held-replies` | `133b26ba` | `0d9bd306` |
| `hooks/ah-3-phone` | `75d386e8` | `ee46e950` |
| `test/org-main-after-hours` | `65bd1f41` | `6d643fe6` |

The core work is five signed commits. The phone and playtest branches each take one signed merge. The mod kit branches and After Hours 0.7.15 are unchanged.

## Changes and flow map

1. `7df54e59` restores writing held replies as soon as the reader texts. Busy, away and asleep holds still keep their delivery slot. Their send-slot ledger still reads a completed reply once. The old wait through a shared scene and the shared-scene summary were removed. Old save fields remain readable so a saved pending turn can recover using the immediate write path.
2. `a559f832` drops the hold once the scene cast is known, before that scene's request and texting-ledger prefetch. This applies to every hold kind, including after reload. A cast contact's hidden reply, attachment references, later invitation, deferred block and retry go away. An in-flight completion is ignored. The reader's sent texts stay in their original texting ledger, are marked read, and are quoted in the scene with the note that the contact saw them. A cast member leaving early does not undo the drop. Other threads keep their holds. The phone merge makes the stored read flag show as read immediately.
3. `19e91503` adds owed replies to the opening. The first later opening at which the contact is free rolls once using the post-scene relationship, including a guaranteed roll for a lover and zero at hostile. The opening records both hits and misses. A new player text removes the debt. An owed reply uses the opening's normal reach-out fields and delivery hook for optional photos, without the reach-out flag or cooldown. Its classifier can only produce a later invitation. The opening cannot block. A stay-over's first opening is the morning.
4. `bf39116b` combines opening texts. A plan reminder carries an owed answer and due love-life news. An owed answer can carry the news when there is no plan. A held answer at its due opening keeps its own text and carries the plan's Yes/No, following G1's specific case over the general G5 priority. Any love-life news waits for the first free opening. If the held reply has a separate later proposal as well, it waits behind the plan footer and can surface on a subsequent opening while still viable. The thread has one footer. A plan the game knows when it writes the reply is in the reply prompt. A plan banked later can still supply the footer at delivery.
5. `0d9bd306` keeps the immediate hangout veto for ordinary replies and takes it out of the later-only classifier path for held replies. Owed replies also use the later-only path. Booked slots still suppress new ordinary invitations while plan reminders and their Yes/No work.

A5 and G6 follow the map's split. The slot-ending texting ledger owns already-agreed plans. The later classifier supplies the invitation and its Yes/No. Accepting reuses the event already filed by the ledger.

**D4.** The composer closes for the active scene and its ending. The next ordinary landing advances the slot. A late-night hold opens its own texting segment, with night stamps.

**E4.** Existing holds depend on their saved deadline and the opened chat clock for release. Turning off the mod leaves a hold intact. If the contact enters a scene before release, the cast rule still drops that existing hold. Replay only stages the recorded cast.

## Verification

Focused tests cover the stored drop, dropped photo references and pending block, cancellation of a live reply for the cast alone, read ticks, owed reply eligibility and the seeded roll, debt cancellation, later-only invites, combined deliveries, and the immediate-veto bypass for a held later invite.

Photo's existing completion guard checks the original message and attachment before applying a draw or writing a thread error. The save sweep can collect the unreferenced picture. The committed drop test covers the dangling reference. Two throwaway integration cases on the playtest branch registered Photo Feature as installed and held its renderer on a stub. A successful completion and a failed completion after the scene drop each left only the reader’s text, with no visible error or referenced photo file. A live image generation service was not used.

| Branch | Typecheck | Kit API check | Full suite | Build |
| --- | --- | --- | --- | --- |
| Held-reply hooks | Pass | Pass | 2,892 passed, 3 failed, 4 skipped (228 files) | Pass |
| Phone hooks | Pass | Pass | 2,918 passed, 3 failed, 4 skipped (228 files) | Pass |
| Playtest | Pass | Pass | 5,624 passed, 42 failed, 4 skipped (434 files) | Pass |

Both hook suites hit the known Linux ComfyUI output-path assertion and timed out in the relationship simulation and prompt-state snapshot under concurrent load. Each pair was rerun in isolation on its own branch with a 20-second test timeout. All 50 tests in the two files passed on each branch.

The playtest’s 104 focused tests passed. Its checkout used all 451 tracked runtime assets, including the packaged characters. It omitted 1,812 unpacked source-art files to fit the cloud workspace. The test run used a 20-second per-test timeout.


The playtest’s 42 failure names match its restore-point run: one Linux ComfyUI path assertion and 41 cases that expect Photo Feature to be built in.
