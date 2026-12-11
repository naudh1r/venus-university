# Plan: Mini Golf

A mini golf game for `[Nd] Arcade & Bar Games`, beside Darts. Each hole is generated: a fairway
with real slopes and a few obstacles, drawn top-down in 2D with shaded relief. Plan only, no code.

## What the player gets

- **Mini Golf** at the arcade (glow golf) and in Green Hill Park (daylight). She may suggest it
  there; the reader can ask for it anywhere it is offered.
- A round of 3, 6 or 9 holes, each one new. Alone against par, or taking turns with one or two
  companions. Fewest strokes wins; alone, the result is the score against par.
- Each hole fits on one screen: aim, set the power, putt. Slopes bend the ball, walls bounce it,
  sand slows it, water costs a stroke.
- Companions putt by their own skill. Between holes, she can say something about how it went.
- After the last putt, the scene picks up in the aftermath, as it does after Darts.

## The game's entry (`src/shared/minigameEntries/mini-golf.ts`)

- `id: 'mini-golf'`, `modId: 'naudh1r-darts'`, `name: 'Mini Golf'`, `icon: '⛳'`,
  `calledAs: ['minigolf', 'putt', 'putting', 'golf']`.
- `players: { min: 0, max: 2 }`, `locations: ['btb_arcade', 'green_hill_park']`,
  `suggest: 'sometimes'`, `suggestAt: { btb_arcade: 'often' }`, `surface: 'screen'`,
  `stepped: false`.
- `trainingStat: 'body'`, `trainingActivity: 'by playing mini golf'`.
- `format`: what the table actually runs, in Darts' manner: the hole count, the turn order (the
  reader first on each hole, then each companion), the stroke cap per hole, water's penalty, fewest
  total strokes wins, tied totals share the win.
- `options`:
  - `golf-holes`: 1 = 3 holes, 2 = 6 holes, 3 = 9 holes; default 1, a quick date.
  - `golf-course`: 1 = Easy, 2 = Tricky; default by place (the park easy, the arcade tricky), and
    the scene may agree otherwise.
- `skillBrief`: reads the line, judges the pace, stays calm over a short putt.
- `skillAxes`: `aim` (reading the line), `touch` (judging the power), `composure` (short putts
  and pressure), the same shape as Darts'.
- `resultBrief`: opens after the last putt has dropped and the card is settled, like Darts'.
- `controls`: one sentence for the game's page.
- `aids`: `golf-line` (the aim line's predicted roll, on by default), `golf-slopes` (slope arrows
  over the relief, on by default).

The pack's entry (`src/shared/modEntries/naudh1r-darts.ts`) adds `MINI_GOLF` to `games`, so it
gets its own switch among the pack's options. The pack goes to 0.3.0 and its blurb names both
games.

## The hole

One hole is one screen: a play area of 800 × 480 units, drawn at the stage width the other games
use. The ball's radius is 8.

### Height grid

- One height every 10 units: 80 × 48 cells. Between cells, height is blended (bilinear), so
  slopes are smooth and the ball never meets a step.
- The ball's pull downhill is the grid's slope at its position.

### Generation, from a seed

1. **Seed.** Each round draws one seed; hole `n` uses `seed + n`. The result's account records
   it, so a round can be replayed in a test.
2. **Path.** Tee and cup are placed apart, then a lane of 3 to 5 segments joins them, picked from
   straight, bend, dogleg and S-curve. The lane is 80 to 120 units wide.
3. **Walls** follow the lane's edges as line segments. Everything outside the lane is out of
   play.
4. **Terrain.** A few gentle features are painted into the grid along the lane: a long tilt, a
   ridge across the lane, a bowl, a bump near the cup. Their strength is capped so a good putt can
   always hold its line. Easy has fewer and softer ones.
5. **Obstacles**, from a small set, placed only where a clear line remains:
   - **Bumper**: a round post that bounces the ball.
   - **Block**: a short wall inside the lane.
   - **Gate**: a block that slides across the lane and back.
   - **Windmill**: blades turning over a gap; the ball passes between them.
   - **Sand**: a patch that slows the ball hard.
   - **Water**: a pond; a ball that rolls in costs a stroke and goes back to where it was hit from.

   Easy: one or two, no water. Tricky: two to four, water allowed.
6. **Check.** The hole is played with the same physics: from the tee, shots aimed along the lane's
   points at a range of powers, searched a few strokes deep. If no sequence holes out within the
   stroke cap, the hole is thrown away and the next seed is tried. The fewest strokes found is the
   hole's **par**, between 2 and 4.

Generation and the check run once per hole, before it is shown, in well under a frame's worth of
time each.

## Physics (`src/shared/minigameRules/miniGolf.ts`)

Pure TypeScript, no drawing, with Pool's rules (`src/shared/minigameRules/pool.ts`, morrowkiln's)
as the model:

- A fixed step of 1/240 s, as Pool. Each step: gravity along the slope, rolling friction (sand
  multiplies it), then movement with wall and obstacle bounces.
- Walls and blocks bounce by reflection with some speed lost. Bumpers bounce a little harder.
  Moving obstacles are checked at their position for that step.
- **Cup**: the ball drops when it passes over the cup below a capture speed. Faster, it lips out
  and is deflected.
- The ball stops below a minimum speed. A shot also ends at a step cap, so a ball rocking in a
  bowl can't run forever.
- **Stroke cap** of 6 per hole. On the sixth miss the hole is scored 7 and play moves on, so a bad
  hole never stalls a date.

Pool's code is AGPL like the rest of the project. Where Mini Golf takes its bounce or friction
from it, the doc credits it.

## Companions

- A companion's shot is chosen by the same search the check uses: the best line and power
  for her position.
- Then her skill bends it: `aim` adds error to the angle, `touch` adds error to the power, and
  `composure` widens both on putts that matter (a short putt, the last hole, a close score).
  Skill tier 5 is close to the search's own shot; tier 1 is a wide scatter.
- She putts at a watchable pace: the aim line shows her direction for a beat, then the ball goes.

## The view (`src/renderer/minigames/games/MiniGolf.tsx`)

One canvas, drawn top-down:

- **Relief.** Once per hole, the grid is drawn to an off-screen image. Each cell's colour comes
  from the lane colour, lit by the slope's facing (light from the top left), with faint contour
  lines every step of height. Out of play is dimmed.
- **Each frame**: walls, obstacles (the gate and windmill where they are now), the cup with its
  flag, every player's ball (the reader's always in front), the aim line, the power meter.
- **Themes.** The arcade: dark ground, neon edges, glowing balls (glow golf). The park: grass
  greens, wooden edges, daylight. Both are palettes over the same drawing.
- **Score card** at the side: hole, par, each player's strokes.

No images, models or rendering tools: every part is drawn by code.

## Controls

- **Aim**: move the pointer; the line points from the ball toward it.
- **Power**: hold the left button; a meter swings up and down. Release to putt at its level.
- Changing your mind: move away before releasing, and the meter resets.
- With `golf-line` on, the first stretch of the predicted roll is drawn, slopes included, but not
  where it ends up.

## What she says

- A `say` after a moment worth it, at most one a hole: a hole in one, water, a long putt holed, a
  lead changing. Chattiness decides how often, as it does for Darts.
- The result's `account`: each player's total against par, the best moment of the round (a hole
  in one, the closest finish) and how the lead went.
- `summary` for the scene: "You finished the round two under par" alone, or who won and by how
  much.

## Files

- `src/shared/minigameEntries/mini-golf.ts`: the entry.
- `src/shared/minigameRules/miniGolf.ts`: grid, generation, the check, physics, par, companion
  shots. No React.
- `src/renderer/minigames/games/MiniGolf.tsx`: the canvas, controls, turns, narration.
- `src/renderer/vu_styles/MiniGolf.css`: the stage, score card and meter.
- `src/shared/modEntries/naudh1r-darts.ts`: the pack takes the game, version 0.3.0.
- `docs/mods/darts.md`: Mini Golf's section, and the pack's 0.3.0 changelog.
- `test/miniGolf.test.ts`.

## Tests

On the rules only, kept few:

- One seed always gives the same hole and the same par.
- Every generated hole, over a run of seeds and both courses, passes the check with par 2 to 4.
- A ball at rest on flat ground stays put; on a slope it rolls downhill; it never passes through
  a wall.
- A ball too fast over the cup lips out; slow enough, it drops.
- Water costs a stroke and puts the ball back.
- The stroke cap ends a hole at 7.

## Order of work

1. Rules: grid, physics, the check, generation, par. Tests pass.
2. View and controls for one player: a round you can play in the fork.
3. Companions, turns, narration and the result.
4. Themes, the score card, the aids.
5. Tuning by playtest, then the pack's 0.3.0 zip on the test source.

## To decide

- Hole counts of 3, 6 and 9, with 3 by default?
- Easy at the park and Tricky at the arcade by default?
- Any other place it belongs (a date spot in the city)?
- A later option: a tilted view of the same holes, drawn from the same grid.
