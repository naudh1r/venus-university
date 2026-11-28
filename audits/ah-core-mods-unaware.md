# Mods unaware of held nights and held replies

Read-only investigation; no code changed. Read against:

- `hooks/ah-3-phone` (`d0d3e07a`);
- org `main` (`a39f3489`) for its built-in mods;
- the released bundles of After Hours 0.7.12, Photo Feature 1.9.0, Bunnyfeeds 1.1.8 and
  Emoji Extended 1.0.1, from `test-vxsource.json`, with sha256 checked.

## Short answer

The goal works, with three changes to the proposal:

1. **Held night.** Core calls `slotSettled` on a held late night, and on its own that is not
   enough. Two more things are needed:
   - `ctx.before` must carry the **evening's** date and time (the hold's `from`). During the
     hold the store's clock already reads the next morning (`to`). Handed the live state,
     every handler keyed on `before.date/time` would settle the morning's slot early. Breakthrough
     and Campus Talents would then skip the real morning settle, and Bunnyfeeds would file
     memories a slot too far ahead.
   - The kit's `clock()` (with `useClock` and `subscribeClock`) reads `from` while a late-night
     hold stands. That is what lets Bunnyfeeds drop `interludeNow`: its "now" and the stamp it
     puts on night comments become the evening the night follows, with no hold-awareness of
     its own.
2. **`interludeSettled`:** drop it before the PR opens, once a Bunnyfeeds release without it is
   out. It has never been in a released core. Until then it stays, so Bunnyfeeds 1.1.8 still
   loads, and 1.1.8 runs `settleFeed` twice on a night (harmless; see below).
3. **Held replies.** Not all three readers should default to shown messages; split them by use:
   - `useConversation`, used by components that draw a thread, gives the **shown** thread.
   - `conversation()` and `subscribeConversation()` stay **whole**.

   Every imperative mod read of a thread needs the held messages:
   - Photo Feature puts its picture on her held reply, recovers pending photos, and names
     photo files against what the save holds.
   - On plain core the chat clock (layer 1) also hides the newest slot's texts while a pre-0.8
     save loads. Photo's `gameEntered` sweep runs in that window.

   A shown-by-default `conversation()` would cost Photo pictures, even without After Hours.

With these:

- **Photo Feature and Bunnyfeeds** would declare only hooks org `core` already has, so they
  could install on plain core today.
- **After Hours** needs one guard in its `slotSettled`, and so a new release.
- **Emoji Extended** is unaffected.

## 1. `slotSettled` registrations on a held night

Assume core calls `slotSettled` once more when a late-night hold ends, where it now calls
`interludeSettled`: after the night's texting ledger is applied and its messages claimed, before
the morning's opening and save. The context would be:

```ts
{
  before,              // the store before the night's ledger, with date/time = hold.from (the evening)
  ledger,              // the night's texting ledger
  closingCast: [],     // no scene
  ownMeetupsLapsed: [],
  lateNight: { from, to }
}
```

| Mod | Handler | On a held night |
| --- | --- | --- |
| Breakthrough (org `main`) | `settleSpirit(before)` → `settleBreakthrough`, keyed `${before.date}:${before.time}` | **Correct, no double count.** The key is the evening's, already settled at the scene's end, so it does nothing. The night's text memories aren't credited, the same as today. With the live `before` (morning) it would settle the morning early and lose the real morning settle. |
| Campus Talents (org `main`) | Points keyed `${term}:${date}:${time}`; show-up heart banked by date; abilities and memories from the transcript and closing cast | **Correct with the evening `before`.** Points: the key is already settled, so nothing. Abilities and memories: empty transcript and cast, so nothing. The show-up heart is computed from a texting ledger it never saw before, so it needs a test; if it ever awards, it would be a new award, not a double one. Safest is to skip when `lateNight` is set. |
| Echo (org `main`) | `settleEchoMemories(exEcho, before.charInfo, live.charInfo, before.date)` | **Correct, and new.** It works on the difference between `before` and now, which on the night is only the night ledger's memories, so they get their echoes. No double count, because `before` is the pre-ledger snapshot. |
| Story Memory (org `main`) | `acceptStoryFacts(ledger?.exStoryFacts, { date, time, cast, transcript })` | **Probably correct.** It files the texting ledger's facts, if any, under the evening, with an empty cast. The transcript it reads is `sceneLog`, which on the night holds the interlude and status lines, so check those aren't filed as story. A `lateNight` skip is simplest until that is verified. |
| Venus Whisper (org `main`) | `recordWhisperConfession`, `recordWhisperObservations` | **No-op.** Both return early unless the live `date/time` equals `before`'s, and on the night the live clock is the morning. With the live `before` it would observe the morning slot twice. |
| Bunnyfeeds (org `main`, older) | `fileDueFeedMemories(now + 1)` and `armFeedThreads('next')` off its read context | **Correct only if `clock()` reads `from`.** Otherwise "now" is the morning, and it files memories and replies a slot early. |
| Bunnyfeeds 1.1.8 | `settleFeed` on both `slotSettled` and `interludeSettled` | **Runs twice on the night while both hooks exist.** Filing due memories is idempotent. The second `armFeedThreads` finds nothing owed, or queues one re-ask that then finds nothing. Harmless, but it is why `interludeSettled` should go once 1.1.9 is out. |
| Photo Feature (1.9.0 and org `main`) | `refreshPhotoPpm()` | **Correct.** Idempotent: it asks whether ComfyUI-ppm is present. |
| After Hours 0.7.12 | Lapsed own meet-ups to memories, `noteMeetup`, then rewrites its `status` (`stayOver`, `sleep`, `nightDone`) from `before` and `ledger` | **Needs the flag.** On the night it would recompute the evening's status from the night ledger, which has no `stayedOverWith`, and drop or rewrite `sleep` and `stayOver`. It needs `if (ctx.lateNight) return`, or night-specific handling. |
| Emoji Extended 1.0.1 | None | — |

So the context needs the late-night flag (After Hours needs it; Campus Talents and Story Memory
are safer with it), and `before` must be stamped with the evening. `ownMeetupsLapsed` is `[]`
on the night. Own meet-ups exist only with After Hours, and today an offer made during the
night lapses at the morning's end. Keep that.

## 2. Mod reads of `conversation`, `useConversation`, `subscribeConversation`

| Mod | Use | Needs |
| --- | --- | --- |
| Photo Feature 1.9.0 (and org `main`) | `useConversation(charId)` in `ContactGallery` `GalleryPanel`, then `shownMessages(…, chatClock())` | **Shown.** The gallery is the only reason Photo imports `chatClock` and `shownMessages`. |
| Photo Feature | `conversation(charId)` in `photoNamesInSave`, which names photo files and tells the sweep which files the save still uses | **Whole.** Shown-only would let a held reply's picture be swept as an orphan. |
| Photo Feature | `conversation(id)` in `photoGame()`, which feeds `attachReplyPhoto` (the picture goes on her last contact message, often the held reply), `messagePhotoOf`/`drawMessagePhoto`, and `settlePendingPhotos` on `gameEntered` and `switchedOn` | **Whole.** These are exactly the held-reply cases, plus `gameEntered` running while a loaded save's newest texts are still behind the chat clock. |
| Bunnyfeeds 1.1.8 (and org `main`) | `conversation(id)` for every roster id in its read context, used only by `hasTexted` (has the reader texted her) in the thread prompt | **Either.** The reader's own texts are always shown. Leave it whole. |
| Bunnyfeeds | `subscribeConversation(id, onChange)` | **Either.** Change notification only. |
| After Hours 0.7.12 | `conversation(charId)` in `acceptLine`, to avoid repeating the last accepted Yes and to seed its choice by message count | **Whole** (it is the held-aware mod). Shown would only change the seed while a reply is held. |
| Emoji Extended 1.0.1 | None | — |
| Other org `main` built-ins | Read `useGameStore` directly, not the kit readers | Unaffected by kit defaults. |

So components that draw a thread want shown messages, and imperative code wants the whole thread.
The split falls on the existing names, with no new option:

- `useConversation(charId)`: the thread as the phone shows it.
- `conversation(charId)` and `subscribeConversation(charId)`: the whole thread as saved, held
  replies included. That is what they are documented as now.

If an explicit escape is wanted anyway, add `useConversation(charId, { held: true })` for a
component that must see held replies. None of the four mods needs it.

## 3. Plain core, no After Hours

- **The extra `slotSettled`** happens only when a late-night hold ends, which needs a mod's
  `slotInterlude` to return `clock: 'late-night'`. Without After Hours that never happens.
- **The `clock()` change** applies only while a late-night hold stands. Never, without After Hours.
- **`useConversation` shown by default.** Without After Hours nothing is held:
  - `textWhileBusy` and `asleepNow` are After Hours'.
  - The chat clock hides messages only in two windows:
    - **Between the boundary and the next landing.** No messages stamped for the new slot
      exist then: the ending's owed texts carry the finished slot's stamp, and the opening's
      reach-outs, invitations, breakups and spring-break and Homecoming texts are delivered
      after `openChatSlot()` (`gameLoop.ts` `beginSlot`).
    - **While a save without `chatShownThrough` loads, before its landing.** No thread
      component is mounted then.

  So `useConversation` returns the same thread it does on org `core` today.
- **`conversation()` and `subscribeConversation()`** keep returning the whole thread.

Only the third point (`useConversation`) changes anything a mod can observe without After
Hours, and it changes nothing that can be drawn.

## 4. What the mods could drop

**Bunnyfeeds → 1.1.9**

- Drop `interludeNow` (its read context's `night`, `heldSlot`) and the `interludeSettled`
  registration, and keep `slotSettled: settleFeed`.
- Drop the `night` comment marker and the `heldSlot` branches in `visibleFeedComments`,
  `markAllFeedNotesRead` and the `fileReplies` stamp.
- Its manifest would then name only hooks org `core` has, so it installs on plain core. Today
  `checkCompat` on org `core` misses only those two.
- What changes for the player on a held night: replies to the reader's evening comments,
  filed for "next", show in the morning instead of during the night. Comments made during the
  night already wait for the morning.

**Photo Feature → 1.9.1**

- `GalleryPanel` uses `useConversation(charId)` as is, and drops `chatClock` and `shownMessages`.
- Everything else stays.
- It then installs on plain core; today `checkCompat` on org `core` misses only those two APIs.

**After Hours → 0.7.13**

- Add the `lateNight` guard to its `slotSettled`.
- Optional: once `clock()` reads `from` during a hold, it could use `clock()` where it now reads
  `interludeNow().from` only for the date. It still needs `interludeNow` for the hold itself.
- No other changes.

**Emoji Extended:** none.

## 5. Changes to the branches

### `hooks/ah-1-night`

- **`gameLoop.ts` `finishInterlude`:**
  - Take the `before` snapshot before `applyLedger`, as
    `{ ...useGameStore.getState(), date: now.from.date, time: now.from.time }`.
  - Where `interludeSettled({ ...now, ledger })` is called now, call
    `slotSettled({ before, ledger, closingCast: [], ownMeetupsLapsed: [], lateNight: { from: now.from, to: now.to } })`.
  - While it exists, call `interludeSettled` just before it.
- **`packages/modkit/src/renderer/hooks.ts`:** `SlotSettled` gains
  `lateNight?: { from: …; to: … }`, documented as a late-night hold ending with the evening's
  `before` and no scene.
- **`src/renderer/mods/gameReaders.ts`:**
  - `clock`/`useClock`/`subscribeClock` read the hold's `from` while
    `interlude?.now.clock === 'late-night'`. `subscribeClock` must also fire when the hold
    starts and ends.
  - `useConversation` returns `shownConversation(thread, chatClockOf(game))`; `conversation`
    and `subscribeConversation` stay whole. Their doc comments say which.

  This sits in layer 1 because the chat clock does.
- **Hook table:** no new hook. `interludeSettled` is removed once Bunnyfeeds 1.1.9 is out
  (otherwise it stays, and 1.1.8 keeps loading). A deprecation entry isn't needed, because it
  never shipped in a core release.
  - `renderer:chatClock`, `shared:messageShown` and `shared:shownMessages` stay: core's phone
    and After Hours use them.
  - `renderer:interludeNow` stays: After Hours needs it.
- **Docs:** `MODDING.md`'s held-landing section and the changelog say that `slotSettled` also
  runs when a held night ends, with `lateNight`; that `clock()` reads the evening while it
  holds; and which reader is shown and which is whole. The `interludeSettled` paragraph goes
  with the hook.
- **Tests** (the save-integrity and pure-function kind the suite keeps):
  - An `enterGame`/loop test: a held night's end calls `slotSettled` once, with `lateNight`, the
    evening's `before.date/time`, the night ledger and an empty closing cast; the boundary's
    own call is unchanged.
  - A reader test: `clock()` reads `from` during a late-night hold and `to` without one.
  - `useConversation` hides a message stamped after the chat clock, and `conversation()` keeps it.
  - The contract test's `interludeSettled` probe goes when the hook does.

### `hooks/ah-2-held-replies`

No change. Held replies need nothing beyond the layer-1 reader split. They arrive, as before,
through `conversation()` (whole) for mods that work on them, and `useConversation` (shown) for
display.

### `hooks/ah-3-phone`

No change.

### Releases that follow, in order

1. Core: the layer-1 change above, merged up.
2. Bunnyfeeds 1.1.9 and Photo Feature 1.9.1, which then install on plain org `core` as well.
3. After Hours 0.7.13 with the `lateNight` guard. It must be out before, or with, a core that
   calls `slotSettled` on held nights: 0.7.12 on that core would rewrite its night status.
4. Then remove `interludeSettled` from layer 1, before the hook PR opens.

## Open questions

1. **`clock()` reading `from` during a held night:** is that acceptable for every mod?
   - Photo stamps a few dates with `clock()` in `photoGame` and `useClock`. During a night those
     would read the evening, which matches the "Night" landing on that date.
   - The alternative is to leave `clock()` alone and have Bunnyfeeds read `ctx.before` in
     `slotSettled`. But its comment filing during the night would still stamp the morning, so
     it would keep needing hold-awareness.
2. **The held-night `slotSettled` context:** should it also carry the night's lines as a
   transcript, for Story Memory, or should Story Memory just skip when `lateNight` is set?
3. **`useConversation` with an explicit `{ held: true }`:** add it now for symmetry, or wait
   until a mod needs it? I recommend waiting.
