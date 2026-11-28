# After Hours hooks onto org `core`: extraction plan

Phase 1 sorting, read-only. Nothing has been built or pushed except this file.

| Ref | Tip |
| --- | --- |
| org `core` | `49d62e27` (#351) |
| org `main` | `a39f3489` |
| fork `naudh1r-core` | `3261b071` (org `core` + 74 commits, 0 behind) |
| fork `ah-core/1-night` / `2-held-replies` / `3-phone` | `a7e1a83a` / `3a202c35` / `6f9b0417` (on org `main` `a39f3489`) |
| fork `hooks/after-hours-held-replies` | `eadd26f0` (reference only, not used below) |

## Method

- Every commit in `org/core..origin/naudh1r-core` was read: 58 plain commits and 16 merges.
- For each merge, I listed the commits it brought in that org `core` lacks
  (`git log M^2 --not M^1 org/core`). I read its conflict resolution with `git show --remerge-diff`.
- I compared the net After Hours diff of the two stacks file by file:
  `org/main..ah-core/3-phone` against `org/core..naudh1r-core`, comparing the sorted added and
  removed lines of each file.
  - 69 of the 84 files `ah-core` touches have identical line changes.
  - 13 files differ, and two test files are `ah-core`-only.
  - The hook table additions are identical: 24 lines, nothing missing on either side.
- I matched marker identifiers (`heldNightLedger`, `canHoldSlot`, `heldReplies`, `asleepNow`,
  `textWhileBusy`, `sharedClass` …) across `ah-core/1`, `2` and `3`. That places each
  `naudh1r-core` commit on the layer where `ah-core` first carries its code.
- I placed the other work using org `core`'s history, the open org PRs (#329, #336, #358, #359,
  #361–#366) and the fork's branches.

## 1. After Hours hooks

`ah-core` splits the work into three layers, and the `naudh1r-core` commits map onto them as below.
Phase 2 rebuilds each layer from `naudh1r-core`'s code, which is already on a core base, as one
or a few `core:`/`kit:` commits.

### 1a. Night, interludes, staged openings → `hooks/ah-1-night`

Hooks: `slotInterlude`, `interludePreview`, `interludeSettled`, `openingLook`, `relaxLabel`,
`relaxLine`, `relaxRows`, `hangoutCheck`. Exports: `interludeNow`, `chatClock`, `EMOTIONS`,
`threadStartedBy`, `messageShown`, `shownMessages`. Host: `canHoldSlot`.

| Commit | What |
| --- | --- |
| `23a162c5` (part) | The squashed After Hours game and kit side: held nights, late texts, the opening room and playback, the interlude and Relax hooks, the chat clock, and the save fields `heldNight`, `chatShownThrough` and opening playback. |
| `c4fc0a6d` (part) | Refuse malformed late-night, chat-clock and opening save fields. The held-reply checks go to 1b. |
| `73036511` | Keep the night's paid ledger (`heldNightLedger`) and the finished `morningOpening` on the save. |
| `7e9d2bda` + `0d2ad7f2` + `80d0f2ed` | A reloaded night's kept ledger stops the cast step paying again. The commit, its revert and its restore net to one 2-line change. |
| `90276ed8` | A late-night save with no mod to hold the night announces its morning (`canHoldSlot`). |
| `379c9c51` | A held night asks for its morning while its status lines are read. |
| `b3936311` | A late-night save's card shows its morning while no mod can hold the night. |
| `f11c9a94` | A late-night text reads as its evening while no mod can hold the night. |
| `a36e56e6` | The phone counts a scene ending as a scene only during a held night. |
| `ec43b91a` (part) | The landing's Relax row follows a mod's switch: the `GameView.tsx` hunk. `ah-core` has this as `a7e1a83a`. |

### 1b. Held replies, idle and busy texting → `hooks/ah-2-held-replies`

Hooks: `textWhileBusy`, `asleepNow`. Shared: `heldReplies.ts`. DM prompt state: `heldUntil`,
`commitment`, `sharedClass`, `away`, `asleep`. Also the ledger context and claims.

| Commit | What |
| --- | --- |
| `23a162c5` (part) | Held replies, `textWhileBusy`, the shared-class wait, the semester carry of class clocks, and the held-reply landing exclusions. |
| `17aaed30` | Resume a save's held replies only once its lorebook has been read. |
| `c4fc0a6d` (part) | Refuse malformed held-reply save fields. |
| `fc2d931c` (part) | Hold sleep replies for the morning landing (`asleepNow`). Its receipt and tick hunks go to 1c. |
| `a49e3e75` (part) | Hold idle contacts' replies to the next landing (`asleepNow` in ordinary slots, the `opening` snapshot). Its phone header and lamp hunks go to 1c, where `ah-core` first draws the idle placeholder and lamp. |
| `b0ef826b` | An idle contact still sends breakup, spring-break and Homecoming texts. |
| `fd7e3c4c` | The ledger reads a held reply with the question it answers, as context only (`ledgerContext`). |
| `9d01c8b8` | The slot that texted an idle contact judges the reply they already wrote. |
| `3261b071` | A busy contact's written reply is judged by the slot that sent the texts. |

`3261b071` is a question for you. The task lists "busy replies judged by the sending slot" under
(c), but `ah-core` puts it on `2-held-replies` (`3a202c35`). It only touches
`schedulePrompt.ts`, `promptState.ts` and `MODDING.md`, and it finishes 1b's held-reply judging,
so I plan to follow `ah-core` and keep it in 1b.

### 1c. Phone → `hooks/ah-3-phone`

Hooks: `readReceipts`, `statusWords`, `chatListLights`, `chatsHeader` (slot), `ownMeetupAsks`,
`warnBeforeMeetup`, `acceptLine`. Export: `noteInThread`. Also `slotSettled.ownMeetupsLapsed`
and `ChatMessage.accepted`.

| Commit | What |
| --- | --- |
| `23a162c5` (part) | The `chatsHeader` slot. `naudh1r-core` has it in the squash, and `ah-core` moves it to layer 3. |
| `35048959`, `33a99522` | Meet-up confirmation (`ownMeetupAsks`, `warnBeforeMeetup`) and `noteInThread`. Lapsed own meet-ups are optional on `slotSettled`. |
| `5a0ddc76`, `dc4335dd`, `1ff457d1`, `bf478929`, `c23384ec` | Read receipts: the ticks, their placement and wrapping, and the read-tick colour token. |
| `fef48709`, `08f20024`, `c86ee2e6`, `1ae0c298`, `e41bc594` | When each tick shows: a held written reply, then request out, streamed, shown. |
| `fc2d931c` (part), `a49e3e75` (part) | The tick, header and lamp hunks of the sleep and idle commits. |
| `3380d105`, `dbaf337e` | `chatListLights`, and Idle in the thread header. No light unless a mod lights every contact. |
| `4f581a9f` | `statusWords`: Available, Busy or Idle. |
| `a5b5f23a` | `acceptLine`. |
| `ec43b91a` (part) | A mod's Yes shows as read once sent, and the `accepted` flag. `ah-core` has this as `242cc74c`. |
| `03470e0e` | `kit:` the API report lists `accepted`. |

## 2. Catalogue prototype: left out

The open install PRs #363–#366 replace this.

| Commit | What |
| --- | --- |
| `93fac725`, `0f9b588c`, `0f5fda14`, `72b2a7e3` | `proto/mod-catalog`: `catalog.ts`, `ModsBrowse.tsx`, `modCatalog.ts`, `modCatalogUrl`, Mods.css |
| `2c3d7824` | Merge of `proto/mod-catalog` |
| `312097d9` | Catalogue tests against the kit this build carries |
| `3a52e330`, `e206d5e0`, `e29dabb4` | Mods browser CSS: description line breaks, screenshot frame |
| `02568238` | "core: uninstall installed mods on restart": `removal.ts`, `pendingRemoval` in `layout.ts`/`loader.ts`/`session.ts`, `ModsRestartOffer.tsx`, 5 lines of MODDING.md |
| `19d147f2` | Browse offers Install, Update or Uninstall in one spot |

## 3. Other hooks and fixes

| Commit(s) | Where it belongs |
| --- | --- |
| `85826863`, `381b44ff` (merges of `hooks/dm-typing-redraw`) | Already in org `core` as #328; they bring nothing. |
| `4ac98264`, `218a6375`, `2594b535` (merges of org `core`) | Org `core` itself. |
| `fcdcfdfe`, `a331004d`, `90d2a5d3`, `7852fb3b`, `5a0d1c70` (Venus Dev main and 0.9.2 syncs) | Their commits are all in org `core` (#339). Their conflict resolutions left the fork-only kit wrappers in the next two rows. |
| `342ef46b` + merge `1a9aa7d0` (`hooks/reader-pronouns`) | Merged as #344 (`270174fa`). |
| `e127302a`, `14e7b849`, `ce89b510` + merge `588b6c75` (`hooks/pack-on-own-comfy`) | Merged as #343 (`e1de93e7`). Org `core` has `comfyNodePacks.ts`, `comfyObjectInfo.ts` and both tests. |
| `82f97264` and the `fcdcfdfe` resolution: `memory.ts`, `memoryPresentation.ts`, `setMemoryPresentation` in `modsStore.ts`, `test/kit/memoryPresentation.test.ts` | A fork-only kit wrapper. It gives mods a two-argument `memoryStatusLine`/`readerize` that fills in the reader's name and pronouns. Org `core` exports the native functions with defaults. No org branch or PR carries it, so it would be its own PR if wanted. |
| `5a0d1c70`/`218a6375` resolutions: `promptReaders.ts`, `test/kit/promptReaders.test.ts`, `thinking` optional in `completeStructured`/`completeModStructured`, two `applicationCompose` tests | Fork-only kit wrappers from the 0.9.2 merge. #339 chose different signatures (the `attractionOrCastSize` union, a required `thinking`). No org branch or PR carries them, so they would be their own PR if wanted. |
| `5041b95e` | An installed mod off at start keeps its stylesheet. Fork branch `fix/mod-stylesheet-media` (`f7312454`, on current org `core`); no PR open. |
| `868c272b` | The landing's corner tools are keyed on the theme, so a hover colour doesn't carry across. A base-game fix: the theme can also turn with the wall clock. No branch carries it, and `ah-core` lacks it ("separate … hover fixes" in `after-hours-core-prs-report.md`). It would be its own PR. See question 2. |

## 4. Dropped and left out

| Commit(s) | Why |
| --- | --- |
| `5c64191f` + merge `18dc2e2a` (`hooks/llm-stopped-editable`) | Dropped, as instructed. |
| `debab21d` | Fork kit 0.8.0 bump. Org `core` owns versioning, and the `2594b535` merge already put the kit back at 0.7.0. |
| `270436e9`, `932f21ef`, `180e75b1` | Fork test tweaks for mod branches that add to `MODS`, including the `unversionedSeen` mock in `enterGame.test.ts`. Not needed on core branches, where `MODS` is empty. |
| The `DESIGN_GUIDE.md` End-scene line (comes from the fork's merges) | It is main's wording ("a turn error is unresolved, or an interactive activity …", `2363e822`). Org `core`'s text stays. |
| The merges `9b8595a4`, `983b6385` (`hooks/after-hours-core`) | Their content is the 1a/1b commits listed above. |

## 5. Unclear

Nothing in the After Hours code itself. The open choices are the questions below.

## Differences between the two stacks

`ah-core` has, and `naudh1r-core` lacks:

- A rewritten, compact MODDING.md: three sections ("Held landings and staged openings",
  "Delayed DM replies", "Phone presentation and confirmations"), one compact changelog entry per
  layer, and API reports regenerated for only this scope. `naudh1r-core` keeps the long original
  sections ("Shown conversation messages", "Texting during a commitment" …) and the long changelog.
- `test/characterDynamics.test.ts` and `test/qa2-memory-slot-participants.test.ts` edits. These
  are main's built-in mod tests and don't exist on core.
- Code that differs only because `ah-core` sits on main: Incoming Texts' "Describe the text …"
  placeholder, `outgoingPhoto`, `followedUp` and main's `recent`-based `textingPrompt`.
  `naudh1r-core` has the core shape of the same hunks, and those are what Phase 2 uses.

`naudh1r-core` has, and `ah-core` lacks: the catalogue (2), the memory and prompt-reader
wrappers (3), the stylesheet and hover fixes (3), `llm-stopped` (4), the fork test tweaks (4) and
the `DESIGN_GUIDE.md` line (4). No After Hours hook, export, save field or behaviour is missing
on either side.

## Phase 2 notes

- I'll build each layer from `naudh1r-core`'s files, restricted to the 1a/1b/1c hunks. `ah-core`
  is the split guide and is not cherry-picked, since it sits on main.
- The hook table's `since` values are leftovers from After Hours' own kit numbering (`0.9.0` …
  `0.21.0`, and `0.7.0` for the phone hooks). Org `core`'s unreleased hooks say `0.8.0`.
  `since` is documentation only (`KIT_VERSION` says compatibility is checked per hook), but I
  propose setting every new entry to `0.8.0`. See question 3.

## Questions before Phase 2

1. **`3261b071` (busy replies judged by the sending slot):** keep it in layer 2, as `ah-core`
   does, or move it to layer 3 as the task list has it? I recommend layer 2.
2. **`868c272b` (landing tools keyed on theme):** the landing's theme follows the wall clock
   (`screenTheme`/`clockTheme`) or the forced-time setting. So the stale hover colour can also
   happen in the base game, when the hour turns or the setting changes, not only when a held night
   gives way to its morning. It changes base-game behaviour, slightly, so I recommend its own small
   `core:` PR rather than layer 1. Or should it be dropped?
3. **Hook `since` values:** normalise them to `0.8.0`? I recommend yes.
4. **MODDING.md and the changelog:** use `ah-core`'s compact rewrite, or `naudh1r-core`'s long
   sections? I recommend `ah-core`'s compact text, checked against each layer's final behaviour.
   The long text is the more complete reference, though, so tell me if reviewers want that.
5. **The memory and prompt-reader kit wrappers:** confirm they stay out. None of the four mods'
   compatibility depends on them (`checkCompat` checks hook names), but a mod calling
   `memoryStatusLine(name, entry)` gets "the reader" on core instead of the reader's name. I can
   check each mod's calls in Phase 2 if you'd like.
