# Install plan step 3 — Mods screen

This work is on the fork’s `hooks/mods-screen`, based on `959163f5` from #364. The implementation is `f16afcb4` and the review fixes are `2a63ff53`, `3bf7b33e`, and `4d23a55c`. The report and screenshots live on `notes/standalone-mods`. Git signing was unavailable in the workspace.

## Implementation

| Plan | Where it lives | Behavior |
| --- | --- | --- |
| §5, decisions 6 and 7 | `src/main/mods/updateStatus.ts`, `session.ts`, `src/shared/modUpdates.ts`, startup in `src/main/index.ts` | Checks sources after the first window shows and again on each Mods open. The startup check runs when the preceding check is at least 24 hours old. The title button shows the compatible offer count only when it is above zero and all sources returned successfully. Step 2’s withdrawn handling runs with the source check. |
| §6 | `src/main/mods/sources.ts`, `session.ts`, `ModsInstallPanels.tsx` | Warns before adding a custom source and in its install plan. Turning on unreviewed main code requires acknowledgement. Changes to that setting apply at the next start. The approved source is fixed and settings writes go through main. |
| §8 Installed | `ModsModal.tsx`, `useModInstallerPanel.ts`, `updateStatus.ts` | Retains existing switches and options. The build name, version and enabled count sit above the full-size tabs. Installed shows source, version, required libraries, withdrawal reasons and compatible update offers. Puts `needs-update` offers first, shows a higher incompatible version and its explanation, and requests one plan for Update all. Failed updates can offer a prior version from disk. |
| §8 Browse, decision 17 | `ModsBrowse.tsx`, `Mods.css`, `sources.ts` | Uses step 1 listing results, approved first and custom sources grouped under their names. A failing source displays its own error. Browse greys out unavailable versions and names the game requirement and missing hooks. The Install button names the chosen version when a newer one cannot load. The main process fetches only listing-approved artwork URLs over HTTPS, with a timeout, 1 MiB cap and PNG/JPEG/WebP format check. The grid loads covers as they come into view. Opening a mod page loads its screenshots through the same IPC. |
| §8 plans and restart | `ModsInstallPanels.tsx`, `ModsRestartOffer.tsx`, `useModInstallerPanel.ts`, `installer.ts`, `pending.ts` | Shows the plan before acting, including dependencies and default-selected orphan removal. Combines per-release events into one progress bar at the initiating action and puts errors on the same row. Keeps one operation in flight. The restart bar reads the journal, summarizes player-facing mods and stays on all three tabs. Undo restores a removal’s still-needed libraries with it. Undo all discards staged files and inactive records. An in-game restart requires confirmation. |
| §8 saves | `modBrowserStore.ts`, `MissingModsNotice.tsx`, title Continue and Load Game | Before desktop save entry, the missing-mod notice uses the last listing to offer the same plan and staging flow. It prefers the saved version when installable and offers the highest compatible release otherwise. No fetch is needed to draw this notice. The plan opens over it, progress is on the mod row, and the notice offers Restart or Later after staging. The save remains closed until restart or until the player gives the original Continue answer before installing. Continue acknowledges the missing mods for that entry, so game entry only reports other mods that are not running. |
| §11 web | `src/web/bridge.ts`, `ModsModal.tsx` | Shows the existing Installed experience. Installer calls have refusing web implementations. |

### IPC

| Channel | Contract |
| --- | --- |
| `mods:pending` | Returns the pending journal with display names and library flags for staged releases. The journal file format stays the same. |
| `mods:undoAll` | Clears the journal and inactive staged files under the installer lock. |
| `mods:goBack` | Stages a verified previous version through the installer rollback path. `mods:plan` also accepts a rollback preview. |
| `mods:installed` | Returns the current version, source and approval, withdrawal reason, other versions, origin, library and session status for installed mods. |
| `mods:addSource`, `mods:removeSource` | Main validates the HTTPS address and changes the custom source settings. |
| `mods:setAllowUnreviewedMain` | Main persists the choice for the next start. |
| `mods:image` | Takes the source and art URL and returns a checked image as a data URL. |
| `mods:updateStatus`, `mods:updatesChanged` | Read the last check and subscribe to completed checks. The existing `mods:sources` request checks again on open. |

The existing `mods:plan`, `mods:install`, `mods:remove`, `mods:undoPending`, `mods:restart`, and install progress event remain the screen’s transaction paths.

### Browse provenance and decisions

The Browse grid, detail layout, Browse modal behavior and restart-offer styling came from the fork’s approved `naudh1r-core` version (`3261b071`). Its cover palette tokens and shared Lightbox and paper styles were already in this base. The remaining differences in `Bunnyboard.css` and `tokens.css` were unrelated to Browse. The imported CSS is in `Mods.css`.

The fork UI extras kept here are the initials and gradient fallback, card stickers, source links, the game-version advisory, Escape and overlay navigation back to the grid, and the installed-version mark in the changelog. As requested in the amended brief, Browse keeps installed cards so the same action spot can show Install, Update or Uninstall. This supersedes the uninstalled-only list in §8. The prototype’s inline restart offer becomes the persistent journal bar from §8, so closing the screen still defers the restart. All source and installer plumbing uses steps 1 and 2.

### Release changelogs

The optional `changes` field belongs to each `vxsource.json` release. `parseSource` refuses the full source for an invalid field and names the release field or array entry. The new host/shared API report tracks the source type and `MODDING.md` documents the format. Browse shows `approved.at` only for releases on the approved list. Custom listing approvals are ignored. The visible date uses the game’s short month, day and year convention and keeps the listing calendar date in every timezone. The changelog only shows versions with notes, with spacing between releases. A mod with no release notes has no changelog heading.

## New text

Braces indicate values supplied by the game, manifest, release or source. Existing status and compatibility messages, translations and mod-supplied content can also appear alongside these strings.

| Area | Text |
| --- | --- |
| Mods tabs and Installed | `Installed`, `Browse`, `Sources`, `Update all`, `Update to {version}`, `Go back to {version}`, `Remove`, `Undo`, `approved`, `from {source}`, `part of this build`, `developer folder`, `installed folder`, `Uses {libraries}`, `Withdrawn · {reason}`, `{version} · {reason}`, `Needs a newer game`, `Unavailable in this game`, `Missing hook · {hook}`, `Missing hooks · {hooks}` |
| Title badge | `{count} mod update available`, `{count} mod updates available` |
| Browse grid and grouping | `Checking mod sources…`, `Mod sources`, `Approved list`, `Custom source`, `Try again`, `not reviewed`, `No mods to browse.`, `Part of this build`, `Developer folder`, `Unavailable`, `Installed`, `Update`, `by {author} · {version}`, `Needs {names}.` |
| Browse detail | `All mods`, `by {author} · {version}`, `{source} · not reviewed`, `Part of this build.`, `This mod is loaded from a developer folder.`, `Install`, `Install {version}`, `Update to {version}`, `Uninstall`, `Undo`, `Screenshots`, `Screenshot {number}`, `Loading image`, `About`, `What it needs`, `Kit {kit range}`, ` · game {game range} (advisory)`, `{dependency} {range}`, `Runs code on your computer, outside the game window.`, `This source has no pinned hash.`, `Source`, `Older versions`, `Release`, `Changelog`, ` · installed` |
| Sources | `Approved list`, `Last checked {date and time}`, `Waiting for first check`, `Custom sources`, `Remove`, `Source address`, `Add source`, `Allow unreviewed main code`, `Changes apply at the next start.` The existing `For mod authors` disclosure moved here. |
| Add source | `Add this source?`, `{address}`, `Mods from this source are not reviewed by Venus Extracurriculars. Install only from people you trust.`, `Add`, `Cancel` |
| Turn on main code | `Allow unreviewed main code?`, `Unreviewed main code can read your files and your API key, and do anything your account can.`, `Changes apply at the next start.`, `I understand what unreviewed main code can do`, `Turn on`, `Cancel` |
| Install preview | `Review changes`, `Install {name} {version}.`, `Update {name} from {old version} to {version}.`, `{name} runs code on your computer, outside the game window.`, `{name} from {source} has not been reviewed by Venus Extracurriculars. Install only from people you trust.`, `These mods are already up to date.`, `Install`, `Update`, `Cancel` |
| Remove and rollback previews | `Remove {name}?`, `Removal applies at the next start. What the mod saved is kept.`, `Also remove {name}, which nothing else uses`, `Remove`, `Go back to {version}?`, `{name} {version} will load at the next start.`, `Go back`, `Cancel` |
| Progress | `Installing…` in Browse, `Installing {name}…` in the saved-game notice, `Installing {name}…` or `Installing mods…` in Installed |
| Restart | `Restart to apply`, `Install {name} {version}`, `Update {name} {version}`, `Go back to {name} {version}`, `Remove {name}`, `Apply mod changes`, `Restart`, `Undo`, `Restart the game?`, `Restarting ends the game you’re in. Save before you restart.`, `Cancel` |
| Missing mod | `This game needs a mod`, `This game needs mods`, `{name} isn’t installed.`, `Install`, `Restart needed`, `{name} {version} is ready to install.`, `Restart to apply the mod changes before you open this game.`, `Continue`, `Cancel`, `Restart`, `Later` |
| New service messages | `This mod has unreviewed main code.`, `Choose whether to allow unreviewed main code.`, `The previous mod version is unavailable.`, `The mod image exceeds the 1 MB limit.`, `This image is not listed by the mod source.`, `This mod image is not a PNG, JPEG or WebP.`, `Enter an HTTPS source address.`, `The approved mod source is fixed.`, `Could not remember the mod update check.`, `Could not download {name} {version}.`, `{name} {version} already exists in the mods folder.` |
| Source validation | `{release}.changes is not a list`, `{release}.changes must contain 1–20 lines`, `{release}.changes[{index}] must be non-empty text up to 200 characters` |

## Checks

- `npm ci` installed 434 packages from the lockfile. Electron 43.7.0 and the repository’s 7-Zip binary were available for the application checks.
- `npm run typecheck` passed for Node, web and tests.
- `npm --prefix packages/modkit run report:check` passed.
- Focused install, pending journal, source and update selection checks passed, 107 tests in four files. Pending startup tests are in `installTransaction.test.ts`.
- `npm run build` and `npm run build:web` passed.
- Full suite: `npm test` on the reviewed tip finished with 2,965 passed, 4 skipped and 1 failed across 226 files (222 passed, 3 skipped, 1 failed). The failure was the known Linux ComfyUI output-path assertion in `test/mainServices.test.ts`. An earlier run also hit the 5-second limit in the unrelated relationship simulation. It passed in isolation and in the final full run.

### Electron and web walkthrough

Playwright drove the built Electron app at 1920 × 1080 with temporary `VU_DATA_PATH`, a `VU_MOD_SOURCE` file, and a loopback HTTPS fixture server. The approved fixture held Hello mod 1.0.0 and 1.1.0, its library, a withdrawn 0.9.0 release, and 1.3.0 with a missing hook. A second listing supplied custom mods. Test restarts used the app’s Restart action and Playwright launched a fresh Electron process on the same data after exit.

1. Opened Browse, checked the restored header and tab size, loaded a cover and two screenshots, opened and closed the Lightbox, and verified the version date and changelog. The unavailable 1.3.0 release was greyed out and named its missing hook. The main action offered `Install 1.1.0` before selecting 1.0.0 in the picker.
2. Installed Hello mod 1.0.0 with its library. Checked the plan, download progress and pending bar. Restarted, confirmed the active row and its library, and checked that a 25-hour-old cache triggered one title-button update offer.
3. Updated to 1.1.0. Confirmed the healthy update had no Go back action, and 1.0.0 remained on disk on the first boot and was pruned on the next. Staged a broken 1.2.0 and saw Go back to 1.1.0 and its preview. Dismissed that preview to test removal.
4. Removed Hello mod with its orphan library selected. Undid from the row, repeated the removal and restarted. Both releases were gone and the mod’s data file survived.
5. Added the custom source through its warning. Verified the unreviewed main switch stayed disabled until the acknowledgement was ticked. Opened the custom install warning, forced an HTTP 503 and verified the Browse row error, then retried and restarted successfully.
6. Opened Continue on a save requiring the removed Hello mod. The Install action was on the notice’s mod row. Confirmed the plan, saw download progress on that row, then saw Restart and Later on the notice. Later kept the save closed. Reopening Continue still showed Restart. Restart activated the pending mod and the save opened.
7. Opened Mods from a running game, staged another release, clicked Restart and confirmed the in-game warning appeared. Cancel kept the game open.
8. Built and served the web app with an empty test character pack index, which the browser boot expects from release packaging. Dismissed first-run setup, opened Mods, and confirmed the Installed experience has no Browse, Sources, restart bar or update count.

### Screenshots

Screenshots use the default 1920 × 1080 viewport at device scale factor 2. Each image is 3840 × 2160 pixels.

| View | Screenshots |
| --- | --- |
| Installed | [Day](install-step3-screens/installed-day.jpg) · [Night](install-step3-screens/installed-night.jpg) |
| Browse | [Day](install-step3-screens/browse-day.jpg) · [Night](install-step3-screens/browse-night.jpg) |
| Sources | [Day](install-step3-screens/sources-day.jpg) · [Night](install-step3-screens/sources-night.jpg) |
| Browse details | [Cover and screenshots](install-step3-screens/mod-artwork.jpg) · [Lightbox](install-step3-screens/screenshot-lightbox.jpg) · [Changelog](install-step3-screens/changelog.jpg) · [Compatible release choice](install-step3-screens/compatible-release.jpg) |
| Install feedback | [Download progress](install-step3-screens/download-progress.jpg) · [Row error](install-step3-screens/row-error.jpg) · [Restart bar](install-step3-screens/restart-bar.jpg) |
| Warnings | [Add source](install-step3-screens/custom-source-warning.jpg) · [Install from a custom source](install-step3-screens/custom-install-warning.jpg) · [Allow unreviewed main code](install-step3-screens/unreviewed-main-warning.jpg) · [Restart in a game](install-step3-screens/restart-in-game-warning.jpg) |
| Saved game and web | [Missing mod with Install](install-step3-screens/saved-game-install.jpg) · [Download on the mod row](install-step3-screens/saved-game-progress.jpg) · [Restart after staging](install-step3-screens/saved-game-restart.jpg) · [Web Installed](install-step3-screens/web-installed.jpg) |

## Screenshot review follow-up

The revised Browse and saved-game views show one progress bar next to the action, with the dependency work included in the meter. Installed uses the same bar beside the row action or Update all. The restart summary and progress captions omit libraries, and a zero update count leaves the Mods title button unadorned. Custom source addresses now use the body font, the Add source field clears after a successful add, and the next-start hint aligns with its switch label. Approved Browse shows the listing name as its heading.

The review commit `3bf7b33e` changes 20 code and test files with 204 additions and 98 deletions. Typecheck, the kit API report, both builds and 121 focused tests passed. The full suite had 2,967 passes, 4 skips and the known Linux ComfyUI output-path failure. Playwright repeated the Electron walkthrough and checked the badge both at zero and with an update available. Chromium verified the web Installed view and the absence of the badge. All screenshots were refreshed at the default window size and 2× scale.

| Requested view | Fresh screenshot |
| --- | --- |
| Browse progress | [Installing from Browse](install-step3-screens/download-progress.jpg) |
| Saved-game progress | [Installing from the missing-mod notice](install-step3-screens/saved-game-progress.jpg) |
| Restart bar | [Restart summary](install-step3-screens/restart-bar.jpg) |
| Night error | [Guest Notes download error](install-step3-screens/row-error.jpg) |
| Changelog | [Release notes](install-step3-screens/changelog.jpg) |
| Sources after adding | [Added custom source](install-step3-screens/sources-day.jpg) |
| Title with no updates | [Title screen](install-step3-screens/title-no-updates.jpg) |

## Final step 3 review

Browse restores the fork’s expanding card columns within each source. Its install action shows the short progress caption beneath the button. The saved-game row uses a full-width bar and a wrapping body-font caption in place of the missing text. Install and Cancel are hidden during the transfer, and Continue is disabled. After a failed transfer, the original missing text, row error, and Install retry appear together. After Continue, game entry reports each remaining non-running mod once and skips the mods covered by the missing-mod notice.

The final review commit `4d23a55c` changes 11 code, test and documentation files with 59 additions and 34 deletions. Typecheck, the kit API report, both builds and all 121 focused tests passed. The full suite had 2,967 passes, 4 skips and the known Linux ComfyUI path failure. Electron verified a three-card row filling its source grid, dates for approved releases only, both progress views with A Much Longer Mod Name For Testing, and the retry button after a failed transfer. The save-entry fixture contained both a missing mod and a separate installed mod that could not run. After Continue, only the latter appeared in the old notice. Chromium verified the web Installed view. All four new screenshots use the default window size at 2× scale.

| Requested view | Screenshot |
| --- | --- |
| Three mods from one source | [Browse grid](install-step3-screens/browse-three-mods.jpg) |
| Long mod name in Browse | [Browse install progress](install-step3-screens/browse-long-install-progress.jpg) |
| Long mod name in the saved-game notice | [Saved-game install progress](install-step3-screens/saved-game-long-install-progress.jpg) |
| Saved-game notice after a failed install | [Row error and retry](install-step3-screens/saved-game-install-failed.jpg) |

## Draft PR description

### Add the Mods installer screen

Base `core`, head `naudh1r:hooks/mods-screen`. Depends on [#364](https://github.com/venus-extracurriculars/build/pull/364) and [#363](https://github.com/venus-extracurriculars/build/pull/363). Please review after those two PRs.

This is §11 step 3 of the install plan. Installed shows offers from the last source check, picks the highest compatible release and exposes the reason a newer release cannot load (§5, decisions 6 and 7). Browse reuses the fork’s approved grid and mod pages and reads artwork through main (decision 17). Sources manages custom listings and unreviewed main code with the §6 warnings. Mod releases go through the step 2 plan and pending journal. Restart and Undo are available on each tab, and a missing mod can be installed from the saved-game notice, which shows one progress bar on its row and offers Restart when ready (§8). The title has a badge when there are desktop updates. Web keeps the Installed view.

#### VX source format

[#363](https://github.com/venus-extracurriculars/build/pull/363) defined `vxsource.json`. This PR adds optional `changes` to each release, an array of 1–20 nonblank strings of at most 200 characters each. Strict parsers from #363 or #364 refuse a source containing the new field until this parser change lands. Authors can omit the field. Browse uses `approved.at` for the version date on the approved list.

The kit’s API report now covers the host-only `host/shared` surface in `packages/modkit/api/host-shared.api.md`. The report script and declaration build include that entry point.

See the [checks and walkthrough](#checks), the [desktop and web screenshots](#screenshots), and the [final review screenshots](#final-step-3-review).

## Code diff by file before the screenshot review follow-up

32 files changed, 1,955 insertions and 40 deletions.

| File | Added | Removed |
| --- | ---: | ---: |
| `DESIGN_GUIDE.md` | 1 | 1 |
| `MODDING.md` | 4 | 0 |
| `packages/modkit/api/host-shared.api.md` | 407 | 0 |
| `packages/modkit/scripts/report.mjs` | 5 | 3 |
| `packages/modkit/src/shared/source.ts` | 21 | 2 |
| `packages/modkit/tsconfig.dts.json` | 1 | 0 |
| `src/main/index.ts` | 3 | 1 |
| `src/main/mods/installer.ts` | 27 | 2 |
| `src/main/mods/pending.ts` | 39 | 2 |
| `src/main/mods/session.ts` | 61 | 4 |
| `src/main/mods/sources.ts` | 39 | 11 |
| `src/main/mods/updateStatus.ts` | 112 | 0 |
| `src/preload/api.d.ts` | 11 | 1 |
| `src/preload/index.ts` | 15 | 1 |
| `src/renderer/App.tsx` | 6 | 1 |
| `src/renderer/stores/modBrowserStore.ts` | 67 | 0 |
| `src/renderer/views/LoadGameModal.tsx` | 2 | 0 |
| `src/renderer/views/MainMenu.tsx` | 8 | 1 |
| `src/renderer/views/MissingModsNotice.tsx` | 48 | 0 |
| `src/renderer/views/ModsBrowse.tsx` | 277 | 0 |
| `src/renderer/views/ModsInstallPanels.tsx` | 127 | 0 |
| `src/renderer/views/ModsModal.tsx` | 92 | 9 |
| `src/renderer/views/ModsRestartOffer.tsx` | 18 | 0 |
| `src/renderer/views/useModInstallerPanel.ts` | 187 | 0 |
| `src/renderer/vu_styles/Mods.css` | 189 | 0 |
| `src/shared/modInstall.ts` | 24 | 1 |
| `src/shared/modUpdates.ts` | 83 | 0 |
| `src/shared/types.ts` | 1 | 0 |
| `src/web/bridge.ts` | 10 | 0 |
| `test/mods/modUpdates.test.ts` | 43 | 0 |
| `test/mods/source.test.ts` | 17 | 0 |
| `test/mods/sources.test.ts` | 10 | 0 |
