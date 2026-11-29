# After Hours hooks onto org `core`: extraction report

Phase 2 of `audits/ah-core-extract-plan.md`, built with the answers to its questions:

- `3261b071` goes in held replies.
- `868c272b` belongs in `hooks/ah-1-night` (a later correction; see below). `5041b95e` is a separate PR.
- Every new hook's `since` is `0.8.0`.
- The docs use `ah-core`'s shorter sections.
- The fork-only kit wrappers stay out.

## Branches

All three are on the fork, and GitHub shows every commit as Verified. Each branch has one main
commit. Later changes were added to the lowest layer they belong to and merged up the stack,
never rebased: `868c272b`, the held-night and reader change, and the held-reply tests.

| Branch | Base | Commit | Size |
| --- | --- | --- | --- |
| `hooks/ah-1-night` | org `core` `49d62e27` | `70cc57c7` core: let mods hold late-night landings and stage openings (70 files, +2140 −322); `c132743b` core: the landing's corner tools drop a hover colour left from the other theme (1 file, +3); `0e6b5e40` core: a held night settles as the evening it follows, and mods read threads as shown (12 files, +121 −33) | tip `0e6b5e40` |
| `hooks/ah-2-held-replies` | `hooks/ah-1-night` | `91c6874d` core: hold replies to busy and idle contacts (31 files, +801 −71); merges `52b9564a`, `ac2f208c` of `hooks/ah-1-night`; `508c83da` core: test that a held reply is judged where it was sent and shown only when due | tip `508c83da` |
| `hooks/ah-3-phone` | `hooks/ah-2-held-replies` | `7593c60f` core: add opt-in phone receipts and meet-up controls (28 files, +764 −71); merges `d0d3e07a`, `73138881`, `2987adf6` of `hooks/ah-2-held-replies`; `31e1ff8a` core: let mods read the reader's commitments and book him for a slot | tip `31e1ff8a` |

### How each layer was built

- **Code:** taken from `naudh1r-core`, which is already on a core base.
  - Each lower layer is `naudh1r-core`'s file with `ah-core`'s layer-2/3 changes taken back out:
    `git merge-file nc ah-core/3 ah-core/N`.
  - Where that conflicted (main's built-in mod code sits next to the hunks), I resolved by
    hand against org `core`'s version. That covered `textingLoop.ts`, `textingPrompt.ts`,
    `types.ts`, `BunnyboardModal.tsx` and `host/renderer.ts`.
- **Docs:** `MODDING.md` and the kit changelog are `ah-core`'s layer text applied onto core.
- **Two test files** (`test/kit/contract.test.ts`, `test/enterGame.test.ts`): `ah-core`'s
  changes applied onto core's file, so none of the fork's test tweaks come along.
- **API reports:** regenerated on each layer (`npm run report`).
- **Hook table:** every new entry says `since: '0.8.0'`.

### Checked against `ah-core`, file by file

Each layer touches exactly the files its `ah-core` layer touches, apart from `ah-core`'s two
main-only tests. For every file I compared the sorted lines added and removed against
org `core` with `ah-core`'s against org `main`:

- `MODDING.md`, the changelog and the API reports match `ah-core` exactly, apart from `since`.
- The few code differences are all one of these:
  - main's built-in mod code that core doesn't have: Incoming Texts' "Describe the text …"
    placeholder and `sendIncomingMessage`, `outgoingPhoto`, Text Regeneration, the
    `storyMemory` and `breakthrough` prompt fields;
  - `naudh1r-core`'s core-shaped form of the same hunks (the `textingState` helper and the
    `pending` thread line);
  - the dead-check cleanup below.

Leftovers caught along the way:

- A layer-3 export, `noteInThread`, survived the derivation in layers 1 and 2. I removed it, and
  the typecheck and the comparison above now confirm none remain.
- `naudh1r-core`'s port of main's `textingState` carried five null checks on `sent`, which is
  never null on core: `if (!sent && invited) return`, `sent && invited`, `sent ? … :` in
  `classifyHangout`, `if (sent) append…` and `held && sent`. I put core's plain form back, so
  the ordinary texting path reads as org `core`'s does.

## Left out, and why

| What | Why |
| --- | --- |
| Catalogue prototype (`catalog.ts`, `removal.ts`, `pendingRemoval`, `ModsBrowse.tsx`, `ModsRestartOffer.tsx`, `modCatalogUrl`, Mods.css, `02568238`, `19d147f2`) | Replaced by the open install PRs #363–#366. |
| `5041b95e`: an installed mod off at start keeps its stylesheet | **Separate PR to open**, from `fix/mod-stylesheet-media` (`f7312454`, on org `core`). |
| Kit wrappers: `memoryPresentation.ts`/`memory.ts`, `promptReaders.ts`, `thinking` optional in `completeStructured`/`completeModStructured`, and their tests | Fork-only adaptations from the 0.9.2 merges. Their effect on the four mods is under "Kit wrappers" below. |
| `llm-stopped-editable` (`5c64191f`) | Dropped. |
| Fork kit 0.8.0 bump, the fork's test tweaks for mod branches, main's `DESIGN_GUIDE.md` End-scene line | Fork-only, and not needed on core. |
| Reader pronouns, ComfyUI node packs, DM typing | Already in org `core` (#344, #343, #328). |

## Mods unaware of held nights and held replies

Built from `audits/ah-core-mods-unaware.md` with the original session's answers:

- `clock()` reads the evening during a held night: accepted.
- Story Memory: its night lines must end up exactly once.
- No `{ held: true }` option.

All core changes are in `hooks/ah-1-night` (`0e6b5e40`), merged up:

- `hooks/ah-2-held-replies`: `ac2f208c`.
- `hooks/ah-3-phone`: `73138881`. Its merge also passes `ownMeetupsLapsed: []` on the night,
  since that field arrives in layer 3.

The proofs are in `hooks/ah-2-held-replies` (`508c83da`), merged into `hooks/ah-3-phone` (`2987adf6`).

### What changed in core

- **The held night's end (`finishInterlude`):**
  - Takes `before` as the game before the night's texting ledger, with `date/time` set to the
    hold's `from`.
  - Where `interludeSettled` ran, it calls
    `slotSettled({ before, ledger, closingCast: [], ownMeetupsLapsed: [], lateNight: { from, to } })`.
  - The order is unchanged:
    1. the texting ledger;
    2. its status lines, played and awaited;
    3. the ledger applied and the night's texts claimed;
    4. `slotSettled`;
    5. the morning's opening and save.
- **The hook:** `SlotSettled.lateNight` is added, and `interludeSettled` is removed from the
  hook table, `hooks.ts`, the host exports, the contract test, `MODDING.md` and the API reports.
- **`clock()`/`useClock`/`subscribeClock`** read the hold's `from` while a late-night hold
  stands, and notify when it starts and ends.
- **`useConversation`** returns `shownConversation(thread, chatClockOf(game))`.
  `conversation` and `subscribeConversation` still give every message.
- **Docs:** `MODDING.md` (the reader table's note, the `slotSettled` bullet, the
  held-landings section) and the changelog say all of this.

### Tests

| Test | Branch | What it proves |
| --- | --- | --- |
| `enterGame.test.ts` › a held late night › settles once more as the evening it follows | ah-1 | `slotSettled` runs once at the night's end, not before the pick, with `lateNight: { from: 14/1, to: 15/0 }`, `before` on 14/1, the night ledger and an empty closing cast. It fails without the new call. |
| `enterGame.test.ts` › plays a night text's status line at the night's ending, with her reply still held, before settling | ah-2 | A text on the held night, with an asleep reply written and held. After the pick, the text's status line plays on the night's ending while `slotSettled` has not yet run; `slotSettled` then runs once with that ledger and `lateNight`. When it runs, the phone's thread still leaves her reply out. |
| `heldReplyLanding.test.ts` › busy contact, daytime slot | ah-2 | Her reply, with a Photo Feature slice on it, is stamped for the next slot. The phone's thread and preview (`shownConversation`) and `useConversation` leave it out; `conversation()` keeps it with its picture; unread stays 0. This slot's ending ledger reads the text and the written reply (`heldReplies`). At the next landing (`openChatSlot`) the reply and its picture show together, the hold is released, unread is 1, and that slot's ending does not judge them again. |
| `heldReplyLanding.test.ts` › held night | ah-2 | The same for an asleep reply on a held night. `clock()` reads the evening. The night's ledger input is the evening's (`date 5/1, lateNight`), with the text and the written reply. The morning's landing shows reply and picture together; its ending does not judge them again. |
| `gameReaders.test.ts` › thread as the phone shows it | ah-1 | `useConversation` leaves out a message stamped after the chat clock; `conversation` keeps it; the hook's snapshot is stable. |
| `gameReaders.test.ts` › held late night clock | ah-1 | `clock()` reads `from` during a late-night hold, `to` without one, and notifies twice. |

All of them pass on `hooks/ah-3-phone` (`2987adf6`).

The daytime status line is proved at the ledger's input, the step that writes status lines for
the threads it is handed. Running a whole daytime scene ending in a test needs the scene
machinery, so I proved the night's ending end to end instead. It is the same ledger path.

### Story Memory (org `main`, not on these branches)

On a held night, `acceptStoryFacts` replaces every unedited fact in the `date:time` batch it is
given. Story Memory asks for facts only on the scene ledger, so the night's texting ledger
carries none. A night call on the evening's `date:time` would therefore delete the evening
scene's facts, and nothing would put them back.

The mechanism: Story Memory skips its `slotSettled` when `lateNight` is set. The night has no
scene ledger and so no facts of its own. The evening's facts were filed once at the evening's
ending and stay; the morning's are filed in their own batch.

The change belongs to Story Memory, built into org `main`, so it can't go on the core branches.
It must land when core with these hooks merges into `main`:

```diff
-  slotSettled: ({ before, ledger, closingCast }) => {
-    if (!before.playthroughId || before.createdScene || before.replaying) return
+  // A held night's end files nothing: its ledger asks no story facts, and its batch is the evening's.
+  slotSettled: ({ before, ledger, closingCast, lateNight }) => {
+    if (lateNight || !before.playthroughId || before.createdScene || before.replaying) return
```

I proved it on a scratch worktree of org `main` (`a39f3489`), not pushed, with
`test/storyMemoryLateNight.test.ts`:

1. An evening scene files its fact.
2. The night's `slotSettled` runs with `lateNight`, an empty ledger, `before` on the evening and
   the store on the morning.
3. A morning scene files its own fact.

The test expects the evening fact once, then both facts. Unpatched it fails at step 2 (the
evening fact is wiped, `[]`); patched it passes. The test file and patch are ready to go with
the `main` integration.

### Mod releases that follow (not built)

**Bunnyfeeds 1.1.9**

- `bunnyfeedsReadContext.ts`:
  - Drop `interludeNow`, `night` and `heldSlot`; `date/time` come from `clock()` alone.
  - Drop `subscribeScene(onChange, interludeNow)`. `subscribeClock` already covers the hold
    starting and ending.
- `bunnyfeedsNotes.ts`:
  - `visibleFeedComments(comments, now)` loses its `heldSlot` branch, and `feedNotes` with it.
  - `markAllFeedNotesRead` loses the `heldSlot` loop.
  - Comment views and `settleFeedReadMark` pass no `heldSlot`.
- `bunnyfeedsThreads.ts` `fileReplies`: drop the `night: true` comment marker. Old saved
  comments carrying it are left as they are and read as ordinary ones.
- `modEntries/bunnyfeeds.ts`: drop `interludeSettled: settleFeed`; keep `slotSettled: settleFeed`.
- Manifest: drop `interludeSettled` and `renderer:interludeNow`. It then names only hooks org
  `core` has, so it installs on plain core.
- For the player: on a held night, replies to the reader's evening comments show in the
  morning instead of during the night.

**Photo Feature 1.9.1**

- `ContactGallery.tsx` `GalleryPanel`: `const messages = conversation?.messages ?? []`, from
  `useConversation(charId)` alone. Drop the `chatClock()` and `shownMessages` filter and their
  imports. The gallery then shows a held reply's picture only when the phone shows the reply,
  as `heldReplyLanding.test.ts` proves for `useConversation`.
- Nothing else: `photoNamesInSave` and `photoGame()` (attach, draw, recover) keep using
  `conversation()`, which stays whole.
- Manifest: drop `renderer:chatClock` and `shared:shownMessages`. It installs on plain core.

**After Hours 0.7.13**

- `slotSettled`: return at once when `lateNight` is set, before the lapsed meet-ups,
  `noteMeetup` and its `status` rewrite.
- Nothing else; it still uses `interludeNow`.
- 0.7.12 loads on the new core, because it never declared `interludeSettled`. But on a held
  night its `slotSettled` would recompute the evening's status from the night ledger and drop
  `sleep`/`stayOver`, so 0.7.13 must ship with this core.

**Emoji Extended:** no change.

## The reader's commitments (`hooks/ah-3-phone` `31e1ff8a`)

After Hours' "Busy status" will also make the reader Busy by itself while they have a class, a
shift or a plan. What core already does, found on `hooks/ah-3-phone`:

- **A reach-out never invites.** Core's instruction for it ends "They are not asking to meet up
  or making plans", and its texts are never classified for a meet-up. Only DM replies are,
  behind `hangoutCheck`.
- **The slot opening's invitations** ("ASKING TO HANG OUT") ask for the slot being opened.
  Unprompted asks and occasion asks are skipped when the reader has a class or a shift
  (`readerBookedAt`). Plan reminders always come.
- **A meet-up in DMs** is for the current slot. `hangoutCheck` already says who started the
  thread (`startedBy`).

What core gains (each a no-op without a mod using it):

- **`readerCommitment(date, time)`** (`renderer`): `{ kind: 'class', name } | { kind: 'shift',
  employer } | { kind: 'plan', with } | null`, class first, then shift, then plan. It is built
  on core's own `playerClassNow`, `shiftNow` (so a sick day has no shift) and the calendar's
  events. It returns null without a game.
- **`hangoutCheck`** context gains `date` and `time`, the slot the meet-up is for.
- **`readerBooked({ date, time })`**, a new `any` hook, read inside `readerBookedAt`. True books
  the reader as a class or a shift does: no unprompted ask and no occasion ask on that slot's
  opening. Plan attendees still send their reminder, and `pickSlotReachOut` is untouched.
- **Docs:** `MODDING.md` (the hook table, the phone section), the changelog, the API reports,
  `since: '0.8.0'`.
- **Tests:**
  - `gameReaders.test.ts`: free, plan, shift and class in that precedence; null without a game.
  - `texting.test.ts`:
    - with no mod, the unprompted ask and the occasion ask come as before;
    - with `readerBooked` true, both stop;
    - the reach-out roll still picks her;
    - a plan's attendee still texts;
    - the hook receives `{ date, time }`.
  - The contract probe for `readerBooked`.
- **Checks on `31e1ff8a`:**
  - `npm ci` (434), typecheck, `report:check`, `build` and `build:web` pass.
  - `npm test`: 61 failed (the same tests), 2,849 passed, 4 skipped.
  - Compatibility is unchanged: three load, and Bunnyfeeds 1.1.8 still needs `interludeSettled`.

## After Hours 0.7.14 (not built)

Everything sits behind the existing **Busy status** option; with it off, nothing changes.

- **Busy by commitment.**
  - At the start of a block where `readerCommitment(date, time)` is set, the reader's status
    switches to Busy by itself and shows why:
    - "Busy · In class";
    - "Busy · At work";
    - "Busy · Plans with <names>", names from `with`, read with the kit's character readers.
  - If the reader sets Available during that block, they stay Available for the rest of it. The
    next block with a commitment switches to Busy again.
  - Manual Busy works as today.
  - In code: keep, per block, whether the reader overrode it (the global slot they set Available
    in).
    - `busyByCommitment(slot)` = option on, and `readerCommitment(slot) !== null`, and not
      overridden in that slot.
    - `isBusy(slot)` = manual Busy, or `busyByCommitment(slot)`.
- **`readerBooked({ date, time })`**: true only when `busyByCommitment` holds. Manual Busy alone
  returns false, so invitations still come as today.
- **dm lines**: `busyPrompt` while `isBusy`, manual or by commitment.
  - The slot is the DM state's `date`/`time`, or `heldUntil` for a reply held for a later landing.
  - The "why" can name the class, the work or the plan.
- **`hangoutCheck({ startedBy, date, time })`**:
  - `startedBy === 'her'`: false only when `busyByCommitment(date, time)`. Her own reach-out
    thread keeps today's behaviour under manual Busy.
  - `startedBy === 'reader'`: false when `isBusy(date, time)`, either way.
- **Reach-outs**: nothing is added to them. They don't invite in core.
- **The Busy status hint**: "Busy: nothing you text turns into meeting up right now. You're busy
  on your own in class, at work or with plans."
- **Manifest**: adds `readerBooked` and `renderer:readerCommitment`, so 0.7.14 needs a core with
  `31e1ff8a`.
- **Changelog**: one 0.7.14 entry in After Hours' voice, saying Busy turns on by itself in class,
  at work or with plans, and that choosing Available keeps you Available for that block.
- **Tests (afterHours.test.ts):**
  - the commitment switch;
  - the override lasting the block;
  - `readerBooked` false under manual Busy alone;
  - `hangoutCheck` for both `startedBy` values.

## The corner-tools fix (`868c272b`) moved into layer 1

The plan called `868c272b` a base-game fix because I took the landing's theme to follow the wall
clock. It doesn't. `GameView` passes the landing `theme={half}`, where
`half = slotHalf(time)` (or night for the epilogue), and in the base game the landing unmounts
between slots. Only the late-night hold that layer 1 adds keeps one landing mounted while
night turns to morning, which is what leaves the night's hover colour on the tools. So the fix
is After Hours-only and belongs in layer 1.

- Cherry-picked as `c132743b` onto `hooks/ah-1-night`, with its title and comment kept.
- Merged into `hooks/ah-2-held-replies` (`52b9564a`), then that into `hooks/ah-3-phone`
  (`d0d3e07a`).
- Re-run on all three new tips: typecheck passes, and `npm test` gives the same counts as in
  the table then (61 failed, the same tests; 2,806 / 2,819 / 2,841 passed). The table below has
  the current tips.

## Checks

Each branch tip was run on this machine (Linux, Node 22). `npm ci` installs 434 packages on
every tip, and no `package.json` or lockfile changes anywhere in the stack.

| Branch | `npm ci` | typecheck | `report:check` | `npm test` | `build` | `build:web` |
| --- | --- | --- | --- | --- | --- | --- |
| org `core` (baseline) | 434 | — | — | 61 failed, 2,769 passed, 4 skipped (2,834) | pass | pass |
| `hooks/ah-1-night` `0e6b5e40` | 434 | pass | up to date | 61 failed, 2,808 passed, 4 skipped (2,873) | pass | pass |
| `hooks/ah-2-held-replies` `508c83da` | 434 | pass | up to date | 61 failed, 2,824 passed, 4 skipped (2,889) | pass | pass |
| `hooks/ah-3-phone` `31e1ff8a` | 434 | pass | up to date | 61 failed, 2,849 passed, 4 skipped (2,914) | pass | pass |

The 61 failures are the same tests on every tip and on org `core` itself, so none needed
re-running alone:

- 60 are the zip-writing tests ("Could not write …zip.tmp"): `backup` 19,
  `characterTransfer` 18, `backupPart` 16, `backupImportPreflight` 4,
  `characterTransferPart` 3.
- 1 is `mainServices` › `getComfyOutputFilePath`, the known Linux ComfyUI output-path test.

## Compatibility of the four mods

I ran the game's own check: `checkCompat` over each manifest's `hooks` with
`hookNameKind(...).kind !== 'export'` filtered out, as `src/main/mods/loader.ts` does. It used
each branch's own kit source and the newest release of each mod in `test-vxsource.json`
(`29818b72`). I downloaded the zips and checked them against the listed sha256.

| Mod | org `core` | `ah-1-night` | `ah-2-held-replies` | `ah-3-phone` |
| --- | --- | --- | --- | --- |
| after-hours 0.7.12 | needs-update | needs-update | needs-update | **loads** |
| photo-feature 1.9.0 | needs-update (`renderer:chatClock`, `shared:shownMessages`) | loads | loads | **loads** |
| bunnyfeeds 1.1.8 | needs-update (`interludeSettled`, `renderer:interludeNow`) | needs-update (`interludeSettled`) | needs-update (`interludeSettled`) | **needs-update** (`interludeSettled`) |
| emoji-extended 1.0.1 | loads | loads | loads | **loads** |

On `hooks/ah-3-phone` (`2987adf6`) three of the four load. Bunnyfeeds 1.1.8 needs an update
because `interludeSettled` is removed, which is expected: Bunnyfeeds 1.1.9 drops it. After
Hours 0.7.12 still loads, since it never declared `interludeSettled`, but it needs 0.7.13 to
behave on a held night (see below). None reports a deprecated hook. Photo Feature needs only
layer 1. Once 1.9.1 and 1.1.9 are out, both declare only hooks org `core` already has.

## A game with no After Hours

1. **Org `core`'s own tests on the stack.** I ran org `core`'s copies of the 15 test files the
   stack modifies against `hooks/ah-3-phone`'s code. 549 of 570 pass. The 21 failures are all
   expected:
   - 17 in `test/kit/contract.test.ts`, which has no entry for the new hooks;
   - 1 in `test/gameStore.test.ts`, whose field list predates the new save fields;
   - 1 in `test/bunnybotSays.test.ts`: its fixture messages have no `date`/`time`, which the
     new shown-messages filter needs. Real messages always carry both, and with no hold
     standing every message is shown, so BunnyBot behaves as before;
   - 2 in `test/slotIntroReply.test.ts`: narration lines moved from `sanitizeSlotIntro` to
     `parseOpeningLine`.

   With the game's schema the opening's narration plays the same. The schema allows only
   `{ text }` objects with `additionalProperties: false`, so no speaker can come back, and
   without `openingLook` every line is narration. The one difference: a bare string in `lines`,
   which the schema forbids, is now read as a line where core dropped it.
2. **The default paths.** With no hook answering:
   - the slot opens directly, and a late-night save opens on its morning (`canHoldSlot` is
     false with no mod);
   - Relax keeps its label, line and single row;
   - the opening request and its playback are narration only;
   - texting has no hold, no receipts, no lights, the ordinary header and footer, and "Sure".

   The contract test checks each new hook is asked only while its mod is on, plus the defaults
   of `hangoutCheck` and `relaxRows`. The other defaults I read in the code.
3. **The desktop app.** The built Electron app of org `core` and of `hooks/ah-3-phone`, run
   under Xvfb with a fresh data folder and no mods, both start and show the same AI Provider
   Setup screen. Neither logs an error beyond the container's dbus noise.

   The web build shows a black screen with an uncaught error on both, so that is down to this
   headless setup, not the stack.

I did not play a slot through to its ending. That needs a configured LLM provider, and it
would spend credit on the connected OpenRouter account, so I left it for you to ask for.

## Kit wrappers: calls in the four mods

| Mod | Calls |
| --- | --- |
| After Hours 0.7.12 | None |
| Photo Feature 1.9.0 (`renderer.js`, `main.js`) | None |
| Emoji Extended 1.0.1 | None |
| Bunnyfeeds 1.1.8 (`renderer.js`) | Six, below |

Without the fork's wrappers, a Bunnyfeeds player on core gets the following. These match what
the same release does on org `main` today, which doesn't have the wrappers either.

| Bunnyfeeds call | Where | On core without the wrapper |
| --- | --- | --- |
| `relationshipLines(char, flags, nameKnown, affection, info, stats, medium, mood)` | `bunnyfeedsPrompt.ts` `characterBlock`, the comment-thread prompt's lorebook | Core's legacy positional path sets `romanceable: true`, `loyal: false`, `readerPronouns: 'he'`. A contact whose gender the playthrough's romance settings turned off, or one happily with someone else, is described to the model as open to the reader, so she may flirt in feed comments. Her disposition line uses he/him for the reader whatever the reader's pronouns. |
| `profileLines(char, flags)` | Same block | Her "Love life" line uses her own `attractedTo` (`attractionOf`), not the playthrough's rules for the reader. It differs only when those rules or the reader's pronouns change who she is into. |
| `memoryLines(char, memories, textMemory, season)` | Same block | Uses reader pronouns `'he'`. Memories stored in the third person ("the reader …") read the same. An older second-person memory is turned with he/him for a she/they reader. |
| `readerize(latest.desc)` | `readerTieLines`, the repliers' "last remembers" line | Uses `holder: 'female'`, `reader: 'he'`. Same as above, plus a male replier's own pronouns in an older second-person memory. |
| `memoryStatusLine(name, { type, desc })` ×2 | `bunnyfeedsMemory.ts` `feedStatusLines`, the feed's memory lines in a slot's closing report | Core's two-argument call keeps the second person. With `youDesc` the line reads "Mina liked that you asked who hurt him", like the game's own status lines. The fork's wrapper wrote it in the third person with the reader's first name, the style the game dropped in 0.9.2 (`463a1666`). Without `youDesc`, Bunnyfeeds has already swapped "the reader" for the first name (unless the poster could guess), so the line names the reader. |
| `completeStructured(BUNNYFEEDS, request, { group })` | `bunnyfeedsThreads.ts` `send` | No difference: the request sets `thinking: "scenes"` itself. |

## Draft PR descriptions

### 1. `core: let mods hold late-night landings and stage openings` (`hooks/ah-1-night` → `core`)

Depends on: nothing; it is based on `core` (`49d62e27`). Three commits: the hooks, the
landing's corner-tools fix, and the held night settling as its evening.

Adds the hooks After Hours uses to hold a late-night landing and stage a slot's opening.
Other mods need not know about held nights: a night's end reaches them through `slotSettled`,
and the kit's clock and conversation readers read the game as the phone shows it.

**Renderer hooks:**

- `slotInterlude(ctx)` holds the next landing with narration and choices, optionally as a
  late night.
- `interludePreview(ctx)` predicts the hold for the crossing and opening.
- `openingLook({ date, time, reply })` stages part of an opening with a room and one speaker.
- `relaxLabel`, `relaxLine` and `relaxRows` reword Relax or add choices under it.
- `hangoutCheck({ charId, startedBy })` can skip the immediate meet-up classifier.

**APIs:** `renderer:interludeNow`, `renderer:chatClock`, `shared:EMOTIONS`,
`shared:threadStartedBy`, `shared:messageShown`, `shared:shownMessages`.

**Saves** gain optional `heldNight`, `heldNightLedger`, `morningOpening`, `chatShownThrough`
and opening playback fields. Malformed values are refused, and a reload pays for neither
the night's ledger nor its morning opening again.

**For every other mod, a held night is the evening it follows:**

- When a held late night ends, `slotSettled` runs once more, before the morning opens, with
  `lateNight: { from, to }`:
  - `before` is the game before the night's texting ledger, on the evening's date and time;
  - `ledger` is that texting ledger;
  - `closingCast` and `ownMeetupsLapsed` are empty.

  A handler keyed on the slot finds the evening already settled. One that replaces the
  evening's slot data (Story Memory's fact batch) skips when `lateNight` is set.
- While a late-night hold stands, `clock()`/`useClock`/`subscribeClock` read the evening it
  follows.
- `useConversation` gives a thread as the phone shows it. `conversation` and
  `subscribeConversation` keep every message, held replies included, for code that works on
  them.

**With no mod answering**, the slot, Relax, the opening and texting run as before. A
late-night save opens, lists and stamps its texts as its morning. No night is held, so there
is no extra `slotSettled` and no change to `clock()`. `useConversation` returns what
`conversation` does, because nothing a component can draw is ever behind the chat clock.

**The landing's corner tools** are keyed on the theme. A held night is the one time a landing
stays mounted while its theme turns from night to morning. Without the key, the tools keep the
hover colour from the night's ink.

**Why a new hook:**

- `slotInterlude`: nothing can stop `beginSlot` between a slot's ending and the next opening.
- `interludePreview`: the crossing and opening are written before the hold is asked for, so
  they need a pure prediction.
- `lateNight` on `slotSettled`, not a new hook: every mod that settles per slot already
  listens there. The flag lets the few that replace a slot's data skip the night.
- `openingLook`: openings are narration-only, with no way to put a room or a speaker on stage.
- `relaxLabel` / `relaxLine` / `relaxRows`: Relax's label, line and single row are fixed.
- `hangoutCheck`: the classifier runs on every reply, including inside a held night where a
  meet-up can't happen.
- The APIs: mods need the same visibility clock and rules the phone uses, or they show
  messages that aren't due yet.

**Checks:** `npm ci`, typecheck, `report:check`, `build` and `build:web` pass. `npm test`: 61
failed, 2,808 passed, 4 skipped. The 61 are the same zip-writing and Linux ComfyUI-path tests
that fail on `core` itself.

**Lands with:** Story Memory's `lateNight` skip in `main`'s integration, and After Hours 0.7.13.
Bunnyfeeds 1.1.9 and Photo Feature 1.9.1 then install on plain `core`.

### 2. `core: hold replies to busy and idle contacts` (`hooks/ah-2-held-replies` → `core`)

Depends on: #⟨PR 1⟩, `hooks/ah-1-night`. Merge that first; until then this PR shows both commits.

Lets a mod keep the phone open while a contact is busy or idle, and deliver her reply at the
landing it is due.

**Renderer hooks:**

- `textWhileBusy({ charId, commitment })` opens the composer during her class or shift. Her
  reply is held to the next landing, or past a class the reader shares with her, with
  whether he attended (`TextingPromptState.sharedClass`).
- `asleepNow({ charId, date, time, opening? })` marks her idle through the night or for an
  ordinary slot, with an opening snapshot of who is home. Her reply is written at once and
  shows when due.

**DM prompt state** names the hold: `heldUntil`, `commitment`, `sharedClass`, `away`,
`asleep`.

**Held replies** are saved and checked on load, resumed once the lorebook is read, and
carried across semesters. The slot that sent the texts judges a reply already written, and
the ledger reads the question it answers as context only.

**With no mod answering**, texting works as before.

**Why a new hook:**

- `textWhileBusy`: core shuts the composer during a class or shift, and no hook can open it.
- `asleepNow`: core has no idea of a contact being away from her phone. It writes and shows
  every reply at once.

**Tests** prove that a held reply, a picture on it included, is judged by the ending of the slot
it was sent in, and shown in the thread, the preview and `useConversation` only at the landing it
is due. This holds for a busy contact in a daytime slot and on a held night, whose status line
plays at the night's ending before `slotSettled`.

**Checks:** as PR 1. `npm test`: 61 failed (the same tests), 2,824 passed, 4 skipped.

### 3. `core: add opt-in phone receipts and meet-up controls` (`hooks/ah-3-phone` → `core`)

Depends on: #⟨PR 2⟩, `hooks/ah-2-held-replies`, and so also #⟨PR 1⟩.

Opt-in phone presentation and meet-up confirmation. After Hours 0.7.12 loads once this lands.

**Renderer hooks:**

- `readReceipts()` adds sent, delivered and read ticks. They follow the reply: request out,
  written, shown.
- `statusWords()` words a thread header as Available, Busy or Idle, then where.
- `chatListLights()` lights every contact in the Chats list.
- `chatsHeader` is a screen slot for a control beside the Chats title.
- `ownMeetupAsks({ charId, description })` gives a meet-up the reader started a Yes/No footer.
- `warnBeforeMeetup()` asks before a Yes that clashes with his commitments.
- `acceptLine({ charId, mine })` words his Yes. It is marked `accepted` and shows as read.

**API:** `renderer:noteInThread` adds a quiet system note to a thread.

**`slotSettled`** gains `ownMeetupsLapsed`, optional so existing callers still compile.

**With no mod answering**, the phone looks and acts as before: no ticks, lights or extra
controls, the ordinary header, footer and "Sure".

**Why a new hook:**

- `readReceipts`: bubbles have no receipt state, and a mod can't draw inside them.
- `statusWords` / `chatListLights`: the header's wording and the list's lack of lights are
  fixed.
- `chatsHeader`: the Chats screen has no slot for a mod's control.
- `ownMeetupAsks` / `warnBeforeMeetup` / `acceptLine`: Yes/No footers exist only for her
  invitations, never for his own, and the Yes is always "Sure".
- `noteInThread`: mods can't add a quiet line to a thread.

**Also:** `readerCommitment(date, time)` reads the reader's class, shift or plan in a slot.
`readerBooked` lets a mod book him so no unprompted invitation or occasion ask comes on that
slot's opening; plan reminders and reach-outs are unchanged. `hangoutCheck` names the slot a
meet-up is for. Why new hooks: core keeps the reader's commitments in unexported helpers, and
only a class or a shift stops opening invitations.

**Checks:** as PR 1. `npm test`: 61 failed (the same tests), 2,849 passed, 4 skipped.
`checkCompat` reports `loads` for after-hours 0.7.12, photo-feature 1.9.0 and emoji-extended
1.0.1. Bunnyfeeds 1.1.8 needs an update for `interludeSettled`, which 1.1.9 drops. After Hours
0.7.13 (the `lateNight` guard) should ship with this core.

## Separate PRs to open

- `5041b95e`: an installed mod that's off at start keeps its stylesheet for when it is
  switched on. On `fix/mod-stylesheet-media` (`f7312454`, based on `core`).
