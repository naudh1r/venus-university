# Plan: the after-scene post, decided by the engine and written by Gemini

For the Photo release after 1.11.0. Base: `mod/photo-feature-1.11.0` (with Bunnyfeeds 1.2.0 merged
in) once 1.11.0 is cut. Written for whoever implements it; the decisions marked **Open** are the
owner's to make before work starts.

## Why

The after-scene post asks Gemini to decide everything: whether there is a post at all, who posts it,
who is in it, the shot, and the words. Today's playtests show what that costs:

- 5 of 11 picture calls came back `photo: false`, each a call spent for nothing. Most were scenes
  with nothing visual; one ended intimately.
- Gemini can pick a choice the engine then has to reject, such as a `by_poster` shot with nobody in
  it (fixed in 1.11.0 by not offering it for a one-person roster). Every rule the prompt states is
  one more it can break, and `checkScenePhoto` re-checks each.
- The prompt is long (about 6,400 characters for Anima, plus Bunnyfeeds' thread lines) because it
  carries every rule as prose.

The slot-intro feed pictures already work the other way, and work well: `withFeedPicturesRequest`
(`src/renderer/stores/photoGroup.ts`) picks the posters and companions, checks the cooldown before the
call, and tells Gemini only what to write. The drawing prompt is then built by the engine
(`buildPhotoPrompt`). The after-scene post should follow the same pattern.

## The rule

**The engine decides from the game state. Gemini only writes.** Every call that is sent produces a
post.

| Decided by the engine, before the call | Written by Gemini |
|---|---|
| Whether there is a post | The place, as seen |
| Picture or words | One action per person, what they hold, where they look, where they stand |
| Who posts it | The caption |
| Who is in the picture, the reader included | The replies (with Bunnyfeeds' lines, as now) |
| The shot (candid, posed, selfie, by_poster) | The frame (upper body, waist up, full body), from the moment |
| The cooldown and group checks | Whether the scene had a safe, visual moment (see the fallback) |

## How it works

### 1. A pure planner: `planScenePost` (new, `src/shared/photoScenePlan.ts`)

Input: the closing cast with what the engine knows about each person (feed contact, relationship
to the reader, `canSharePhoto` between pairs), the scene's notes (`ledger.acts`), the scene's class
and event, the groups on cooldown (`groupsOnCooldown`), the engine and its limit (`pictureLimit`,
ppm state), whether the reader can be drawn (look filled, engine switch on), Bunnyfeeds' planned
about-reader poster and thread when it has one, and a `rand` for the rolls.

Output: `null` (no post), or a plan:

```ts
interface ScenePostPlan {
  format: 'photo' | 'text'
  poster: string            // charId
  people: string[]          // charIds in the picture, the poster first unless by_poster; SCENE_READER_KEY for the reader
  shot: SceneShotKind       // photo only
  aboutReader: boolean
  intimate: boolean         // the scene's notes record sex
}
```

Rules, each a line of code the planner owns:

- **No post** for: an exam or test, a scene the class or event marks as distress or illness (today's
  `MOMENT` line), a slot that already has a `sceneShot` post, or no cast. These are what Gemini
  declines most often today.
- **Format:** with Bunnyfeeds' about-reader post planned, words 70% of the time, as now
  (`scenePostFormat`). An intimate ending leans further to words (**Open**, below).
- **Poster:** Bunnyfeeds' planned poster when it planned one; otherwise a random cast member who
  can post (a feed contact the reader knows). A partner or friend of the reader is the only one who
  may post a picture with the reader in it (today's `readerPosters`).
- **People:** the largest group from the cast, up to the engine's limit, whose pairs can share a
  photo and whose group is not on cooldown, as `companionsFor` does for feed pictures. The reader
  joins only where the rules above allow.
- **Shot:** rolled. Alone: candid, posed or selfie. In a group: any of the four, `by_poster` only
  when someone besides the poster is shown. A mirror selfie stays Gemini's to write, where the
  place has a mirror.

The planner is where the tests go: cooldown, group size per engine, who may post the reader, the
shot rules, the no-post cases. These are the rules a save's feed is computed from. No tests of the
prompt's wording.

### 2. The request: write, don't decide

`scenePhotoRequest` and `sceneTextRequest` (`src/shared/photoScene.ts`) take the plan and tell
Gemini what was decided, the way the FEED PICTURES block does:

- Who posts it and who is in it, by roster key, in order; the shot, already chosen.
- The roster carries only the people in the plan (and the poster when `by_poster`), not the whole
  cast.
- The rules the engine now owns leave the prompt: whether to post, the cooldown, `POSING`, who may
  post the reader, the shot choice. What stays is how to write: `PEOPLE`, the places, the reader's
  clothes, and Bunnyfeeds' comment lines.
- The schema drops `photo`, `shot` and `poster`. `people` is fixed to the planned keys: Gemini
  fills each one's action, holding, looking_at and position, and cannot add or drop anyone.

### 3. The fallback: every call gives a post

Only Gemini can tell whether the scene had a safe, visual moment. So the picture schema gets one
more way out instead of `photo: false`:

- `moment: "picture" | "words"`. With `words`, Gemini writes the caption as a words post and leaves
  the picture fields empty. The engine files it as a words post.
- The prompt asks for words when the scene has nothing to show that is safe to post, such as an
  evening that was mostly intimate, or only talking.

Words posts outside Bunnyfeeds' about-reader post are **Open**, below.

### 4. Checking the answer

`checkScenePhoto` checks the writing, not the decisions: each planned person has an action, the
place is there (Anima), the caption is safe, the tier read from the actions stays within the
ceiling. A failed check is logged with its reason and drops the post, as now.

### 5. Filing

Unchanged: `prepareScenePostPhoto`, `sceneFilings`, `fileLatePost`, the group guard
(`filingGroups`), `savePhotoState`. The saved `sceneShot` keeps its shape, so saves and old posts
read as before (`readScenePhoto`).

## The aftermath DM

It stays its own call in this release. Its engine side already picks the candidates
(`aftermathCandidates`), the sender's timing (`aftermathTiming`) and the framings; Gemini still
decides `photo: true/false` from the summary ("did they sleep together").

In this release, only this moves to the engine: when the scene's notes record sex with a candidate,
the engine already knows they slept together, so the prompt stops asking. A partner after an evening
with no sex recorded still leaves it to Gemini.

**Later, not this release:** one call for the feed post and the DM when a DM is due. That needs the
DM part of the answer held until it is due (after a stay-over, the next morning; on a held night,
until the clock reaches the slot), which is new holding code. It is easier once both sides are
"engine decides, Gemini writes".

## Open decisions

1. **Words posts without Posts about you.** A words post is about the reader today, so it exists only
   with Bunnyfeeds' option on. With the option off, should the fallback still file a words post by the
   poster (not about the reader), or should the call allow no post at all in that case?
   *Suggested:* allow a plain words post; the feed already has them.
2. **Intimate endings.** With the scene's notes recording sex: always words, or the usual roll with
   the fallback? *Suggested:* the usual roll. Today two of four intimate endings still posted a good
   selfie of an earlier moment; the fallback catches the rest.
3. **A kiss.** Does a kiss alone count as intimate for the rule above? *Suggested:* no; kiss scenes
   posted fine in testing.
4. **Poster choice without Bunnyfeeds.** Random among the cast who can post, or weighted towards the
   person the scene was with (the date, the plan's guest)? *Suggested:* the plan's guest first when
   there is one.
5. **A rare skip.** Should Gemini keep a way to post nothing, for a scene the engine can't see is
   unpostable (a fight, bad news)? *Suggested:* no skip; the words fallback with the safety lines
   covers it, and the engine skips the cases it can see.

## Files

| File | Change |
|---|---|
| `src/shared/photoScenePlan.ts` | New: `planScenePost`, pure |
| `src/shared/photoScene.ts` | Requests take the plan; prompt and schema slimmed; `moment` fallback; checks |
| `src/renderer/stores/photoScene.ts` | `requestScenePhoto` gathers the planner's input, then one call, then file |
| `src/renderer/stores/photoGroup.ts` | Share the group search with `companionsFor` rather than copy it |
| `src/shared/photoAftermath.ts`, `src/renderer/stores/photoAftermath.ts` | Sex in the notes answers "slept together"; the prompt stops asking |
| `docs/mods/photo-feature.md` | How the after-scene post is decided; release notes |
| `test/photoScenePlan.test.ts` | New: the planner's rules |
| `test/photoScene.test.ts` | Checks of the slimmed answer |

Bunnyfeeds is not changed: it still plans the about-reader poster and thread locally and passes its
lines in, as today.

## Order

1. The planner and its tests, with nothing wired to it.
2. The picture request and check take the plan; the words request too. Remove the rules the engine
   now owns from the prompt and schema.
3. The fallback (`moment`) and filing a words post from it.
4. The aftermath change.
5. Docs and release notes.

Each step leaves `npm run typecheck` and the Photo tests (`npx vitest run test/photo`) passing.

## Checking it in the game

On a test playthrough with Photo, Bunnyfeeds and After Hours on, and Gemini through the player's
endpoint:

- A scene with two friends: one call, a picture of the planned group with the planned shot; the log
  names the plan before the call is sent.
- The same group again within the cooldown: the planner picks someone else or a smaller group, and
  Gemini is never asked about the group on cooldown.
- A scene that ends in sex, the partner going home: one feed call that gives a post (a picture of an
  earlier moment, or words), and the DM on the night landing.
- An exam: no call at all.
- Count the scene-end calls against the posts filed: every call sent files a post.

## Not in this plan

- The slot-intro feed pictures (already engine-decided).
- The reader-in-photo look editor, ppm redraws and the drawing prompt builder.
- The merged feed-and-DM call (above, later).
