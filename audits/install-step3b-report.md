# Install plan step 3b — Bringing mods across

This work is on the fork's `hooks/mods-migrate`, based on `6228ebe0` from `hooks/mods-screen` ([#365](https://github.com/venus-extracurriculars/build/pull/365)). The commits are `eed4a61d` and the review fix `0d61f8e3`, both signed with an SSH key. GitHub shows them as Verified (`reason: valid`). The report and screenshots are on `notes/standalone-mods`.

Plan sections: §12 (Migration), §11 step 3b, §10's migration tests and Electron walkthrough, and decisions 13, 14 and 15.

## Commit

`eed4a61d core: offer to bring across the mods a build no longer has` changes 19 files, with 913 additions and 41 deletions.

| File | Added | Removed |
| --- | ---: | ---: |
| `MODDING.md` | 8 | 0 |
| `src/main/mods/installer.ts` | 21 | 3 |
| `src/main/mods/known.ts` | 124 | 20 |
| `src/main/mods/migration.ts` (new) | 156 | 0 |
| `src/main/mods/pending.ts` | 7 | 0 |
| `src/main/mods/session.ts` | 124 | 11 |
| `src/preload/api.d.ts` | 5 | 1 |
| `src/preload/index.ts` | 2 | 0 |
| `src/renderer/App.tsx` | 6 | 1 |
| `src/renderer/stores/modMigrationStore.ts` (new) | 70 | 0 |
| `src/renderer/views/MainMenu.tsx` | 6 | 0 |
| `src/renderer/views/ModsMigrationModal.tsx` (new) | 116 | 0 |
| `src/renderer/views/ModsModal.tsx` | 23 | 1 |
| `src/renderer/views/useModInstallerPanel.ts` | 14 | 1 |
| `src/renderer/vu_styles/Mods.css` | 19 | 0 |
| `src/shared/modInstall.ts` | 28 | 0 |
| `src/web/bridge.ts` | 3 | 0 |
| `test/mods/knownMods.test.ts` | 3 | 3 |
| `test/mods/migration.test.ts` (new) | 158 | 0 |

## Each part and where it lives

| Part | Where | What it does |
| --- | --- | --- |
| Who is missing (§12) | `src/main/mods/migration.ts` `missingMods` (pure) | Missing = entries in `known.json`, less what is built in, loaded from `data/mods` or a developer folder, or staged in `pending.json` now. An entry counts if it was switched on (default-on included), a playthrough record lists it (`mods` or `modVersions`), or a save has an `ex` slice for it. A recorded mod that was off and is used by nothing is not missing. Libraries are never listed on their own, and dismissed mods are never listed. |
| Ticks (decision 14) | `tickedOf` | Ticked when the mod was switched on or a playthrough uses it. A mod with only save data is listed unticked. A mod with no installable release is never ticked. |
| Without `known.json` (decision 15, recommended option) | `known.ts` `fallback`, `missingMods`, `migrationOffer` | A record begun with no earlier one, by a player who has a playthrough, a save slice or a switch, is marked `fallback: true`. A fallback record also counts `mods.json`'s explicit `on: true`, playthrough ids and `ex` ids it has no entry for. It then adds, unticked under "Also part of Venus Extracurriculars", every approved mod with `bundledIn` that is not listed, built in, installed or dismissed. A bundled mod with no installable release is left off. |
| Each mod's offer (§12, §4) | `migrationOffer`, `ModInstaller.preview` | Uses the approved list only, and only an approved-list result from a `list` source counts. It tries releases from newest to oldest: the first that has no `releaseProblem` and resolves through the installer's own `resolveInstall` path is offered, with the other changes (libraries, updates) listed as "with Lib 1.0.0". `preview` resolves against listings already fetched and runs in the installer queue. |
| Not on the list yet | `migrationOffer`, modal | The row has no release, no tick, and "Not available yet. Your data is kept." It joins the offer at the next read that finds it listed. |
| Offline | `migrationOffer` returns `null` if the approved result is not `ok` | Nothing is shown and no error is raised. Nothing is marked offered, so the next start asks again. |
| Reading the saves | `session.ts` `readSavedModUse` | Reads every playthrough record through `readPlaythroughRecord`, and the `ex` keys of each playthrough's newest save file as raw JSON (keys only). A record or save that will not read is skipped. |
| When it runs | `session.ts` `recordKnownMods`, `modMigration` | At start, after `applyPending` and the loader, the record is written as before. The missing list is then computed from that record. The network is used only when something is missing or the record is a fallback: one forced source check, reused if this session made one in the last minute. |
| The offer (§12) | `ModsMigrationModal.tsx`, `modMigrationStore.ts`, `MainMenu.tsx`, `App.tsx` | The title screen asks once per start, after the boot cover lifts. The offer opens by itself only on the title screen, never in a game, and only if a row with a release has not been shown before. The ids shown are recorded as `offered`. **Bring them across** sends one `mods:plan` for the ticked rows, then `mods:install`, with step 3's progress bar and errors. The restart bar then appears inside the offer. **Not now** closes it. |
| Installed banner | `ModsModal.tsx` | Appears on the Installed tab while the offer holds any mod that is neither staged nor dismissed. **Review** reopens the offer. It is hidden in a game. When the offer closes, the Mods screen reads the disk again, so its own restart bar picks up the staged install. |
| Leave it out | `mods:migrationAnswer('dismissed')` → `addKnownLists` | The mod is recorded in `known.json` as dismissed and leaves the offer and the banner. It can still be installed from Browse. |
| A removed mod | `pending.ts` → `dismissRemovedSync` | When `applyPending` applies a removal at start, before deleting `pending.json`, each removed mod that `known.json` holds is marked dismissed. A failed write is warned of and does not fail the replay. |
| Saved-game notice | unchanged | `confirmMissingModInstall` still reads the playthrough record alone, so a mod dismissed here is still offered when a save that needs it is opened. |
| Web | `src/web/bridge.ts`, `checkModMigration` | `mods.migration` answers `null` and the store returns early on the web build, so there is no offer and no banner. |
| IPC | `mods:migration`, `mods:migrationAnswer(kind, ids)` | `migrationAnswer` checks the kind and each id before anything is written. |

### Where dismissals are kept, and why

The plan and brief suggest a `dismissed` flag on each `known.json` entry. I kept them as two sorted top-level lists in the same file instead, `offered` and `dismissed`. Mods found through the fallback have no entry to carry a flag, so one list holds both kinds. Its schema stays 1, since the step 0 reader ignores unknown fields. The step 0 rule still holds: the entry of a mod that has left the build is kept as it was.

The case the brief raised: a dismissed mod that comes back built in, then leaves again. Each start drops from both lists every id that this build has (built in, or any session row). When a mod returns and later leaves a second time, that is a new departure, and it is offered again. The same rule covers removing and then reinstalling from Browse: the next removal marks it dismissed again. A mod the player never saw again stays dismissed.

`known.json` now also records each mod's `name`, so a mod the list does not have is shown by name and not by id. Libraries are recorded with `library: true`. Both fields are optional, and entries written by step 0 still read.

## New text

| Where | Text |
| --- | --- |
| Offer | `Bring your mods across` (plan), `These mods are no longer part of this build. Tick the ones you want to install.`, `Also part of Venus Extracurriculars` (plan), `Bring them across` (plan), `Not now` (plan), `Leave it out` (plan), `Later` |
| Row reasons | `You had it on`, `A saved game uses it`, `A saved game has its data` |
| Row release | `{version}`, `with {name} {version}`, `updates {name} to {version}`, joined with `, ` after the reasons and ` · ` |
| Row notes | `Not available yet. Your data is kept.`, `{name} {version} is ready to install.` |
| Installed banner | `Bring your mods across`, `{names} is no longer part of this build.` / `{names} are no longer part of this build.` (names joined with ` and `, as the restart bar joins them), `Review` |
| Service | `Expected mod ids.` |

These reuse step 3 text: `Runs code on your computer, outside the game window.`, the restart bar, `Installing {name}…` and `Installing mods…`.

## Departures from the plan or brief

- **Dismissals are top-level lists**, not per-entry flags. The reason is above.
- **No second "Review changes" step.** The offer already shows each mod's release, its requirements and the main-code line, so **Bring them across** goes straight to plan and install, through the new `useModInstallerPanel.installNow`. Every other install path still asks first.
- **The restart bar appears inside the offer** after staging, with **Later** as the only foot button. **Restart** and **Undo** are on the bar itself.
- **"Not shown again at every start"** is implemented as "opens by itself only for a mod with a release that has not been offered". A start where only "not available yet" mods are missing never opens the offer by itself: the banner shows them.
- **`ex` ids come from each playthrough's newest save only.** Every save carries forward the slices its game holds, and reading every save at each start would cost more than it finds.
- **Fallback needs earlier play.** A first start with no record marks the record as a fallback only for a player with a playthrough, a save slice or a switch in `mods.json`. Otherwise a new player on core would be offered the whole bundle. **Unclear:** say if new players should get the `bundledIn` offer too.
- **Each mod's offer resolves on its own.** The ticked set is resolved again as one plan on **Bring them across**. Two ticked mods that need incompatible library ranges are refused at that point, by the step 1 resolver's message in the offer's error row.

## A bug found during the walkthrough

The first version reused any update check under a minute old. The step 3 update check is saved to disk, so a restart within a minute reused the previous run's listing, and a mod that had just been listed did not join. The fix reuses only a check made by this session (`sessionCheckedAt`). The commit includes it, and the "joins once listed" scenario covers it.

## Checks

- `npm ci`: 434 packages, Electron 43.7.0.
- `npm run typecheck`: passed (node, web, test).
- `(cd packages/modkit && npm run report:check)`: "The API report is up to date." The host shared API is unchanged.
- `npx vitest run test/mods/`: 21 files and 301 tests passed. `migration.test.ts` adds 11, and `knownMods.test.ts` was updated for the recorded names.
- `npm test`: 2,918 passed, 4 skipped, 61 failed, across 227 files (218 passed, 3 skipped, 6 failed). The failures are the expected ones:
  - the known Linux ComfyUI output-path assertion in `test/mainServices.test.ts`;
  - `backup`, `backupImportPreflight`, `backupPart`, `characterTransfer` and `characterTransferPart`, each failing on "Could not write …out.zip.tmp" without the archive helper.

  Nothing else failed.
- `npm run build` and `npm run build:web`: passed.
- Imports: nothing new reads `MODS` at the top of a module the title screen imports. `modMigrationStore.ts` and `ModsMigrationModal.tsx` import no `@shared/mods`. `ModsModal.tsx` already imported it and the change added nothing.

### New migration tests (§10)

`known.json` counts a default-on mod nobody switched as on, and missing = known on − built in − installed. A playthrough's mod is listed though switched off, and a mod with only save data is listed. Libraries and dismissed mods are never listed. The fallback reads switches, playthroughs and `ex` ids for ids the record lacks. The fallback mark needs earlier play and is kept from the first record. A dismissal is kept while the mod stays out and dropped once the build has it again. Removing a mod through `applyPending` marks it dismissed, so it is not offered back. The offer picks the newest approved release that loads, with its library, and ticks it. An unlisted mod has no release and joins once listed. The offline offer is `null`. Bundled mods are added unticked for a fallback record, never for one that is present or dismissed, and never for a normal record.

## Electron walkthrough

Playwright drove the built app (`out/`, Electron 43.7.0) under Xvfb. Each scenario used a fresh `VU_DATA_PATH` temp folder. `VU_MOD_SOURCE` pointed to a `file:` list whose zips (Hello mod, Lib, Uses lib, built from `test/fixtures/mods`) were served by a loopback HTTPS server with a test certificate, trusted through `NODE_EXTRA_CA_CERTS`. To make the progress bar visible, the server paused the transfer halfway for screenshots. A "restart" is a fresh launch on the same data, as in step 3.

For **built in, then moved out**, a scratch build added `src/shared/modEntries/hello-mod.ts` (Hello mod 1.0.0, default on, option `loud`). This is the loader's `builtIn` input. That build was never committed.

1. **Built in, then moved out.** The scratch build started with `mods.json` holding `hello-mod:loud: true` and no switch. There was no offer, and `known.json` recorded `{ builtIn: true, switchedOn: true, defaultOn: true, name: "Hello mod" }`. The real build then started with Hello mod listed: the offer appeared on the title screen with Hello mod ticked ("You had it on"). **Bring them across** showed progress, then the restart bar, and `pending.json` staged 1.0.0. After the restart there was no offer, Hello mod was installed and `loaded`, `mods.json` still held `hello-mod:loud: true`, and there was no banner.
2. **Remove → restart → not offered.** Removing Hello mod through the Installed tab staged the removal. After the restart there was no offer and no banner, Hello mod was gone, and `known.json` listed it as dismissed.
3. **Ticked, unticked and "not available yet"**, in both themes (`forceTime`). A real playthrough with Hello mod in its record and a `uses-lib` slice in its newest save, and a record where Hello mod and Uses lib were off and Photo Feature (unlisted) was on. Hello mod was ticked ("A saved game uses it", main-code line). Uses lib was unticked ("A saved game has its data · 1.0.0, with Lib 1.0.0"). Photo Feature had no tick ("You had it on", "Not available yet. Your data is kept."). In night mode the screenshots continued through installing and the restart bar.
4. **Not now → banner → reopen.** Not now closed the offer. The Installed tab showed the banner, and **Review** reopened the offer. The next start did not open it by itself, and the banner was still there.
5. **Leave it out.** In the reopened offer, Leave it out on the only mod closed the offer and the banner. The next start showed neither, and `known.json` listed the mod as dismissed.
6. **Not on the list, then listed.** With Hello mod missing from the list, nothing opened by itself, and the banner showed one row with no tick, saying "Not available yet". The next start, with it listed, opened the offer with Hello mod ticked.
7. **Offline.** With `VU_MOD_SOURCE` at an unreachable HTTPS address, there was no offer, no error on the title screen and no banner, and nothing was marked offered.
8. **No `known.json`.** With `mods.json` at `hello-mod: true` and the list marking Hello mod and Uses lib `bundledIn`, Hello mod was ticked ("You had it on") and Uses lib was listed unticked under "Also part of Venus Extracurriculars". The new record is marked `fallback: true`.
9. **A save with a playthrough mod.** This is covered in 3, where Hello mod was ticked through the playthrough record alone.

Not driven: the web build in a browser. It is covered by the web bridge answering `null`, the store's early return and `npm run build:web`.

### On a build with built-in mods

A scratch copy of org `main` (`a39f3489`) merged `hooks/mods-migrate`. Nothing was pushed, and the copy was deleted afterwards. The merge had one conflict, in `src/preload/api.d.ts`: an import line #365 added beside `main`'s preset and soundtrack imports. Keeping both sides resolved it, and **merging #365 into `main` will meet the same conflict**. After `npm ci`, typecheck had 0 errors and `npm run build` passed.

In Electron, with a playthrough's saves:
- the title screen loaded with 30 built-in mods;
- no offer appeared;
- `known.json` recorded all 30;
- Continue (past `main`'s own compatibility warning) opened the game.

## Screenshots

Default window (1920 × 1080) at device scale factor 2, so each image is 3840 × 2160.

| View | Day | Night |
| --- | --- | --- |
| The offer: ticked, unticked, not available yet | [offer-day](install-step3b-screens/offer-day.jpg) | [offer-night](install-step3b-screens/offer-night.jpg) |
| Installing | [installing-day](install-step3b-screens/installing-day.jpg) | [installing-night](install-step3b-screens/installing-night.jpg) |
| Restart bar after installing | [restart-bar-day](install-step3b-screens/restart-bar-day.jpg) | [restart-bar-night](install-step3b-screens/restart-bar-night.jpg) |
| Installed banner | [banner-day](install-step3b-screens/banner-day.jpg) | [banner-night](install-step3b-screens/banner-night.jpg) |
| No `known.json`: "Also part of Venus Extracurriculars" | [fallback-day](install-step3b-screens/fallback-day.jpg) | — |

## Draft PR description

### Offer to bring across the mods a build no longer has

Base `core`, head `naudh1r:hooks/mods-migrate`. **Depends on [#365](https://github.com/venus-extracurriculars/build/pull/365), which depends on [#364](https://github.com/venus-extracurriculars/build/pull/364) and [#363](https://github.com/venus-extracurriculars/build/pull/363).** Please review after those three.

This is §11 step 3b of the install plan: the migration of §12.

- **Who is missing.** At each start, after the loader writes `known.json` (step 0, #337), main works out which mods the record says were on, or that a playthrough or a save uses, that this build no longer has. It reads the playthrough records and each playthrough's newest save to find them.
- **The offer.** Once per start, on the title screen, "Bring your mods across" lists each one with why. It is ticked when the mod was switched on or a playthrough uses it, and unticked for save data alone (decision 14). Each mod is offered at the newest approved release that loads, with its requirements resolved and shown. **Bring them across** runs one install plan through `mods:plan` and `mods:install`, then the restart bar. Nothing is installed without that click.
- **Not on the list, or offline.** A mod the approved list does not have yet says "Not available yet. Your data is kept." and joins once listed. When the list cannot be read, nothing is shown.
- **Not now, and Leave it out.** **Not now** leaves a banner on the Installed tab, which reopens the offer. **Leave it out** records the mod as dismissed in `known.json` (top-level `dismissed` and `offered` lists, dropped for a mod that is back in the build).
- **Removed mods.** A mod removed through the installer is marked dismissed as the removal is applied, so it is not offered back.
- **No `known.json` (decision 15, recommended option).** A player who played before but has no record gets the same list from `mods.json`, the records and the saves, plus the approved list's `bundledIn` mods, unticked.
- **What it leaves alone.** The saved-game notice is unchanged, and the web build has no offer.

Merging onto `main` gives one import conflict in `src/preload/api.d.ts`, the same one #365 brings. With built-in mods and nothing missing, no offer appears.

Screenshots: [the offer](#screenshots) in both themes, installing, the restart bar, the Installed banner and the fallback list. The [Electron walkthrough](#electron-walkthrough) lists what was driven.

## Settled in review

The three open questions are settled as built: no `bundledIn` offer for a brand-new player with no playthroughs, saves or switches; "has data in a save" reads each playthrough's newest save only; and **Bring them across** keeps going straight to the install, with no step 3 "Review changes" step.

## Review fix

`0d61f8e3 core: say a restart finishes bringing mods across once staged` changes `src/renderer/views/ModsMigrationModal.tsx`, with 3 additions and 1 deletion. Once every mod in the offer that could be installed is staged, the line above the list reads `Restart to finish bringing your mods across.` in place of the instruction to tick. While a mod with a release is still unstaged, the tick line stays. Typecheck and `npm run build` passed. The walkthrough's install scenarios were run again, and [restart-bar-day](install-step3b-screens/restart-bar-day.jpg) and [restart-bar-night](install-step3b-screens/restart-bar-night.jpg) were retaken. The night shot now installs both mods that have a release, so it shows the staged state with an unlisted mod still in the list.

New text: `Restart to finish bringing your mods across.`
