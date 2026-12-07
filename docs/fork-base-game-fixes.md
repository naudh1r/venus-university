# Base-game fixes carried by this fork

These fixes change the base game directly rather than through a mod hook. They are reported to the developers but not sent as pull requests, so each one stays here until the base game fixes it its own way. When a merge of the base game conflicts with one of them, keep the base game's version and drop the fork's.

## Spring break leavers named through the lorebook are out of town

**Reported:** 2026-12-07. **Commit:** 81292c50.

**Bug.** During spring break, a character who has left campus was described as away only when she was in the scene or was the DM partner. When the lorebook pulled her in through someone else, for example Tulip described as Lina's closest friend, her paragraph said nothing about her being away, so Gemini wrote her as still on campus. In one DM, Lina said Tulip had just knocked on her door while Tulip was out of town.

**Fix.** `characterLore` and `characterLoreForIds` in `src/renderer/prompts/lorebook.ts` take the spring break leavers as an optional last argument. Each paragraph that describes a leaver while she is away ends with one sentence saying she left campus for spring break and is out of town. The scene prompt and the texting prompt pass `springBreakAway`, and the slot opening's `backgroundLore` in `gameLoop.ts` passes the leavers it has picked. `DESIGN_GUIDE.md` states the rule alongside the other spring break rules.

**Dropping it.** Revert the commit, or keep the base game's side of the conflict in `lorebook.ts`, `scenePrompt.ts`, `textingPrompt.ts`, `gameLoop.ts` and `DESIGN_GUIDE.md`.
