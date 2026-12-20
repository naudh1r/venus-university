# Plan: what goes to the org, and in what order

Where every open and unopened org PR stands, what each mod release waits on, and the rules that
keep a stack from being merged out of order. Update it as PRs merge.

State as of 2026-12-20. Org `core` is at `99623dd2` (#383) and org `main` at `9230e74b` (#391).
`main` has the latest `core`.

## Merged since the last update

| PR | To | Held |
|---|---|---|
| #386, #387 | `main` | `core` into `main`: 0.9.4 and `vxmod` are in org `main` |
| #391 | `main` | naudh1r's built-in mods declare VU 0.9.4: Photo Feature, Bunnyfeeds, Emoji Extended, Darts (`>=0.9.2 <=0.9.4`) |

## Open on org `core`

Others': #336 (maestromods, lore registration).

None of ours. Every hook our mods use is in org `core`.

## Open on org `main`

| PR | By | Note |
|---|---|---|
| #392 | naudh1r | **Photo Feature 1.11.0**, from `mod/photo-feature-1.11.0` |
| #393 | naudh1r | **Bunnyfeeds 1.2.0**, from `mod/bunnyfeeds-1.2.0` |
| #388 | maestromods | Maestro's mods declare VU 0.9.4 |
| #389 | SharpDifference | Prompt Studio: the scene's reply rules as a protected game part |
| #390 | morrowkiln | Mini-games and the morrowkiln packs declare VU 0.9.4 |
| #377 | sav247 | Incoming Texts: regenerate the latest incoming exchange. Changes requested from its author; left out of `main-next` |

#392 and #393 are each 0 behind org `main`, hold only their own mod's files, and merge cleanly in
either order. Bunnyfeeds' posts about you take their picture from Photo 1.11.0; with an older
Photo they come in words, so nothing breaks whichever lands first.

### Sav's Incoming Texts and Photo

Incoming Texts is in `main` only. Its entry in `src/shared/modEntries/incoming-texts.ts` is a
manifest; its code is written into core files: `textingLoop.ts`, `textingPrompt.ts`,
`hangoutClassifierPrompt.ts`, `BunnyboardModal.tsx`, and the `outgoingPhoto` field in `types.ts`.

Photo draws the image the player sent through its own `messageAttachment`, which reads
`outgoingPhoto`. The kit has no `outgoingPhoto`, so Photo can't leave the build until it can read
it through the kit. To agree with sav. Not proposed yet.

## Open on the org mods list

| PR | Note |
|---|---|
| mods#1 | **After Hours 0.7.21**, the first entry on the list. Waits on one org member who isn't naudh1r to review it, add `approved` (`by`, `pr: 1`, `at`) to the release on the PR branch `add/after-hours-0.7.21`, and merge |

The entry was checked with the game's `parseSource`, and its manifest, sha256 and size against the
released zip.

## Standalone mods

They live in **`naudh1r/vx-mods`**, one folder each on its `main`, built with `vxmod`:

| Mod | Source of truth | Released | `game` | On the org mods list |
|---|---|---|---|---|
| After Hours | vx-mods `main`, `after-hours/` | 0.7.21, sha256 `cda795a6…8a79`, 12,326 bytes | `>=0.9.2 <=0.9.4` | mods#1, open |
| Emoji Extended | vx-mods `main`, `emoji-extended/` | 1.0.0, sha256 `f7206e9d…406b` | 0.9.2 | Not yet; still built into org `main` |

- **Source of truth:** the mod's folder on vx-mods `main`. Each has `package.json` (version),
  `src/`, `README.md` (its `## <version>` section is the release notes) and `art/` (cover,
  screenshots). A change is made there and nowhere else. The mod's tests aren't there: they live
  on its mirror on the fork (below), where they run against the whole game.
- **Releasing:** vx-mods' **Release a mod** workflow (Actions; pick the folder). It builds with
  `vxmod` from the `kit` branch of the org repo, refuses a version already released, and publishes
  `<id>-v<version>` under naudh1r's name (`RELEASE_TOKEN`). The build is reproducible: the same
  source gives the same sha256. Each release also adds itself to vx-mods' own `vxsource.json`.
- **vx-mods' own list:** `vxsource.json` at the root of vx-mods lists every After Hours release
  (0.7.20, 0.7.21). It leaves Emoji Extended out while the build carries it. Adding
  `https://github.com/naudh1r/vx-mods` as a source in Mods gets new releases before they are
  listed, unreviewed. An install follows the source it came from: one from the approved list
  can't be replaced from vx-mods, or the other way round; remove it first to switch.
- **Listing:** a PR to `venus-extracurriculars/mods` adds the release to the mod's entry in
  `vxsource.json`: zip URL, sha256, size, `vxmod.json` whole and `changes`, with the cover and
  screenshots from vx-mods' `art/`. naudh1r opens it; another org member approves and merges.
  A listed release's zip is never replaced: a fix is a new version and a new entry.
- **To do:** the workflow's `kit` default is still `hooks/vxmod-build`, merged as #383; it becomes
  `core`.
- **To do:** Emoji Extended 1.0.1 declaring `>=0.9.2 <=0.9.4`, before it is listed.

### Emoji Extended leaves the build

Emoji Extended is the first built-in mod to move out. Its files leave the build and it is installed
from the list. The game's move-out offer (#366) brings it back for a player who used it.

- **The list entry first,** as the list's REVIEWING.md asks of a mod that used to come with the
  game: `bundledIn` (the last Venus Extracurriculars version that included it), a `normalize`
  that brings over its old save data, the `defaultOn` it had in the game, and an old save opened
  with it.
- **Then on the org:** a PR to org `main` removing it from the build. Not opened.
- **Rehearsed on the fork before:** `b705344b` (an old `main-next` head, still reachable) removed it
  from the build, and the rehearsal list offered it from vx-mods.

### The rehearsal

A release can be tried against a copy of the org mods list on the fork first:

- `rehearsal/org-mods` (`3f132497`): the list with After Hours 0.7.20 and Emoji Extended 1.0.0.
  Stale: After Hours is at 0.7.21.
- To rehearse: point `APPROVED_MOD_SOURCE` (`src/shared/modSource.ts`) on `main-next` at
  `rehearsal/org-mods/vxsource.json`, as `0c0d469b` did, and take it out again after. Never in a
  PR. `main-next` points at the org list today.
- Throwaway, for naudh1r to delete: `rehearsal/org-mods-after-hours` (merged as fork PR #30),
  `rehearsal/org-mods-emoji-extended`.

## Branches

Each branch has one job, and changes flow one way only: down this list, never back up.

```
org core -> sync/org-core -> core-next -> core-ahead
org main -> sync/org-main -> main-next
                                 ^
          open org PRs (#388, #389, #390, #392, #393)

vx-mods main (after-hours/, emoji-extended/) -> release -> vx-mods vxsource.json
          |                                             -> org mods list, by PR
          v
core-next + the mod's files -> mod/after-hours-kit, mod/emoji-extended-kit (mirrors, with tests)
```

### `sync/org-core`

- **Does:** mirrors org `core`. Org `core` and nothing else.
- **Today:** `99623dd2`, equal to org `core`.

### `sync/org-main`

- **Does:** mirrors org `main`. The fork's own `main` is a different branch and stays untouched.
- **Today:** `8a1db8e1`, 8 behind org `main`. **Due:** fast-forward to `9230e74b`.

### `core-next`

- **Does:** org `core` as it will be once every open core PR of ours merges.
- **Today:** `99623dd2`, equal to org `core`. No open core PR of ours; #336 is left out.

### `core-ahead`

- **Does:** `core-next` plus hook branches not opened yet.
- **Today:** `99623dd2`. No unopened hook branch.

### `main-next`

- **Does:** org `main` as it will be once every open PR to it merges. **What naudh1r plays and
  tests.**
- **Today:** `0dda4906`, 0 behind org `main`: org `main` (#391 included) with #388, #389, #390,
  #392 and #393 merged in. #377 stays out.
- **Takes:** org `main` and the open PRs, by merge. A change to Photo or Bunnyfeeds is made on its
  PR branch and merged in from there.
- **When an org PR merges or closes:** if what's left still merges cleanly, it takes org `main`.
  Otherwise it is rebuilt from `sync/org-main` with what is still open, force-pushed, with its old
  head written here first.

`main-ahead` is retired: `main-next` does its job.

### The standalone mods' mirrors: where their tests run

Each holds `core-next` and one vx-mods mod's files at their paths in the repo, plus that mod's
tests. A mod's tests need the whole game around them, which a vx-mods folder doesn't have.

| Branch | Mod | Mirrors | Today |
|---|---|---|---|
| `mod/after-hours-kit` | After Hours | vx-mods `main` `b5a6c31`, 0.7.21 | `737200d0` |
| `mod/emoji-extended-kit` | Emoji Extended | vx-mods `main` `b5a6c31`, 1.0.0 | `b1f3502c` |

- **One way only:** vx-mods → mirror. A change is made in vx-mods and copied here; nothing is
  written here first except the tests, which live only here.
- **How a file maps:** After Hours' `src/afterHours.tsx` → `src/renderer/mods/afterHours.tsx`,
  `src/shared/*` → `src/shared/`, `src/AfterHours.css` → `src/renderer/vu_styles/`, `src/mod.ts` →
  `src/shared/modEntries/after-hours.ts`. Emoji Extended's components → `src/renderer/components/`,
  `emojiPrefs.ts` → `src/renderer/stores/`, its CSS → `src/renderer/vu_styles/`, `src/renderer.ts` →
  `src/renderer/modEntries/emoji-extended.ts`. Only the relative imports change on the way. The
  `README.md` becomes `docs/mods/<id>.md`.
- **Its tests:** `test/afterHours.test.ts`, `test/emojiText.test.ts`, and the kit's isolation tests
  with the mod's `MOD_FILES` entry (`test/kit/modFiles.ts`). Four core tests that list the build's
  mods (`enterGame`, `replayStay`, `mods/devFolderReload`, `mods/installedMods`) are taken as org
  `main` has them, so they hold with a mod built in. Everything else passes but the Linux-only
  `mainServices` test.
- **Catching up:** after each vx-mods change, and when `core-next` moves: `core-next` by merge
  (core files taken as `core-next` has them), then the mod's files from vx-mods. Never
  force-pushed.
- **Before a release:** the mirror is caught up and its tests pass. mods#1's reviewer can run After
  Hours' there.

### The mod kit branches: Photo's and Bunnyfeeds' kit check

Where Photo Feature and Bunnyfeeds are checked against the kit alone. Each holds `core-next` and
the mod's own files, nothing else of core: `checkCompat` and its zip come from here.

| Branch | Mod | Base | Today |
|---|---|---|---|
| `mod/photo-feature-kit` | Photo Feature | `core-next` | `d60dba06`, with 1.12.0's files |
| `mod/bunnyfeeds-kit` | Bunnyfeeds | `core-next` | `3f9e0b32`, with 1.3.0's files |

- **Due now:** each takes the mod's files as they are on its PR branch, `mod/photo-feature-1.11.0`
  and `mod/bunnyfeeds-1.2.0`, and their versions. Those have moved on since 1.12.0 and 1.3.0:
  comments sent one by one, the mirror-selfie phone, Anima model help in Configure photos. They
  are carried as files, not by merging the PR branch, which carries org `main`. The base is
  current.
- **What it can't carry:** the PR branch keeps Photo's bubble for an image the player sent, which
  reads `outgoingPhoto`. The kit has no `outgoingPhoto`, so the kit branch draws it as text, as
  1.10.0's did.
- **Its zip:** built from the kit branch with `vxbuild.mjs` (`node vxbuild.mjs <repo> <id> <out>`),
  then put in `releases/` here, for testing in a build with the mod removed. It isn't listed
  anywhere: a built-in mod's zip can't be installed while the build carries it
  (`MOD_INSTALL_BUILT_IN`). `releases/` holds 1.12.0's and 1.3.0's today.
- **Core tests it may change:** where one assumes no mod is built in, so it holds with one.
- **Takes:** `core-next` by merge, and the mod's files from its PR branch. Never force-pushed.

### The mod PR branches, for org `main`

Photo's and Bunnyfeeds' source of truth while they are built in: a change is made here first.

| Branch | Mod | PR | Today |
|---|---|---|---|
| `mod/photo-feature-1.11.0` | Photo Feature 1.11.0 | #392 | `c7cb8a1b` |
| `mod/bunnyfeeds-1.2.0` | Bunnyfeeds 1.2.0 | #393 | `6b3e4ea1` |

- **Contains:** org `main` and the mod's own files: the globs of its `MOD_FILES` entry, its two
  entries, its docs and its tests, and that `MOD_FILES` entry.
- **Takes:** org `main` by a merge, never a rebase. Review fixes go here, then into `main-next`
  and the kit branch.
- **Fork review PRs:** #34 (Photo) and #33 (Bunnyfeeds), against `review-base/org-main`
  (`f07c35a4`). Closed once the org PRs merge.
- **After they merge:** the next version is a new branch from org `main`, named for it
  (`mod/photo-feature-1.12.0` and so on, once the retired branches of that name are deleted).

### Darts

`[Nd] Arcade & Bar Games` (`naudh1r-darts`), a Mini-games pack, built in.

- **Source of truth:** org `main`. Darts 0.2.1 and its 0.9.4 declaration (#391) are merged, and
  no fork branch holds anything newer.
- **Its files:** `src/shared/modEntries/naudh1r-darts.ts`, `src/renderer/modEntries/naudh1r-darts.ts`,
  `src/shared/minigameEntries/darts.ts`, `src/shared/minigameRules/darts.ts`,
  `src/renderer/minigames/games/{Darts,DartsExtra,DartsHelp,DartsPack}.tsx`,
  `src/renderer/minigames/games/{dartsAudio,dartsBoard}.ts`, `src/renderer/vu_styles/Darts.css`,
  `src/assets/darts/`, `docs/mods/darts.md`, `test/darts.test.ts`, `test/dartsExtra.test.ts`.
- **A change:** a new branch from org `main` named for the version (`mod/darts-0.2.2`), holding
  only those files; merged into `main-next` to play, then an org PR. Taken from org `main` by a
  merge, never a rebase.
- **Moving out:** after morrowkiln's [MK] packs, the org install plan's first move-out. Darts is
  in the same position: it reaches Mini-games' toolkit (`registerGame`, `packMod`) by paths into
  the build, and an installed mod can import only the kit and another mod's library exports. Once
  Mini-games exports its toolkit for the packs, Darts follows the same way: a `darts/` folder in
  vx-mods (then its source of truth), imports from `vxmod:mini-games` with `requires`, the PNGs in
  `assets/`, its tests, a release, a list entry with `bundledIn`, then an org PR removing it from
  the build.

### Retired

Kept for their history; never merged from or built on again:

- **Superseded by 1.11.0 / 1.2.0:** `mod/photo-feature-1.12.0` (`9c77bc07`),
  `mod/bunnyfeeds-1.3.0` (`884fc48b`), `fix/photo-audit`, `rework/scene-post`.
- **In org `main`:** `mod/declare-vu-0.9.4` (#391); `mod/photo-feature-1.10.0`, `photo/1.10.0`,
  `fix/photo-1.10.0-review` (#373).
- **Darts, all in org `main` or older than it:** `minigames/darts`, `mod/mini-game-darts`,
  `fix/darts-board-first-paint`, `test/org-darts`.
- **In org `core` since earlier:** `hooks/mod-sources`, `hooks/mod-install`, `hooks/mods-screen`,
  `hooks/mods-migrate`, `hooks/vxmod-build`, `integrate/core-2026-12-16`.
- **Playtests are on `main-next`:** `test/all` (`098d61e2`), `test/all-mods`, `main-ahead`
  (`e70a9113`).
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
hand-built list. vx-mods' own `vxsource.json`, the rehearsal list and the org mods list replace
them; they are kept for history.

## Order

1. Org `main`: #392 Photo Feature 1.11.0 and #393 Bunnyfeeds 1.2.0, in either order. Review fixes
   on their PR branches, merged into `main-next`.
2. Org mods list: mods#1, After Hours 0.7.21, reviewed and merged by another org member.
3. `sync/org-main` catches up to org `main`; `main-next` takes it.
4. The kit branches catch up to Photo 1.11.0 and Bunnyfeeds 1.2.0, and their zips go in
   `releases/`.
5. vx-mods: `kit` default to `core`; Emoji Extended 1.0.1 declaring 0.9.4.
6. Emoji Extended moves out: rehearse it on the fork, then its list entry (with `bundledIn`), then
   the org PR removing it from the build.
7. Darts moves out, after morrowkiln's [MK] packs have and Mini-games exports its toolkit.

## Core into `main`

`main` never merges into `core`; changes flow `core` → `main` only, through the bot's PR. When
the bot's PR conflicts, an integration branch of `core` and `main` goes to org `main` (as #375,
#381 and #387), and the bot's PR then has nothing left to conflict on.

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
6. **A standalone mod is listed only once its release passes `vxmod check`** on org `core`. A mod
   moving out of the build is rehearsed from the fork's list first.
7. **A standalone mod changes only in its vx-mods folder,** and reaches players only as a new
   release, never a replaced zip. Its mirror is caught up and its tests pass before the release.
