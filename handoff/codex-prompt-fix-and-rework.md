Two parts on two branches of naudh1r/venus-university, both starting at `a2a44c56` (Photo Feature 1.11.0 with Bunnyfeeds 1.2.0), in this order:

1. Fix your audit's findings on `fix/photo-audit`.
2. When Part 1 is finished and pushed, merge `fix/photo-audit` into `rework/scene-post` (a merge commit, no rebase), then do the rework there.

That way each branch opens as its own pull request: the fixes alone, and the rework alone on top of them.

Before you start, read `CLAUDE.md`, `DESIGN_GUIDE.md`, `UI_STYLE_GUIDE.md`, `MODDING.md`, `docs/mods/photo-feature.md` and `docs/mods/bunnyfeeds.md`, and follow them. Never change `TESTING_PLAN.md`. Don't change core files (anything outside Photo Feature's and Bunnyfeeds' own files) on your own; but don't build a complicated workaround to avoid core either. Where a small core change would solve something more simply than the mod can, stop and ask, saying what the core change would be and what the workaround would cost.

## Part 1: your audit findings (`fix/photo-audit`)

Your report is `audits/codex-audit-photo-1.11.0.md` on `notes/standalone-mods`. Each finding was checked against the code. Do these:

- **Fix:** 1, 4, 7, 8, 11, 12, 13, and the documentation disagreements.
- **Fix 10:** the mod-only fix is to leave a first name two known characters share out of photo companions and tags. If passing the nearby characters' ids from core (`npc.ts`) is clearly simpler, stop and ask instead.
- **Check 9 first:** trace the New Game+ alumni path. Fix it only if it is real, and say what you found either way.
- **Leave 6:** Part 2 replaces it (the engine gives Bunnyfeeds the poster, and the plan is bound to the request).
- **Leave 2 and 3:** the deferred save during a scene and a held night is accepted behaviour, written up in `MODDING.md`.
- **Leave 5:** it's not a bug. The stay-over fields are written by After Hours, a mod outside this repo; with it on, the stay-over DM arrives in the morning as documented.

One commit per finding, or per closely related group. Add a test only where a finding changes what a save holds or a pure function computes.

Last commit of Part 1: bump Photo Feature to 1.11.1 (`src/shared/modEntries/photo-feature.ts`) and Bunnyfeeds to 1.2.1 (`src/shared/modEntries/bunnyfeeds.ts`), update the version line in each guide, and add a `## 1.11.1` and `## 1.2.1` section to `docs/mods/photo-feature.md` and `docs/mods/bunnyfeeds.md`: one line per fix, in the voice of the existing changelog entries, saying what the player sees, not the code. If a finding touched only one mod, only that mod gets the bump.

## Part 2: the rework (`rework/scene-post`)

Your brief is `plans/plan-scene-post-rework.md` on `notes/standalone-mods` (commit `b08df652`). Read it in full. Every rule names the function, file and line that already does it today: copy or share that code, don't write new versions. Line numbers are as of `a2a44c56`, so Part 1 may shift them. Everything under "Decided" is settled. The poster cooldown is 7 days.

Work in the brief's "Order", one commit per step. Add tests only for the planner's rules and the answer checks, never for prompt wording.

Last commit of Part 2: bump Photo Feature to 1.12.0 and Bunnyfeeds to 1.3.0, with changelog sections written the same way.

## For both parts

- After each commit, `npm run typecheck` and `npx vitest run test/photo test/bunnyfeeds` must pass.
- Don't change the saved `sceneShot` shape; old saves and posts must read as before.
- If the brief or a finding turns out wrong against the code, stop and say so instead of working around it.
- Push Part 1 to `fix/photo-audit` and Part 2 to `rework/scene-post`, nowhere else. Never put rework commits on `fix/photo-audit`.

When you're done, list for each commit what it changed and what you checked, and anything you left undone or are unsure of.
