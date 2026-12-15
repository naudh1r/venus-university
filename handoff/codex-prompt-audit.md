Audit branch `rework/scene-post` of naudh1r/venus-university, at `a2a44c56`: Photo Feature 1.11.0 with Bunnyfeeds 1.2.0 merged in. Change nothing; this is a review only.

Before you start, read `CLAUDE.md`, `DESIGN_GUIDE.md`, `UI_STYLE_GUIDE.md`, `MODDING.md`, `docs/mods/photo-feature.md` and `docs/mods/bunnyfeeds.md`. The code is what counts where a doc disagrees; report the disagreement.

What to review: everything Photo Feature and Bunnyfeeds add (`src/**/photo*`, `src/**/bunnyfeeds*`, their mod entries, components, prompts and tests). Look hardest at:

- The after-scene post and aftermath DM: `src/renderer/stores/photoScene.ts`, `src/shared/photoScene.ts`, `src/renderer/stores/photoAftermath.ts`, `src/shared/photoAftermath.ts`.
- Slot-intro pictures and their tags: `src/renderer/stores/photoGroup.ts`, `src/shared/photoDuo.ts`, `src/shared/photoSwitches.ts`, `src/renderer/components/PhotoPostSpots.tsx`.
- Bunnyfeeds' posts about the reader, tags and notifications: `src/renderer/stores/bunnyfeedsAbout.ts`, `src/shared/bunnyfeedsAbout.ts`, `src/renderer/stores/bunnyfeedsTags.ts`, `src/shared/bunnyfeedsCrowd.ts`, `src/renderer/stores/bunnyfeedsData.ts`, `src/renderer/prompts/bunnyfeedsPrompt.ts`.
- Saves: what each mod writes, when (in a scene, during a held night, at the morning), and whether a load or reload can lose, duplicate or corrupt it.

Find bugs, not style. For each finding give:

1. File and line.
2. What goes wrong, as a concrete path: the game state or player action, then the wrong result.
3. How sure you are (confirmed by reading the code through, or plausible).
4. Severity: breaks a save or loses data; wrong in play; minor.
5. The smallest fix you'd suggest.

Trace callers before calling something a bug. Don't report wording, naming, missing tests or prompt phrasing unless it causes a wrong result. Known and accepted: a save loaded into a scene already ending gives mods an empty `closingCast` (core, not in scope).

End with the findings ranked most severe first, and a short list of anything you looked at and found sound.
