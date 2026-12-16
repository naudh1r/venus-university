# Plan: what goes to the org, and in what order

Where every open and unopened org PR stands, what each mod release waits on, and the rules that
keep a stack from being merged out of order. Update it as PRs merge.

State as of 2026-12-15. Org `core` is at `9ea40ffd` and org `main` at `802c6dc4`. Core is fully
in `main`: #379, the bot's `core` into `main`, brought #378.

## Merged since the last update

| PR | To | Held |
|---|---|---|
| #367 | `core` | `comfyModelFiles` and `readerPictureAction` |
| #368 | `core` | `sendLateText`, and `posters` for the slot-posts prompt |
| #359 | `core` | One compatibility warning per reason |
| #372 | `core` | The After Hours hooks, as one PR from `hooks/after-hours`: the held late night, held replies, the phone hooks |
| #375 | `main` | `core` at `020db523` merged with `main`, and five fixes where `main`'s texting features meet held replies: Incoming Texts waits for a held reply, a held photo text keeps its photo, a restarted reply to an uploaded image reads it back, Regenerate waits for a held reply, and photos follow the text box |
| #376 | `core` | A held reply restarted after a load answers a late-night text from that night |
| #370 | `main` | The bot's `core` into `main`, bringing #376 |
| #358, #361 | `main` | Sav's Incoming Texts: declares VU 0.9.2, and gender-neutral wording |
| #362 | `main` | Maestromods' Hare & Quill comment recall |
| #374 | `main` | Bunnyfeeds 1.1.11, built in (2026-12-14) |
| #378 | `core` | `saveChanges` answers `deferred` while a held landing (After Hours' late night) is up, so a mod's write no longer saves over the paid night's ledger; MODDING.md says the change reaches disk with the morning's save (2026-12-15) |
| #379 | `main` | The bot's `core` into `main`, bringing #378 |

## Open on org `core`

| PR | Branch | Head | Sits on | Review (morrowkiln) |
|---|---|---|---|---|
| #363 | `hooks/mod-sources` | `c00bea75` | `core` | Approved 2026-12-13 at `2ccf2cbc`, with five notes. All five answered on 2026-12-14 (`b75ef222`, `e9bf3ad7`, `235a0797`, `c00bea75`), `core` merged in (`4a2afb07`). Mergeable; 1st of the install stack |
| #364 | `hooks/mod-install` | `614f6c3a` | #363 | Approved 2026-12-14 at its head, with notes to settle before a release (below). Merges 2nd |
| #365 | `hooks/mods-screen` | `f716ee21` | #364 | **Approved** 2026-12-16 at `c498e5d5`, with two notes, both answered (below). Merges 3rd |
| #366 | `hooks/mods-migrate` | `e287b513` | #365 | Not reviewed yet. #365's fixes merged in (`3ffe4887`, `e287b513`). Merges 4th |

Answered on `hooks/mods-screen` on 2026-12-15, all signed as Naudh1r; replies to #364 and #365
written for the owner to paste:

- **#365, required** (`58e3715a`): main asks before unreviewed main code is turned on
  (`dialog.showMessageBox`, the tick as `checkboxLabel`; Turn on unticked asks again, as a native
  button can't be disabled) and before a source is added. The window's trust and source modals are
  gone; turning the switch off is still written from the window.
- **#365, smaller:** the saved-game notice takes the recorded version, else the approved list's
  newest, before a custom source's (`36f884b8`); the update count counts the sources that read
  (`cc76e3c1`).
- **From #364:** a problem row has Remove, and undoing a removal refuses only a problem the mod
  doesn't already have in the running game (`1ea32b9a`); an unreadable `pending.json` gets a
  Discard bar on the Mods screen, `mods:discardPending` (`3a67559a`); a running copy holds
  `data/mods/session.lock`, and a second copy on the same data folder skips the replay and
  refuses changes (`c498e5d5`), and on #366 makes no migration offer (`835b472e`). Note 2 was closed
  by #365's Undo.

Still to do on the stack:

- **#365's approval notes, 2026-12-16:** the lock is touched as the computer wakes, and only while
  it still names this copy (`6ef5fa5b`), so a copy that slept past the stale time keeps it; a test
  that main's trust questions store nothing unless the player agrees (`f716ee21`). The lock and
  Discard stay without tests. Reply written for the owner to paste.
- `core-next` and `test/all` still hold the stack from before these fixes; they take it again by
  merge.
- After each merge, the next branch up takes `core` by a merge, not a rebase.

#373 carries #378 too (`b6739e57`, a cherry-pick), and since `9b725244` the same MODDING.md
paragraph and `saveChanges` comment, so it still merges clean with org `main`.

Others' PR on `core`: #336 (maestromods, lore registration).

## Open on org `main`

| PR | Branch | Note |
|---|---|---|
| #373 | `mod/photo-feature-1.10.0` | Photo Feature 1.10.0, built in, with #378's fix. **Frozen at `9b725244`**: `097905a6` and one docs-only commit matching #378's final wording; re-review requested. Codex approved it on fork PR #29 |
| #329 | `mod/photo-gallery-no-echo` | Photo: leave Echo out of the contact gallery. Left open until Maestro agrees. |

Others' PRs on `main`: #369 (maestromods, declares VU 0.9.3) and #377 (sav247, Incoming Texts:
regenerate the latest incoming exchange; changes requested from its author, so left out of
`main-next` for now).

#373 merged with `main` after #374 passes typecheck. Its full suite at `097905a6`: 5700 passed,
one failure (`test/mainServices.test.ts`, the ComfyUI output path) that fails on org `main` too.

No more commits go to #373 (`9b725244` was the agreed exception, docs only). A bug found from here ships in the next PRs: Photo Feature 1.11.0
and Bunnyfeeds 1.2.0 (below).

#373 no longer carries #329's change. Its gallery keeps `EchoPanel`, as `main` has it, so #373
and #329 merge in either order. Once #329 merges, `galleryShown()` in `ContactGallery.tsx` still
keeps the Gallery tab while Echo is on, with nothing of Echo's in it. It should then read
`photosVisible()` alone; that change goes with #329, or after it.

Until #329 merges, Photo on org `main` is not kit-only: its gallery imports `EchoPanel` from
core. So org `main` can't be tested with Photo as an installed mod; playtests that need the
installable Photo run on the `test/` branches.

### Sav's Incoming Texts and Photo

Incoming Texts is in `main` only. Its entry in `src/shared/modEntries/incoming-texts.ts` is a
manifest; its code is written into core files: `textingLoop.ts`, `textingPrompt.ts`,
`hangoutClassifierPrompt.ts`, `BunnyboardModal.tsx`, and the `outgoingPhoto` field in `types.ts`.

Photo serves its image storage from its own files, and Incoming Texts reaches it through the kit:

| Part | Where on org `main` | In Photo 1.10.0 |
|---|---|---|
| `import-chat-photo`, `drop` and `read` | Photo's `photoIpc.ts`, `localPhotoService.ts` | Kept |
| Drawing the image the player sent, in the thread | Photo's `messageAttachment` (`MessagePhotoAttachment` in `PhotoBubble.tsx`) | Kept on #373, which reads `outgoingPhoto` as org `main` does |
| The composer, texting prompt, classifier and the `outgoingPhoto` field | Core files on `main` only, never in org `core` | The kit has no `outgoingPhoto` |

A held reply to an uploaded image she has not described yet is restarted after a load by reading
the image back through Photo's `read` (#375). With Photo off, it is restarted with the photo's
record alone.

With Photo off, nothing of it is drawn: the attach option hides, sending stops, and an image
already sent shows as its text alone. With the Photo 1.10.0 zip installed in place of a
built-in one, sending would work but the sent image would not be drawn: the kit branch has no
`outgoingPhoto`. Before Photo can leave the build, it needs a way to read `outgoingPhoto` through
the kit, so its `messageAttachment` can draw it again. To agree with sav. Making Incoming Texts a
mod of its own, with core reading the message as it is and offering a reader such as
`replyHeld(charId)`, would take this further. Not proposed yet.

## Not opened yet

### The late-night clock, for org `core`: done

#376 fixed the one known issue left from #372.

### After Hours

All its hooks are in org `core` and org `main`. It stays **a zip only,** in `releases/` here: no
org PR, never built in. 0.7.19 is current and declares `"game": "0.9.2"`. When the game's
version goes up (#369 already declares 0.9.3 for Maestro's mods), After Hours takes the new
`game` and a new release.

### Photo Feature 1.11.0 and Bunnyfeeds 1.2.0, for org `main`

Built on the fork, not opened yet. Each opens off org `main` with its own changes only, once #373
merges.

- `mod/bunnyfeeds-1.2.0` (`937ca22e`): a nested reply drops its own opening tag; a post that tags
  the reader below the read mark still counts as unread (`taggedLate`); an opening post may tag a
  friend beside the poster.
- `mod/photo-feature-1.11.0` (`a2a44c56`): a scene post about the reader is words 70% of the time
  (was 50%); `by_poster` only with someone else to show; a turned-down aftermath photo is logged. It
  merges `mod/bunnyfeeds-1.2.0` in for now, for testing together; its org PR must leave Bunnyfeeds'
  changes out.

### The audit fixes and the scene-post rework, built by Codex

Codex audited 1.11.0 with 1.2.0 (`audits/codex-audit-photo-1.11.0.md`) and is building on two
fork branches, both from `a2a44c56`. Brief: `plans/plan-scene-post-rework.md`; prompt and verdicts:
`handoff/codex-prompt-fix-and-rework.md`.

- `fix/photo-audit`: the audit's fixes → Photo Feature 1.11.1, Bunnyfeeds 1.2.1.
- `rework/scene-post`: `fix/photo-audit` merged in, then the rework → Photo Feature 1.12.0,
  Bunnyfeeds 1.3.0.

Both mix the two mods' commits. Their org PRs, like 1.11.0's, each take one mod's own changes only.

## Mod releases

| Mod | Kit branch | Org `main` | `releases/` and `catalog.json` |
|---|---|---|---|
| Photo Feature 1.10.0 | `mod/photo-feature-kit` (`71b58e00`) | #373, built in | 1.9.1 is listed. 1.10.0 is left out while it ships built in; its zip stays in `releases/` for `test-vxsource.json` |
| Bunnyfeeds 1.1.11 | `mod/bunnyfeeds-kit` (`526ab342`) | Built in (#374) | 1.1.11 is listed |
| Emoji Extended 1.0.0 | `mod/emoji-extended-kit` (`c01ed712`) | Built in already; needs no org PR | 1.0.0 is listed |
| After Hours 0.7.19 | `mod/after-hours-kit` (`cf32f9b8`) | Never | 0.7.19 is listed |

Every core hook these need is now in org `core`, so each installs on plain org `core`.

Photo Feature and Bunnyfeeds ship built in to org `main`; a built-in mod can't be installed over
(below).

The kit branches don't have #373's fixes since review (`3668eecf` onward), Bunnyfeeds 1.2.0 or
Photo 1.11.0 yet. They catch up before any of those ships as a zip.

## Branches

Each branch has one job, and changes flow one way only: down this list, never back up.

```
org core -> sync/org-core -> core-next -> core-ahead ------------------+
                                 |            |                        |
                                 |            +--> mod/bunnyfeeds-kit, mod/after-hours-kit
                                 +--> mod/photo-feature-kit, mod/emoji-extended-kit
                                           | (carried)                 |
org main -> sync/org-main -> main-next -> main-ahead ------------------+--> test/all
                                           ^                               (+ Emoji built in,
                                           |                                After Hours' zip)
  photo/1.10.0 (= #373, frozen) -> mod/bunnyfeeds-1.2.0 -> mod/photo-feature-1.11.0
                                       -> fix/photo-audit -> rework/scene-post
```

Rebuilt on 2026-12-12. `main-next` has moved since (below); `main-ahead` and `test/all` have not.

### `sync/org-core`

- **Does:** mirrors org `core`.
- **Contains:** org `core` and nothing else. Today `a9bf52e6`.
- **Takes:** org `core`, fast-forward only. Never a commit of ours.

### `sync/org-main`

- **Does:** mirrors org `main`. The fork's own `main` is a different branch and stays untouched.
- **Contains:** org `main` and nothing else. Today `6e8144c9`.
- **Takes:** org `main`, fast-forward only. Never a commit of ours.

### `core-next`

- **Does:** org `core` as it will be once every opened core PR merges. The base for mods that
  need nothing unopened.
- **Contains,** today `3150d3bd`:
  - `sync/org-core`
  - `hooks/mods-migrate`: #363 to #366, the install plan
- **Takes:** `sync/org-core`, and the branch of each opened core PR. Merges only: a fix goes on
  its PR's branch, then is merged in again.
- **When a PR merges or closes:** rebuilt from `sync/org-core` with the PRs still open.

### `core-ahead`

- **Does:** `core-next` with the hook branches not opened as PRs yet. The base for mods that
  need them, and for playtests.
- **Contains,** today `3150d3bd`: `core-next` alone. No hook branch is unopened.
- **Takes:** `core-next`, and each unopened hook branch. Merges only.
- **When a hook branch is opened as a PR:** it moves down into `core-next`, and this branch is
  rebuilt from `core-next` with what is still unopened.

### `main-next`

- **Does:** org `main` as it will be once every open PR to it merges, ours and others'.
- **Contains,** today `e4862992` (org `main` with #378 merged in on 2026-12-15): `sync/org-main` with #373, #329 and #369, and Photo 1.11.0
  with Bunnyfeeds 1.2.0, plus `fix/photo-audit` (1.11.1 / 1.2.1, for the owner's test; the rework is not in yet) (so it runs ahead of its job until `main-ahead` is rebuilt). #377 waits
  on its author's changes.
- **Takes:** `sync/org-main`, and each open `main` PR's branch. Merges only.
- **When a PR merges or closes:** rebuilt from `sync/org-main` with the PRs still open.

### `main-ahead`

- **Does:** `main-next` with the `main` PR branches not opened yet. Like `core-ahead`, for `main`.
- **Contains,** today `e70a9113`: stale, from before #374 merged. Rebuilt from `main-next`.
- **Takes:** `main-next`, and each unopened `main` PR branch. Merges only.
- **When a PR branch is opened to the org:** it moves down into `main-next`, and this branch is
  rebuilt from `main-next` with what is still unopened.

### The mod kit branches

Where each mod is written: its source of truth. Release zips and `checkCompat` come from here.
Each sits on the lowest base its mod loads on, so a mod's PR can't quietly depend on a hook
nobody has asked the org for.

| Branch | Mod | Base, once rebuilt | Today |
|---|---|---|---|
| `mod/photo-feature-kit` | Photo Feature 1.10.0 | `core-next` | `71b58e00` |
| `mod/emoji-extended-kit` | Emoji Extended | `core-next` | `c01ed712` |
| `mod/bunnyfeeds-kit` | Bunnyfeeds 1.1.11 | `core-next` | `526ab342` |
| `mod/after-hours-kit` | After Hours 0.7.19 | `core-next` | `cf32f9b8` |

Bunnyfeeds and After Hours sit on `core-ahead` today, for the After Hours hooks. Those are in org
`core` now, so they move to `core-next` once it is rebuilt.

`mod/after-hours-kit` is never merged into any branch: merging it would build After Hours in.
Its zip is what goes everywhere else.

- **Contains:** its base and the mod's own files, and nothing else of core.
- **Core tests it may change:** where a core test assumes no mod is built in (the mod lists, and
  the `unversionedSeen` stub once mods are on), so it holds with one.
- **Takes:** its base, by merge. Nothing else.
- When a mod needs a hook from `core-ahead`, it moves up to `core-ahead`, and its release
  waits for that hook's PR.

### The mod PR branches, for org `main`

A built-in mod's PR to org `main`: its own files only, carried from its kit branch.

| Branch | Mod | PR | Today |
|---|---|---|---|
| `mod/photo-feature-1.10.0` | Photo Feature 1.10.0 | #373, frozen | `9b725244` |
| `photo/1.10.0` | The same commit, for fork PR #29's Codex review | — | `097905a6` |
| `mod/bunnyfeeds-1.2.0` | Bunnyfeeds 1.2.0 | Not opened | `937ca22e` |
| `mod/photo-feature-1.11.0` | Photo Feature 1.11.0 | Not opened | `a2a44c56` |
| `fix/photo-audit` | Photo 1.11.1, Bunnyfeeds 1.2.1 (Codex) | Not opened | `3f424412`, not reviewed yet |
| `rework/scene-post` | Photo 1.12.0, Bunnyfeeds 1.3.0 (Codex) | Not opened | `6b66fbfd` (fixes merged in at `18384d01`), not reviewed yet |

- **Contains:** org `main` and the mod's own files: the globs of its `MOD_FILES` entry, its two
  entries, its docs and its tests, and that `MOD_FILES` entry.
- **What stays as org `main` has it,** where the kit branch can't carry it: Photo keeps the bubble
  that draws an image the reader sent through Incoming Texts, which reads `outgoingPhoto`, a
  field only org `main` has, and the gallery keeps `EchoPanel` until #329. And org `main`'s own
  tests of the mod stay.
- **While open,** each takes org `main` by a merge when it conflicts, never a rebase.

### Fork review PRs

Before an org PR opens, its branch is opened as a PR on the fork, against a copy of the org
branch it targets (`review-base/...`), for Codex to review. Findings are fixed on the branch, or
on a `review/...` branch merged into it. A review PR is closed once the org PR opens; GitHub can't
move a PR to another repository.

Codex now reviews locally, from a prompt written here, not on GitHub. Fork PR #29 is #373's
review; its last round approved `097905a6` with no findings.

### `test/all`

- **Does:** playtests: the game as org `main` will ship it once the open PRs merge, with After
  Hours added as a player would add it.
- **Contains,** today `098d61e2`:
  - `sync/org-main`, with #373 and #374: Photo Feature 1.10.0 and Bunnyfeeds 1.1.11 built in
  - `core-next`: org `core` and the install stack, #363 to #366
  - Emoji Extended, built in on org `main` already
- **Leaves out:** #329, until Maestro agrees, and #369, which is for the game's next version.
  #329's commit is in #373's history, but #373 undoes it, so the gallery keeps `EchoPanel`.
- **Installed on it:** After Hours, as the zip built from `mod/after-hours-kit`. That also tests
  the zip itself: its install, `checkCompat` and the kit boundary.
- **Takes:** everything above. **Gives nothing back,** and is never a PR. A fix goes on the mod's
  kit branch or its PR branch, then is merged in again.

A built-in mod can't be installed over: the Mods screen shows it as part of the build, and the
installer refuses its zip (`MOD_INSTALL_BUILT_IN`). So a built-in mod is tested built in, until its
entry in `src/shared/modEntries/` is removed.

### PR branches

`hooks/*` (core PRs, opened or not), `fix/*` and `mod/*` branches named in a PR are each one PR's
content. They take only org `core` or `main`, or the branch under them in their stack.

### Retired

Kept for their history, never merged from or built on again:

- `hooks/ah-1-night`, `hooks/ah-2-held-replies`, `hooks/ah-3-phone`, `hooks/after-hours`: in
  org `core` as #372, opened as one PR.
- `hooks/photo-model-files`, `hooks/send-late-text`, `fix/grouped-compat-warnings`,
  `fix/held-reply-late-clock`: in org `core` as #367, #368, #359 and #376.
- `integrate/core-main-2026-12-11`: in org `main` as #375.
- `naudh1r-core`. Its After Hours commits are the copies from before the work was split, and
  its kit 0.8.2 work is in org `core` already (#343, #344).
- `test/org-main-after-hours`, `test/org-main-after-hours-anima`, `sync/org-dev-main`.
- `mod/photo-feature-kit-sdxl-anima`. Its history is in `mod/photo-feature-kit`.
- `mod/bunnyfeeds-1.1.10`: in org `main` as #374.
- `fix/held-night-mod-save-core`: in org `core` as #378.
- `fix/held-night-mod-save`: the `main`-based copy of #378.

## Order

1. As reviewers get to it: #373 on org `main`. (#378 and the bot's #379 are in.)
2. After #373: Photo Feature 1.11.0 and Bunnyfeeds 1.2.0 open on org `main`, each off org
   `main` with its own changes only. Then the audit fixes (1.11.1, 1.2.1), then the rework
   (1.12.0, 1.3.0), each split by mod the same way.
3. #329 on org `main`, once Maestro agrees. Then `galleryShown()` reads `photosVisible()` alone.
4. The install stack on org `core`: #363 and #364 are approved and can merge in order now (each
   taking `core` by a merge first if it has moved). #365 is approved and merges after them;
   #366 waits on its review.
5. When the game's version goes up: After Hours' `game` follows, with a new zip.
6. After each release lands on org `main`: its zip goes into `releases/` here, if it isn't there
   already, and `node catalog.mjs` is run.

## Core into `main`

`main` never merges into `core`; changes flow `core` → `main` only, through the bot's PR. When
the bot's PR conflicts, an integration branch of `core` and `main` goes to org `main` (as #375),
and the bot's PR then has nothing left to conflict on.

A fix to `core` for something `main` has also changed touches only lines `main` left alone, and
is checked with `git merge-tree` against `main` before it opens, so the bot's PR stays clean.

## Rules

1. **One branch, one PR, merged from the bottom of its stack up.** Each PR description names
   the PR under it and says to merge that one first.
2. **A `hooks/` branch only ever takes org `core`, or the `hooks/` branch under it.** Never a
   `test/` branch, a `mod/` branch, `core-next`, `core-ahead`, `main-next`, a retired branch or
   another stack.
3. **Before a PR opens**, its branch is 0 behind its org base, or behind only by the PR under
   it, and its diff against its base holds only its own commits.
4. **After a PR merges**, the next branch up takes its org base by a merge, not a rebase, and
   its diff is checked again before anyone is asked to review it.
5. **A mod release opens only once `checkCompat` against org `core` finds nothing missing.**
6. **`catalog.json` gets a version only once it installs on plain org `core`.**
