# After Hours hooks onto org `core`: extraction report

Phase 2 of `audits/ah-core-extract-plan.md`, built with the answers to its questions:

- `3261b071` goes in held replies.
- `868c272b` belongs in `hooks/ah-1-night` (a later correction; see below). `5041b95e` is a separate PR.
- Every new hook's `since` is `0.8.0`.
- The docs use `ah-core`'s shorter sections.
- The fork-only kit wrappers stay out.

## Branches

All three are on the fork, and GitHub shows every commit as Verified. Each branch has one main
commit. `868c272b` was added to layer 1 afterwards and merged up the stack, never rebased.

| Branch | Base | Commit | Size |
| --- | --- | --- | --- |
| `hooks/ah-1-night` | org `core` `49d62e27` | `70cc57c7` core: let mods hold late-night landings and stage openings (70 files, +2140 −322); `c132743b` core: the landing's corner tools drop a hover colour left from the other theme (1 file, +3) | tip `c132743b` |
| `hooks/ah-2-held-replies` | `hooks/ah-1-night` | `91c6874d` core: hold replies to busy and idle contacts (31 files, +801 −71); merge `52b9564a` of `hooks/ah-1-night` | tip `52b9564a` |
| `hooks/ah-3-phone` | `hooks/ah-2-held-replies` | `7593c60f` core: add opt-in phone receipts and meet-up controls (28 files, +764 −71); merge `d0d3e07a` of `hooks/ah-2-held-replies` | tip `d0d3e07a` |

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
  the table below (61 failed, the same tests; 2,806 / 2,819 / 2,841 passed).

## Checks

Each branch tip was run on this machine (Linux, Node 22). `npm ci` installs 434 packages on
every tip, and no `package.json` or lockfile changes anywhere in the stack.

| Branch | `npm ci` | typecheck | `report:check` | `npm test` | `build` | `build:web` |
| --- | --- | --- | --- | --- | --- | --- |
| org `core` (baseline) | 434 | — | — | 61 failed, 2,769 passed, 4 skipped (2,834) | pass | pass |
| `hooks/ah-1-night` | 434 | pass | up to date | 61 failed, 2,806 passed, 4 skipped (2,871) | pass | pass |
| `hooks/ah-2-held-replies` | 434 | pass | up to date | 61 failed, 2,819 passed, 4 skipped (2,884) | pass | pass |
| `hooks/ah-3-phone` | 434 | pass | up to date | 61 failed, 2,841 passed, 4 skipped (2,906) | pass | pass |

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
| bunnyfeeds 1.1.8 | needs-update (`interludeSettled`, `renderer:interludeNow`) | loads | loads | **loads** |
| emoji-extended 1.0.1 | loads | loads | loads | **loads** |

None of the four reports a deprecated hook on `hooks/ah-3-phone`. Photo Feature and Bunnyfeeds
need only layer 1.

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

Depends on: nothing; it is based on `core` (`49d62e27`). Two commits: the hooks, and the
landing's corner-tools fix.

Adds the hooks After Hours uses to hold a late-night landing and stage a slot's opening.
Photo Feature 1.9.0 and Bunnyfeeds 1.1.8 also need some of them (`chatClock`,
`shownMessages`, `interludeSettled`, `interludeNow`).

**Renderer hooks:**

- `slotInterlude(ctx)` holds the next landing with narration and choices, optionally as a
  late night.
- `interludePreview(ctx)` predicts the hold for the crossing and opening.
- `interludeSettled(ctx)` receives the held night's texting ledger before its opening and save.
- `openingLook({ date, time, reply })` stages part of an opening with a room and one speaker.
- `relaxLabel`, `relaxLine` and `relaxRows` reword Relax or add choices under it.
- `hangoutCheck({ charId, startedBy })` can skip the immediate meet-up classifier.

**APIs:** `renderer:interludeNow`, `renderer:chatClock`, `shared:EMOTIONS`,
`shared:threadStartedBy`, `shared:messageShown`, `shared:shownMessages`.

**Saves** gain optional `heldNight`, `heldNightLedger`, `morningOpening`, `chatShownThrough`
and opening playback fields. Malformed values are refused, and a reload pays for neither
the night's ledger nor its morning opening again.

**With no mod answering**, the slot, Relax, the opening and texting run as before. A
late-night save opens, lists and stamps its texts as its morning.

**The landing's corner tools** are keyed on the theme. A held night is the one time a landing
stays mounted while its theme turns from night to morning. Without the key, the tools keep the
hover colour from the night's ink.

**Why a new hook:**

- `slotInterlude`: nothing can stop `beginSlot` between a slot's ending and the next opening.
- `interludePreview`: the crossing and opening are written before the hold is asked for, so
  they need a pure prediction.
- `interludeSettled`: `slotSettled` sees only scene and Relax endings, not a held night's.
- `openingLook`: openings are narration-only, with no way to put a room or a speaker on stage.
- `relaxLabel` / `relaxLine` / `relaxRows`: Relax's label, line and single row are fixed.
- `hangoutCheck`: the classifier runs on every reply, including inside a held night where a
  meet-up can't happen.
- The APIs: mods need the same visibility clock and rules the phone uses, or they show
  messages that aren't due yet.

**Checks:** `npm ci`, typecheck, `report:check`, `build` and `build:web` pass. `npm test`: 61
failed, 2,806 passed, 4 skipped. The 61 are the same zip-writing and Linux ComfyUI-path tests
that fail on `core` itself.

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

**Checks:** as PR 1. `npm test`: 61 failed (the same tests), 2,819 passed, 4 skipped.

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

**Checks:** as PR 1. `npm test`: 61 failed (the same tests), 2,841 passed, 4 skipped.
`checkCompat` reports `loads` for after-hours 0.7.12, photo-feature 1.9.0, bunnyfeeds 1.1.8
and emoji-extended 1.0.1.

## Separate PRs to open

- `5041b95e`: an installed mod that's off at start keeps its stylesheet for when it is
  switched on. On `fix/mod-stylesheet-media` (`f7312454`, based on `core`).
