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

Three branches, each on the one before it. Open as three PRs, each naming the one to merge
first. These are the only After Hours PRs: the mod itself never goes to the org (below).

`ah-1` is needed beyond After Hours: Bunnyfeeds 1.1.10 reads a held night through its
`interludeNow`, so org `main` can't take Bunnyfeeds 1.1.10 until `ah-1` is in org `core`.

| Order | Branch | Tip | Holds |
|---|---|---|---|
| 1 | `hooks/ah-1-night` | `0e6b5e40` | The held late night: `slotInterlude`, `interludePreview`, `openingLook`, the Relax hooks, `hangoutCheck`, `interludeNow`, `slotSettled` with `lateNight`, and `clock()` reading the evening while a night holds |
| 2 | `hooks/ah-2-held-replies` | `0d9bd306` | Held and owed DM replies, `asleepNow`, `textWhileBusy` |
| 3 | `hooks/ah-3-phone` | `ee46e950` | The phone hooks: read receipts, chat lights, status words, the meet-up warnings |

### Mod releases

Each goes out only once every core PR it needs has merged. Checked with core's own
`checkCompat` against each branch's hook table:

| Mod | Fork branch | Missing from org `core` today | Goes out as | After |
|---|---|---|---|---|
| Photo Feature 1.10.0 | `mod/photo-feature-kit` (`aa2a236c`) | `main:comfyModelFiles`, `readerPictureAction`, `renderer:sendLateText` | A PR to org `main`, built in | #367, #368, and #329 on org `main` |
| Bunnyfeeds 1.1.10 | `mod/bunnyfeeds-kit` (`d2cb414e`) | `renderer:interludeNow` | A PR to org `main`, built in | `hooks/ah-1-night` |
| Emoji Extended 1.0.1 | `mod/emoji-extended-kit` (`1ed20f98`) | Nothing | Already out: 1.0.1 is in `releases/` here. Org `main` has 1.0.0 built in, the same code: 1.0.1 only declares Venus University 0.9.2, so it needs no org PR. | - |
| After Hours 0.7.17 | `mod/after-hours-kit` (`67b39082`) | 21 names across all three | **A zip only,** in `releases/` here: no org PR, never built in | `hooks/ah-1-night`, `ah-2`, `ah-3` |

After Hours is for players who want it, installed on its own. No build carries it built in, so
its zip always installs.

Bunnyfeeds 1.1.9 and Photo Feature 1.9.1 stay the releases in `catalog.json` until then: both
install on plain org `core`.

## Branches

Each branch has one job, and changes flow one way only: down this list, never back up.

```
org core -> sync/org-core -> core-next -> core-ahead
                                 |            |
                                 |            +--> mod/bunnyfeeds-kit, mod/after-hours-kit
                                 +--> mod/photo-feature-kit, mod/emoji-extended-kit
                                 |                      | (Photo changes)
org main -> sync/org-main -> main-next -> mod/photo-built-in
                                 |
                                 +--> test/all <- core-ahead, the built-in mods,
                                                  and After Hours' zip installed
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

### The mod kit branches

Where each mod is written: its source of truth. Release zips and `checkCompat` come from here.
Each sits on the lowest base its mod loads on, so a mod's PR can't quietly depend on a hook
nobody has asked the org for.

| Branch | Mod | Base | Why that base |
|---|---|---|---|
| `mod/photo-feature-kit` | Photo Feature 1.10.0 | `core-next` | Needs #367 and #368 |
| `mod/emoji-extended-kit` | Emoji Extended | `core-next` | Needs nothing new |
| `mod/bunnyfeeds-kit` | Bunnyfeeds 1.1.10 | `core-ahead` | Needs `interludeNow` (`ah-1`) |
| `mod/after-hours-kit` | After Hours 0.7.17 | `core-ahead` | Needs `ah-1` to `ah-3` |

`mod/after-hours-kit` is never merged into any branch: merging it would build After Hours in.
Its zip is what goes everywhere else.

- **Contains:** its base and the mod's own commits.
- **Takes:** its base, by merge. Nothing else.
- When a mod needs a hook from `core-ahead`, it moves up to `core-ahead`, and its release
  waits for that hook's PR.

### `mod/photo-built-in`

- **Does:** Photo as org `main` ships it, built in. Photo's PRs to org `main` come from here.
- **Contains:** `main-next` and Photo's changes, carried from `mod/photo-feature-kit`.
- **Takes:** `main-next`, and Photo's changes from its kit branch. Never changed first: every
  Photo change starts on the kit branch.
- **Goes away** once Photo installs on org `main` as a mod.

### `test/all`

- **Does:** playtests: the game as org `main` will ship it, with After Hours added as a player
  would add it.
- **Contains:**
  - `main-next` and `core-ahead`
  - Photo Feature, built in, from `mod/photo-built-in`
  - Bunnyfeeds and Emoji Extended, built in, from their kit branches. Merging a kit branch
    brings only its mod's own commits: its base is already here.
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

### A conflict to expect

#368 (`sendLateText`) makes `deliverContactTexts` answer message ids rather than a count. The
After Hours hooks count with it in two places in `textingLoop.ts`. Whichever of the two reaches
org `core` second needs those calls to read `.length`, as `core-ahead` already does.

## Order

1. As reviewers get to them: #363 → #364 → #365 → #366, #367 → #368, #359, and #329 on org `main`.
2. Open the After Hours hooks: `ah-1` → `ah-2` → `ah-3`.
3. Once #329, #367 and #368 merge: Photo Feature 1.10.0 to org `main`.
4. Once `ah-1` merges: Bunnyfeeds 1.1.10 to org `main`.
5. Once `ah-1` to `ah-3` merge: After Hours' zip into `releases/` here. No org PR.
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
