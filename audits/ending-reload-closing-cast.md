# Known core gap: mods see nobody when a loaded save ends its scene

Found in a playtest on `main-next` (`dbba91d4`) on 2026-12-15. Org `core` (`cf32f9b8`) has the same
code. Not fixed: no core PR planned for it.

## What happens

`slotSettled` hands every mod `closingCast: loopState.closingCast ?? []` (`gameLoop.ts`, at the
ending's boundary). `closingCast` is only filled when a turn ends (`loop/turn.ts`) or in the ending
path a resolved reply would have begun. A save that loads straight into a scene already ending (the
scene autosave written during the goodbye or the status lines) takes neither path, so the cast is
empty. Core itself reads `game.cast` there instead (`resolveScene`'s comment: "Not `closingCast`,
which a resumed save has already cleared by this point"), and so does the meetup line after it.

## Who it hits

Only a player who quits or crashes during a scene's ending and then continues. For that one scene,
every mod that works from the closing cast does nothing and logs nothing: Photo's scene post and
aftermath DM, Bunnyfeeds' post about the reader, and the rest. The ledger, stats, memories, history
and the slot save all still apply. Nothing is corrupted. Rare, not blocking.

Seen: an evening with Celest (test playthrough) loaded from its ending autosave. The ledger ran
(`kissed, sex`), and no `anima_scene_photo`, `aftermath_photo` or Bunnyfeeds line followed.

## If it is ever fixed

- Core, one line: `loopState.closingCast ?? castCharactersOf(game.cast, true)`. Check the other two
  `closingCast ?? []` reads (the status base hooks and the goodbye cast) for the same gap first.
- Or per mod, no core: when `closingCast` is empty and `lateNight` is not set, read the cast from
  `before.cast`. The late-night settle passes an empty cast on purpose and must still return early,
  so nothing is filed again on a held night's landing. Every mod needs its own copy.

Either way, someone who left the scene before the save is missing from `game.cast` and stays missed.
