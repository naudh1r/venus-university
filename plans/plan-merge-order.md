# Plan: what goes to the org, and in what order

Where every open and unopened org PR stands, what each mod release waits on, and the rules that
keep a stack from being merged out of order. Update it as PRs merge.

State as of 2026-12-07. Org `core` is at `49d62e27`.

## Open on org `core`

| PR | Branch | Sits on | Merge |
|---|---|---|---|
| #363 | `hooks/mod-sources` | `core` | 1st of the install stack |
| #364 | `hooks/mod-install` | #363 | 2nd |
| #365 | `hooks/mods-screen` | #364 | 3rd |
| #366 | `hooks/mods-migrate` | #365 | 4th |
| #367 | `hooks/photo-model-files` | `core` | 1st of the photo stack |
| #368 | `hooks/send-late-text` | #367 | 2nd |
| #359 | `fix/grouped-compat-warnings` | `core` | any time |

The install stack and the photo stack don't depend on each other.

## Open on org `main`

| PR | Branch | Note |
|---|---|---|
| #329 | `mod/photo-gallery-no-echo` | Photo Feature: leave Echo out of the contact gallery. Still needed: org `main` has `EchoPanel` in the gallery. An attempt to carry it with the ComfyUI PPM work was turned down, so it stays its own PR. |

Photo Feature 1.10.0 already leaves `EchoPanel` out of the gallery, the same change as #329.
#329 merges first; the 1.10.0 PR then shows no Echo change of its own. If 1.10.0 were opened
first, it would carry #329's change with it, which is what was turned down before.

Until #329 merges, Photo on org `main` is not kit-only: its gallery imports `EchoPanel` from
core. So org `main` can't be tested with Photo as an installed mod; playtests that need the
installable Photo run on the `test/` branches.

### Sav's Incoming Texts and Photo

Sav's open PRs, #358 (declares VU 0.9.2) and #361 (says "their" instead of "her" in the
composer note), don't touch Photo.

Sav's image sending, already merged on org `main` (`b5f6b30f`, "Add outgoing photo messages to
Bunnyboard"), reaches into Photo:

| Part | Where on org `main` | In Photo 1.10.0 |
|---|---|---|
| `import-chat-photo` and `drop`, `importChatPhoto` | Photo's `photoIpc.ts`, `localPhotoService.ts` | Kept, in `006fd31b` |
| Drawing the image the player sent, in the thread | Photo's `messageAttachment` (`MessagePhotoAttachment` in `PhotoBubble.tsx`) | Not kept |
| The composer, texting prompt, classifier and the `outgoingPhoto` field | Core files on `main` only, never in org `core` | The kit has no `outgoingPhoto` |

With Photo off, nothing of it is drawn: the attach option hides, sending stops, and an image
already sent shows as its text alone. With Photo 1.10.0 installed in place of the built-in one,
sending would work but the sent image would not be drawn. Before that swap, Photo needs a way to
read `outgoingPhoto` through the kit, so its `messageAttachment` can draw it again. To agree with
sav.

## Not opened yet

### After Hours core hooks, for org `core`

Three branches, each on the one before it, and `hooks/after-hours`, which holds all three. These
are the only After Hours PRs: the mod itself never goes to the org (below).

Open them either way, decided when opening:

- **Three PRs,** from the three branches, one at a time: each opens against org `core` once the
  one before it merges, so each shows only its own hook.
- **One PR,** from `hooks/after-hours` against org `core`: one review instead of three, since
  only After Hours uses `ah-2` and `ah-3`. Bunnyfeeds 1.1.10 then waits for the whole PR.

`ah-1` is needed beyond After Hours: Bunnyfeeds 1.1.10 reads a held night through its
`interludeNow`, so org `main` can't take Bunnyfeeds 1.1.10 until `ah-1` is in org `core`.

| Order | Branch | Tip | Holds |
|---|---|---|---|
| 1 | `hooks/ah-1-night` | `0e6b5e40` | The held late night: `slotInterlude`, `interludePreview`, `openingLook`, the Relax hooks, `hangoutCheck`, `interludeNow`, `slotSettled` with `lateNight`, and `clock()` reading the evening while a night holds |
| 2 | `hooks/ah-2-held-replies` | `0d9bd306` | Held and owed DM replies, `asleepNow`, `textWhileBusy` |
| 3 | `hooks/ah-3-phone` | `ee46e950` | The phone hooks: read receipts, chat lights, status words, the meet-up warnings |
| All | `hooks/after-hours` | `ee46e950` | `ah-1` to `ah-3`, for the one-PR way. Same commit as `ah-3`: a name that says what the PR holds. |

`hooks/after-hours` follows `ah-3`: a fix to a hook goes on its own branch, merges up the stack,
and `hooks/after-hours` merges `ah-3`. Once the hooks are opened one way, the other way's
branches are retired.

### Mod releases

Each goes out only once every core PR it needs has merged. Checked with core's own
`checkCompat` against each branch's hook table:

| Mod | Fork branch | Missing from org `core` today | Goes out as | After |
|---|---|---|---|---|
| Photo Feature 1.10.0 | `mod/photo-feature-kit` (`aa2a236c`) | `main:comfyModelFiles`, `readerPictureAction`, `renderer:sendLateText` | A PR to org `main`, built in | #367, #368, and #329 on org `main` |
| Bunnyfeeds 1.1.10 | `mod/bunnyfeeds-kit` (`d2cb414e`) | `renderer:interludeNow` | A PR to org `main`, built in | `hooks/ah-1-night` |
| Emoji Extended 1.0.0 | `mod/emoji-extended-kit` (`7c2dd0d1`) | Nothing | Already out: the 1.0.0 zip in `releases/` here is the code org `main` has built in. Needs no org PR. | - |
| After Hours 0.7.17 | `mod/after-hours-kit` (`67b39082`) | 21 names across all three | **A zip only,** in `releases/` here: no org PR, never built in | `hooks/ah-1-night`, `ah-2`, `ah-3` |

After Hours is for players who want it, installed on its own. No build carries it built in, so
its zip always installs.

Bunnyfeeds 1.1.9 and Photo Feature 1.9.1 stay the releases in `catalog.json` until then: both
install on plain org `core`.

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
                         mod/photo-feature-1.10.0, mod/bunnyfeeds-1.1.10    After Hours' zip)
```

### `sync/org-core`

- **Does:** mirrors org `core`.
- **Contains:** org `core` and nothing else. Today `49d62e27`.
- **Takes:** org `core`, fast-forward only. Never a commit of ours.

### `sync/org-main`

- **Does:** mirrors org `main`. The fork's own `main` is a different branch and stays untouched.
- **Contains:** org `main` and nothing else. Today `a39f3489`.
- **Takes:** org `main`, fast-forward only. Never a commit of ours.

### `core-next`

- **Does:** org `core` as it will be once every opened core PR merges. The base for mods that
  need nothing unopened.
- **Contains,** today `c60e7898`:
  - `sync/org-core`
  - `hooks/mods-migrate`: #363 to #366, the install plan
  - `hooks/send-late-text`: #367 `comfyModelFiles` and `readerPictureAction`, #368 `sendLateText`
  - `fix/grouped-compat-warnings`: #359
- **Takes:** `sync/org-core`, and the branch of each opened core PR. Merges only: a fix goes on
  its PR's branch, then is merged in again.
- **When a PR merges or closes:** rebuilt from `sync/org-core` with the PRs still open.

### `core-ahead`

- **Does:** `core-next` with the hook branches not opened as PRs yet. The base for mods that
  need them, and for playtests.
- **Contains,** today `bec902da`:
  - `core-next`
  - `hooks/ah-3-phone`, which holds `ah-1-night` and `ah-2-held-replies`: the After Hours hooks
- **Takes:** `core-next`, and each unopened hook branch. Merges only.
- **When a hook branch is opened as a PR:** it moves down into `core-next`, and this branch is
  rebuilt from `core-next` with what is still unopened.

### `main-next`

- **Does:** org `main` as it will be once every open PR to it merges, ours and others'.
- **Contains:** `sync/org-main` with #329 (Photo: leave Echo out of the gallery), #358 and #361
  (sav's Incoming Texts) and #362 (maestromods' Hare & Quill comment recall).
- **Takes:** `sync/org-main`, and each open `main` PR's branch. Merges only.
- **When a PR merges or closes:** rebuilt from `sync/org-main` with the PRs still open.

### `main-ahead`

- **Does:** `main-next` with the `main` PR branches not opened yet. Like `core-ahead`, for `main`.
- **Contains:**
  - `main-next`
  - `mod/photo-feature-1.10.0`
  - `mod/bunnyfeeds-1.1.10`
- **Takes:** `main-next`, and each unopened `main` PR branch. Merges only.
- **When a PR branch is opened to the org:** it moves down into `main-next`, and this branch is
  rebuilt from `main-next` with what is still unopened.
- **Alone, it does not typecheck:** Photo 1.10.0 needs `comfyModelFiles` (#367) and Bunnyfeeds
  1.1.10 needs `interludeNow` (`ah-1`), which org `main` has only once core is synced in. Test
  Photo merged with `core-next`, Bunnyfeeds on its kit branch, or both in `test/all`.

### The mod kit branches

Where each mod is written: its source of truth. Release zips and `checkCompat` come from here.
Each sits on the lowest base its mod loads on, so a mod's PR can't quietly depend on a hook
nobody has asked the org for.

| Branch | Mod | Base | Why that base | Today |
|---|---|---|---|---|
| `mod/photo-feature-kit` | Photo Feature 1.10.0 | `core-next` | Needs #367 and #368 | `552d9e1d` |
| `mod/emoji-extended-kit` | Emoji Extended | `core-next` | Needs nothing new | `c01ed712` |
| `mod/bunnyfeeds-kit` | Bunnyfeeds 1.1.10 | `core-ahead` | Needs `interludeNow` (`ah-1`) | `529bd9ab` |
| `mod/after-hours-kit` | After Hours 0.7.17 | `core-ahead` | Needs `ah-1` to `ah-3` | `be39d591` |

`mod/after-hours-kit` is never merged into any branch: merging it would build After Hours in.
Its zip is what goes everywhere else.

- **Contains:** its base and the mod's own files, and nothing else of core. The kits came off the
  retired `naudh1r-core` by merging their base in and setting every file the mod doesn't own back
  to the base's: its prototype mod browser stays only in history. Each zip built from a kit then
  was byte for byte the one built before.
- **Core tests it may change:** where a core test assumes no mod is built in (the mod lists, and
  the `unversionedSeen` stub once mods are on), so it holds with one.
- **Takes:** its base, by merge. Nothing else.
- When a mod needs a hook from `core-ahead`, it moves up to `core-ahead`, and its release
  waits for that hook's PR.

### The mod PR branches, for org `main`

A built-in mod's PR to org `main`: its own files only, carried from its kit branch, never
changed here first. Each stays unopened, in `main-ahead`, until what it needs is in org `main`.

| Branch | Mod | Sits on | Opens once | Today |
|---|---|---|---|---|
| `mod/photo-feature-1.10.0` | Photo Feature 1.10.0 | #329 (`mod/photo-gallery-no-echo`) | #329, #367 and #368 are merged | `3a95948b` |
| `mod/bunnyfeeds-1.1.10` | Bunnyfeeds 1.1.10, over org `main`'s 1.1.7 | `sync/org-main` | `ah-1`, or `hooks/after-hours`, is merged into org `core` | `bad4bff0` |

- **Contains:** org `main`, the PR under it if any, and the mod's own files: the globs of its
  `MOD_FILES` entry, its two entries, its docs and its tests, and that `MOD_FILES` entry.
- **What stays as org `main` has it,** where the kit branch can't carry it: Photo keeps the bubble
  that draws an image the reader sent through Incoming Texts, which reads `outgoingPhoto`, a
  field only org `main` has. And org `main`'s own tests of the mod stay.
- **Before it opens,** it passes typecheck and the tests on `main-next` + `core-next`.

### Rehearsal PRs on the fork

Before an org PR opens, the same branch can be opened as a PR on the fork, to read its diff as a
reviewer would. A rehearsal is never merged, and is closed when the org PR opens. GitHub can't
move a PR to another repository: the org PR is a new one, from the same branch.

| Head | Base on the fork | Shows |
|---|---|---|
| `mod/photo-feature-1.10.0` | `main-next` | Photo only: #329 is already in `main-next`. Fork #4 |
| `mod/bunnyfeeds-1.1.10` | `main-next` | Bunnyfeeds only. Fork #6 |
| `hooks/ah-1-night` | `core-next` | `ah-1` only: fork #1. GitHub marks it unmergeable over the kit CHANGELOG and API reports, which `core-next`'s PRs add to at the same lines. Against org `core` it is clean. |
| `hooks/ah-2-held-replies` | `hooks/ah-1-night` | `ah-2` only: fork #2 |
| `hooks/ah-3-phone` | `hooks/ah-2-held-replies` | `ah-3` only: fork #3 |
| `hooks/after-hours` | `sync/org-core` | `ah-1` to `ah-3` as one PR, exactly as org `core` will see it: fork #5 |

### `test/all`

- **Does:** playtests: the game as org `main` will ship it, with After Hours added as a player
  would add it.
- **Contains:**
  - `main-ahead` and `core-ahead`: with them, Photo Feature and Bunnyfeeds built in, from their
    PR branches
  - Emoji Extended, built in, from its kit branch. Merging a kit branch brings only its mod's
    own commits: its base is already here.
- **Installed on it:** After Hours, as the zip built from `mod/after-hours-kit`. That also tests
  the zip itself: its install, `checkCompat` and the kit boundary.
- **Takes:** everything above. **Gives nothing back,** and is never a PR. A fix goes on the mod's
  kit branch, then is merged in again.

A built-in mod can't be installed over: the Mods screen shows it as part of the build, and the
installer refuses its zip (`MOD_INSTALL_BUILT_IN`). So a built-in mod is tested built in, until its
entry in `src/shared/modEntries/` is removed.

### PR branches

`hooks/*` (core PRs, opened or not), `fix/*` and `mod/*` branches named in a PR are each one PR's
content. They take only org `core` or `main`, or the branch under them in their stack.

### Retired

Kept for their history, never merged from or built on again:

- `naudh1r-core`. Its After Hours commits are the copies from before the work was split into
  `hooks/ah-1` to `ah-3`, which replace them. Its kit 0.8.2 work is in org `core` already
  (#343, #344).
- `test/org-main-after-hours`, `test/org-main-after-hours-anima`, `sync/org-dev-main`.
- `mod/photo-feature-kit-sdxl-anima`. Its history is in `mod/photo-feature-kit`.
- `mod/photo-built-in`, planned and never made: the mod PR branches and `main-ahead` do its job.

### A conflict to expect

#368 (`sendLateText`) makes `deliverContactTexts` answer message ids rather than a count. The
After Hours hooks count with it in two places in `textingLoop.ts`. Whichever of the two reaches
org `core` second needs those calls to read `.length`, as `core-ahead` already does.

## Order

1. As reviewers get to them: #363 → #364 → #365 → #366, #367 → #368, #359, and #329 on org `main`.
2. Open the After Hours hooks: `ah-1` → `ah-2` → `ah-3`, or `hooks/after-hours` as one PR.
3. Once #329, #367 and #368 merge: Photo Feature 1.10.0 to org `main`.
4. Once `ah-1` merges, or `hooks/after-hours`: Bunnyfeeds 1.1.10 to org `main`.
5. Once `ah-1` to `ah-3` merge, or `hooks/after-hours`: After Hours' zip into `releases/` here. No org PR.
6. After each release lands on org `main`: its zip goes into `releases/` here and
   `node catalog.mjs` is run.

## Rules

1. **One branch, one PR, merged from the bottom of its stack up.** Each PR description names
   the PR under it and says to merge that one first.
2. **A `hooks/` branch only ever takes org `core`, or the `hooks/` branch under it.** Never a
   `test/` branch, a `mod/` branch, `core-next`, `core-ahead`, `main-next`, a retired branch or
   another stack.
3. **Before a PR opens**, its branch is 0 behind org `core`, or behind only by the PR under
   it, and its diff against its base holds only its own commits.
4. **After a PR merges**, the next branch up takes org `core` by a merge, not a rebase, and its
   diff is checked again before anyone is asked to review it.
5. **A mod release opens only once `checkCompat` against org `core` finds nothing missing.**
6. **`catalog.json` gets a version only once it installs on plain org `core`.**
