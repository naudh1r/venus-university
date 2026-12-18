# Plan: what goes to the org, and in what order

Where every open and unopened org PR stands, what each mod release waits on, and the rules that
keep a stack from being merged out of order. Update it as PRs merge.

State as of 2026-12-17. Org `core` is at `99623dd2` (#383) and org `main` at `8a1db8e1` (#373).
`main` doesn't have the latest `core` yet: #386 and #387 bring it.

## Merged since the last update

| PR | To | Held |
|---|---|---|
| #363, #364, #365, #366 | `core` | The install stack: sources, staged installs, the Mods screen, the move-out offer (2026-12-16) |
| #380, #381 | `main` | `core` into `main`: the install stack is in org `main` |
| #382 | `core` | Venus University **0.9.4** |
| #384, #385 | `main` | `core` into `main`: 0.9.4 |
| #383 | `core` | `vxmod`: builds, packs and checks a mod outside the repo |
| #373 | `main` | **Photo Feature 1.10.0**, built in, with the last review fixes (`fd0e408a`) |
| #329 | `main` | Photo: Echo left out of the contact gallery |
| #369 | `main` | Maestro's mods declare VU 0.9.3 |

## Open on org `core`

Others': #336 (maestromods, lore registration).

None of ours. Every hook our mods use is in org `core`.

## Open on org `main`

| PR | By | Note |
|---|---|---|
| #386 | bot | `core` into `main` |
| #387 | owner | `core` into `main`, with the vxmod loader tests kept apart |
| #388 | maestromods | Maestro's mods declare VU 0.9.4 |
| #377 | sav247 | Incoming Texts: regenerate the latest incoming exchange. Changes requested from its author; left out of `main-next` |

None of ours.

### Due now that #329 has merged

`galleryShown()` in `ContactGallery.tsx` still keeps the Gallery tab while Echo is on, with
nothing of Echo's in it. It should read `photosVisible()` alone. It goes in Photo's next PR.

### Sav's Incoming Texts and Photo

Incoming Texts is in `main` only. Its entry in `src/shared/modEntries/incoming-texts.ts` is a
manifest; its code is written into core files: `textingLoop.ts`, `textingPrompt.ts`,
`hangoutClassifierPrompt.ts`, `BunnyboardModal.tsx`, and the `outgoingPhoto` field in `types.ts`.

Photo draws the image the player sent through its own `messageAttachment`, which reads
`outgoingPhoto`. The kit has no `outgoingPhoto`, so Photo can't leave the build until it can read
it through the kit. To agree with sav. Not proposed yet.

## Not opened yet

### Photo Feature 1.12.0 and Bunnyfeeds 1.3.0, for org `main`

1.10.0 and 1.1.11 are the versions on org `main`. Everything built since (1.11.0, 1.11.1, the
audit fixes, the scene-post rework, the caption-rule and outfit fixes, the feed-date fix) is in
these two branches. The versions are fork placeholders. Each org PR bumps the middle digit once from org `main`: Photo
Feature **1.11.0** and Bunnyfeeds **1.2.0**, renumbered when the PRs open.

| Branch | Today | Against org `main` |
|---|---|---|
| `mod/bunnyfeeds-1.3.0` | `60c77a59` | 72 ahead, 130 behind |
| `mod/photo-feature-1.12.0` | `b13a82d8` | 164 ahead, 127 behind. It merges `mod/bunnyfeeds-1.3.0` in, for testing together |

Before each opens:

- it takes org `main` by a merge (after #386 or #387, so it has 0.9.4 and `vxmod`);
- its diff against org `main` holds only its own mod's files. Photo's PR leaves Bunnyfeeds' changes
  out, and Bunnyfeeds' leaves Photo's out;
- Photo's takes the `galleryShown()` change above;
- both decide their `game` (below).

Bunnyfeeds opens first. Photo's PR names it, and says to merge it first if Photo's changes depend on it.

### Standalone mods

They live in **`naudh1r/vx-mods`**, one folder each, built with `vxmod`:

| Mod | Folder | Released | `game` |
|---|---|---|---|
| After Hours | `after-hours/` | 0.7.20, sha256 `5785bc4f…118b` | 0.9.2 |
| Emoji Extended | `emoji-extended/` | 1.0.0, sha256 `f7206e9d…406b` | 0.9.2 |

- **Source of truth:** the folder in vx-mods. Each has `package.json` (version), `src/`,
  `README.md` (its `## <version>` section is the release notes) and `art/` (cover, screenshots).
- **Releasing:** vx-mods' **Release a mod** workflow (Actions; pick the folder). It builds with
  `vxmod` from the `kit` branch of the org repo, refuses a version already released, and publishes
  `<id>-v<version>` under naudh1r's name (`RELEASE_TOKEN`). The build is reproducible: the same
  source gives the same sha256.
- **Listing:** a PR to `venus-extracurriculars/mods` adds or updates the mod's entry in
  `vxsource.json`: the release's zip URL, sha256, size and `vxmod.json`, with the cover and
  screenshots from vx-mods' `art/`. naudh1r opens it. Nothing is listed there yet.
- **To do:** the workflow's `kit` default is still `hooks/vxmod-build`, merged as #383; it becomes
  `core`.
- **To do: 0.9.4.** Both declare `game: '0.9.2'`. Check what the game does with an older `game` on
  0.9.4. If it warns or refuses, release After Hours 0.7.21 and Emoji Extended 1.0.1 with
  `game: '0.9.4'` before they're listed.

### Emoji Extended leaves the build

Emoji Extended is the first built-in mod to move out. Its files leave the build and it is installed
from the list. The game's move-out offer (#366) brings it back for a player who used it.

- **Rehearsed on the fork:** `main-next` `b705344b` removes it from the build. The rehearsal list
  offers it from vx-mods.
- **On the org:** a PR to org `main` removing it, once the org mods list carries it. Not opened.

### The rehearsal

Before anything goes to the org mods list, it's tried against a copy on the fork:

- `rehearsal/org-mods` (`3f132497`): the org mods list as it will be, with After Hours and Emoji
  Extended.
- `main-next` `0c0d469b`: points `APPROVED_MOD_SOURCE` (`src/shared/modSource.ts`) at
  `rehearsal/org-mods/vxsource.json`. Rehearsal only; never in a PR.
- Throwaway: `rehearsal/org-mods-after-hours` (merged as fork PR #30) and
  `rehearsal/org-mods-emoji-extended`, both for naudh1r to delete.

## Branches

Each branch has one job, and changes flow one way only: down this list, never back up.

```
org core -> sync/org-core -> core-next -> core-ahead
org main -> sync/org-main -> main-next
                                 ^
                       open org PRs (#387, #388)
```

**Due now:** every branch below is rebuilt from its `sync/` branch, which is mirrored from the
org again first. A rebuild resets the branch, so it is force-pushed. Its old head is written here
first.

### Heads before the Dec 17 merge rebuild

| Branch | Previous head |
|---|---|
| `sync/org-core` | `7d2f404573e3c9323019e7c5d9cf255b40461b55` |
| `sync/org-main` | `0082c6f5116a9c784ca7b448e991be0a0fd1d6ac` |
| `core-next` | `e3aea175ed5afcf4b0c6e8fcd3466a7fce6dec28` |
| `core-ahead` | `e3aea175ed5afcf4b0c6e8fcd3466a7fce6dec28` |
| `main-next` | `b705344b3f4585ca897071ecc32905a35f88dda6` |

### `sync/org-core`

- **Does:** mirrors org `core`. Org `core` and nothing else.
- **Today:** `99623dd2`, fast-forwarded to org `core`.

### `sync/org-main`

- **Does:** mirrors org `main`. The fork's own `main` is a different branch and stays untouched.
- **Today:** `8a1db8e1`, fast-forwarded to org `main`.

### `core-next`

- **Does:** org `core` as it will be once every open core PR merges.
- **Today:** `99623dd2`.
- **Rebuilt as:** `sync/org-core`. No open core PR of ours; #336 is left out.

### `core-ahead`

- **Does:** `core-next` plus hook branches not opened yet.
- **Today:** `99623dd2`. **Rebuilt as:** `core-next`. No unopened hook branch.

### `main-next`

- **Does:** org `main` as it will be once every open PR to it merges. **What naudh1r plays and
  tests.**
- **Today:** `494e3922`, with #387 and #388 applied in that order.
- **Before the rebuild:** `b705344b`, 9 behind org `main`. It carried 1.12.0, 1.3.0, the rehearsal
  address (`0c0d469b`) and the Emoji move-out (`b705344b`); those commits stay reachable by hash.
- **Rebuilt as:** `sync/org-main`, with #387 and #388 merged in. #386 brings the same `core` as #387;
  #377 stays out.
- **Added back when needed:** the rehearsal address (one line in `src/shared/modSource.ts`), before
  the next rehearsal. Photo 1.12.0 and Bunnyfeeds 1.3.0 are tested on their own branches.
- **When an org PR merges or closes:** rebuilt the same way, with what is still open.

`main-ahead` is retired: `main-next` does its job.

### The mod kit branches: each mod's source of truth

Where Photo Feature and Bunnyfeeds are written. Each holds `core-next` and the mod's own files,
nothing else of core, so the mod is checked against the kit alone: `checkCompat` and its zip come
from here. A change is made here first, then carried to the mod's PR branch for org `main`.

| Branch | Mod | Base | Today |
|---|---|---|---|
| `mod/photo-feature-kit` | Photo Feature | `core-next` | `d60dba06`, at 1.12.0 |
| `mod/bunnyfeeds-kit` | Bunnyfeeds | `core-next` | `3f9e0b32`, at 1.3.0 |

- **Due now:** each takes the new `core-next` by a merge, then the mod's own files as they are on
  its PR branch: Photo 1.12.0 from `mod/photo-feature-1.12.0`, Bunnyfeeds 1.3.0 from
  `mod/bunnyfeeds-1.3.0`. They are carried as files, not by merging the PR branch, which carries
  org `main`.
- **What it can't carry:** the PR branch keeps Photo's bubble for an image the player sent, which
  reads `outgoingPhoto`. The kit has no `outgoingPhoto`, so the kit branch draws it as text, as
  1.10.0's did.
- **Its zip:** built from the kit branch with `vxbuild.mjs` (`node vxbuild.mjs <repo> <id> <out>`),
  then put in `releases/` here, for testing in a build with the mod removed. It isn't listed
  anywhere: a built-in mod's zip can't be installed while the build carries it
  (`MOD_INSTALL_BUILT_IN`).
- **Contains:** its base and the mod's own files. **Core tests it may change:** where one assumes no
  mod is built in, so it holds with one.
- **Takes:** `core-next` by merge, and the mod's files from its PR branch. Never force-pushed.

### The mod PR branches, for org `main`

| Branch | Mod | PR | Today |
|---|---|---|---|
| `mod/bunnyfeeds-1.3.0` | Bunnyfeeds 1.3.0 | Not opened | `60c77a59` |
| `mod/photo-feature-1.12.0` | Photo Feature 1.12.0 | Not opened | `b13a82d8` |

- **Contains:** org `main` and the mod's own files: the globs of its `MOD_FILES` entry, its two
  entries, its docs and its tests, and that `MOD_FILES` entry.
- **Takes:** org `main` by a merge, never a rebase.

### Retired

Kept for their history; never merged from or built on again:

- **In org `main` as #373:** `mod/photo-feature-1.10.0`, `photo/1.10.0`, `fix/photo-1.10.0-review`.
- **In 1.12.0 / 1.3.0:** `mod/photo-feature-1.11.0`, `mod/bunnyfeeds-1.2.0`, `fix/photo-audit`,
  `rework/scene-post`.
- **Replaced by vx-mods:** `mod/after-hours-kit`, `mod/emoji-extended-kit`.
- **In org `core` since earlier:** `hooks/mod-sources`, `hooks/mod-install`, `hooks/mods-screen`,
  `hooks/mods-migrate`, `hooks/vxmod-build`, `integrate/core-2026-12-16`.
- **Playtests are on `main-next`:** `test/all` (`098d61e2`), `main-ahead` (`e70a9113`).
- **From before:** `hooks/ah-1-night`, `hooks/ah-2-held-replies`, `hooks/ah-3-phone`,
  `hooks/after-hours`, `hooks/photo-model-files`, `hooks/send-late-text`,
  `fix/grouped-compat-warnings`, `fix/held-reply-late-clock`, `integrate/core-main-2026-12-11`,
  `naudh1r-core`, `test/org-main-after-hours`, `test/org-main-after-hours-anima`,
  `sync/org-dev-main`, `mod/photo-feature-kit-sdxl-anima`, `mod/bunnyfeeds-1.1.10`,
  `fix/held-night-mod-save-core`, `fix/held-night-mod-save`.

### This branch's old files

`releases/` and `vxbuild.mjs` stay, for Photo's and Bunnyfeeds' zips built from their kit branches
(above). After Hours' and Emoji Extended's zips are released from vx-mods now; theirs in
`releases/` are history. `catalog.json`, `catalog.mjs` and the `test-vxsource*.json` lists were the
hand-built list. The rehearsal list (`rehearsal/org-mods`) and the org mods list replace them; they
are kept for history.

## Order

1. Rebuild the branches above, bottom up: `sync/` first.
2. The kit branches catch up to Photo 1.12.0 and Bunnyfeeds 1.3.0, and their zips go in
   `releases/`.
3. **Declare 0.9.4,** once Codex's rebuild is done: our built-in mods on org `main` (Photo Feature,
   Bunnyfeeds, Emoji Extended) declare `game: '0.9.2'`. One PR to org `main`, like Maestro's #388
   (`>=0.9.2 <=0.9.4`, nothing else changed), tested on `main-next`. The 1.12.0 and 1.3.0 branches
   and the kit branches take the same `game`.
4. vx-mods: `kit` default to `core`; settle 0.9.4, and release After Hours 0.7.21 and Emoji
   Extended 1.0.1 if needed.
5. Rehearse on the fork: install After Hours from Browse, and Emoji Extended from the move-out
   offer.
6. Org mods list: naudh1r's PR with After Hours and Emoji Extended.
7. Org `main`: Bunnyfeeds 1.3.0, then Photo 1.12.0 (with `galleryShown()`), each with its own
   changes only.
8. Org `main`: Emoji Extended leaves the build, after step 6.

## Core into `main`

`main` never merges into `core`; changes flow `core` → `main` only, through the bot's PR. When
the bot's PR conflicts, an integration branch of `core` and `main` goes to org `main` (as #375
and #381), and the bot's PR then has nothing left to conflict on.

A fix to `core` for something `main` has also changed touches only lines `main` left alone, and
is checked with `git merge-tree` against `main` before it opens, so the bot's PR stays clean.

## Rules

1. **One branch, one PR, merged from the bottom of its stack up.** Each PR description names the PR
   under it and says to merge that one first.
2. **A `hooks/` branch only ever takes org `core`, or the `hooks/` branch under it.**
3. **Before a PR opens,** its branch is 0 behind its org base, or behind only by the PR under it,
   and its diff against its base holds only its own commits.
4. **After a PR merges,** the next branch up takes its org base by a merge, not a rebase.
5. **A branch that is a PR's content is never rebased or force-pushed.** The `sync/`, `-next` and
   `-ahead` branches are rebuilt, which is a force-push, with the old head written here first.
6. **A standalone mod is listed only once its release passes `vxmod check`** on org `core`, and has
   been installed from the fork's rehearsal list.
