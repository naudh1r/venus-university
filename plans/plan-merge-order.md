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
first.

| Order | Branch | Tip | Holds |
|---|---|---|---|
| 1 | `hooks/ah-1-night` | `0e6b5e40` | The held late night: `slotInterlude`, `interludePreview`, `openingLook`, the Relax hooks, `hangoutCheck`, `interludeNow`, `slotSettled` with `lateNight`, and `clock()` reading the evening while a night holds |
| 2 | `hooks/ah-2-held-replies` | `0d9bd306` | Held and owed DM replies, `asleepNow`, `textWhileBusy` |
| 3 | `hooks/ah-3-phone` | `ee46e950` | The phone hooks: read receipts, chat lights, status words, the meet-up warnings |

### Mod releases, for org `main`

Each opens only once every core PR it needs has merged. Checked with core's own
`checkCompat` against each branch's hook table:

| Mod | Fork branch | Missing from org `core` today | Opens after |
|---|---|---|---|
| Photo Feature 1.10.0 | `mod/photo-feature-kit-sdxl-anima` (`298a0be6`) | `main:comfyModelFiles`, `readerPictureAction`, `renderer:sendLateText` | #367, #368, and #329 on org `main` |
| Bunnyfeeds 1.1.10 | `mod/bunnyfeeds-kit` (`d2cb414e`) | `renderer:interludeNow` | `hooks/ah-1-night` |
| After Hours 0.7.17 | `mod/after-hours-kit` (`67b39082`) | 21 names across all three | `hooks/ah-1-night`, `ah-2`, `ah-3` |

Bunnyfeeds 1.1.9 and Photo Feature 1.9.1 stay the releases in `catalog.json` until then: both
install on plain org `core`.

### Never a PR

`test/org-main-after-hours` and `test/org-main-after-hours-anima` are playtest builds. They
take merges from everything above; nothing is ever merged out of them.

## Branches

Each branch has one job, and changes flow one way only.

```
org core -> sync/org-core -> core-next ------------> mod/*-kit ------------+ zips
                                 |                     | (Photo changes)   |
org main -> sync/org-main -> main-next -> mod/photo-built-in               |
                                 |                                         |
                                 +-------> test/all <- core-next <---------+
```

| Branch | Job | Takes | Rule |
|---|---|---|---|
| `sync/org-core` | Org `core`, as it is | Org `core` | Fast-forward only. Nothing of ours. |
| `core-next` | Org `core` with every pending core PR | `sync/org-core` and each pending core PR's branch | Merges only. A fix goes on its `hooks/` branch, then is merged in again. Rebuilt from `sync/org-core` when a PR merges or closes. |
| `sync/org-main` | Org `main`, as it is | Org `main` | Fast-forward only. Not the fork's own `main`. |
| `main-next` | Org `main` with every open PR to it, ours and others' | `sync/org-main` and each open `main` PR's branch | Merges only. Rebuilt from `sync/org-main` when a PR merges or closes. |
| `mod/photo-feature-kit`, `mod/bunnyfeeds-kit`, `mod/after-hours-kit`, `mod/emoji-extended-kit` | Where each mod is written: its source of truth | `core-next` | Release zips and `checkCompat` run from here. |
| `mod/photo-built-in` | Photo as org `main` ships it, built in, for Photo's PRs to org `main` | `main-next`, and Photo's changes from `mod/photo-feature-kit` | Never changed first: every Photo change starts on the kit branch. Goes away once Photo installs on org `main`. |
| `test/all` | Playtests | `main-next` and `core-next`; the mods installed as zips from their kit branches | Gives nothing back. Never a PR. |

`core-next` today: `sync/org-core` + `hooks/mods-migrate` (#363 to #366) + `hooks/send-late-text`
(#367, #368) + `fix/grouped-compat-warnings` (#359) + `hooks/ah-3-phone` (the After Hours hooks,
not yet opened).

`main-next` today: `sync/org-main` + #329, #358, #361 and #362.

### Retired

Kept for their history, never merged from or built on again:

- `naudh1r-core`. Its After Hours commits are the copies from before the work was split into
  `hooks/ah-1` to `ah-3`, which replace them. Its kit 0.8.2 work is in org `core` already
  (#343, #344).
- `test/org-main-after-hours`, `test/org-main-after-hours-anima`, `sync/org-dev-main`.
- `mod/photo-feature-kit-sdxl-anima`: Photo's kit branch until `mod/photo-feature-kit` takes
  over its history.

## Order

1. As reviewers get to them: #363 → #364 → #365 → #366, #367 → #368, #359, and #329 on org `main`.
2. Open the After Hours hooks: `ah-1` → `ah-2` → `ah-3`.
3. Once #329, #367 and #368 merge: Photo Feature 1.10.0 to org `main`.
4. Once `ah-1` merges: Bunnyfeeds 1.1.10 to org `main`.
5. Once `ah-1` to `ah-3` merge: After Hours to org `main`.
6. After each release lands on org `main`: its zip goes into `releases/` here and
   `node catalog.mjs` is run.

## Rules

1. **One branch, one PR, merged from the bottom of its stack up.** Each PR description names
   the PR under it and says to merge that one first.
2. **A `hooks/` branch only ever takes org `core`, or the `hooks/` branch under it.** Never a
   `test/` branch, a `mod/` branch, `core-next`, `main-next`, a retired branch or another stack.
3. **Before a PR opens**, its branch is 0 behind org `core`, or behind only by the PR under
   it, and its diff against its base holds only its own commits.
4. **After a PR merges**, the next branch up takes org `core` by a merge, not a rebase, and its
   diff is checked again before anyone is asked to review it.
5. **A mod release opens only once `checkCompat` against org `core` finds nothing missing.**
6. **`catalog.json` gets a version only once it installs on plain org `core`.**
