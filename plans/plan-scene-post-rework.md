# Plan: the after-scene post and aftermath DM, decided by the engine and written by Gemini

For the Photo release after 1.11.0. Base: `mod/photo-feature-1.11.0` (with Bunnyfeeds 1.2.0 merged
in) once 1.11.0 is cut. Written as a full brief for whoever implements it, Codex included: every
decision below was agreed with the owner, and every rule names the code today that already does it,
to copy or share rather than reinvent. Paths and line numbers are as of `a2a44c56`.

Read before starting: `CLAUDE.md`, `DESIGN_GUIDE.md`, `UI_STYLE_GUIDE.md` (for the settings screen),
`docs/mods/photo-feature.md`, `docs/mods/bunnyfeeds.md`.

## Why

Today one Gemini call at scene end decides everything: whether there is a post, who posts it, who is
in it, the shot and the words (`scenePhotoRequest`, `src/shared/photoScene.ts:325`). Playtests show
the cost:

- 5 of 11 picture calls came back `photo: false`, a call spent for nothing. Most were scenes with
  nothing visual; one ended intimately.
- Gemini can pick what the engine must then reject (a `by_poster` shot with nobody else in it, fixed
  in 1.11.0 by `sceneShotsFor`, `photoScene.ts:174`). Every rule in the prompt is one more to break
  and one more `checkScenePhoto` (`photoScene.ts:425`) re-checks.
- The prompt is about 6,400 characters for Anima, plus Bunnyfeeds' lines, because every rule is prose.
- Scene photos and aftermath DMs ignore the "Two in one photo" / "Group photos" toggle, and "Your
  place in scene photos" can be ticked on SDXL without ppm and do nothing.

The slot-intro feed pictures already work the right way. Copy them.

## The rule

**The engine decides from the game state. Gemini chooses from what the engine allows, and writes.**

| The engine, before the call | Gemini, in the call |
|---|---|
| Whether there is a post at all (the no-post cases) | Whether the scene is fit for the feed (the skip, below) |
| Picture or words | Who of the candidates is in the picture, from the summary |
| Who posts (random, with a cooldown) | The shot (candid, posed, selfie, by_poster) |
| Who may be in the picture: the candidates, the reader included | The place, the frame, each person's action, holding, gaze, position |
| How many at most: the group toggle | The caption |
| Who is tagged: everyone in the picture but the poster | The replies, with Bunnyfeeds' lines, as now |

## How today's machinery works (what to copy)

### Slot-intro feed pictures: the engine picks, Gemini writes

`withFeedPicturesRequest`, `src/renderer/stores/photoGroup.ts:114`:

1. The core's slot-intro call already gives the slot's posters; Photo Feature never picks a poster
   there, only which posts carry a picture and who is in it.
2. `photoGroupLimit()` (`src/shared/photoSwitches.ts:116`) is the toggle rule: 1 when group photos
   are off; 2 on SDXL; `ANIMA_GROUP_MAX` (4) on Anima. `duoPhotosOn()` (`photoSwitches.ts:105`)
   already folds in "SDXL needs ppm installed". **Reuse these for every photo in this plan.**
3. For each poster, `companionsFor` (`photoGroup.ts:58`) lists who may be in her picture: in her
   whereabouts this slot (`companions.knownNames`), `nameKnown` true, and friends or dating with her
   (`canSharePhoto`, `src/shared/photoDuo.ts:57`). It returns the largest group not on cooldown
   (`groupsOnCooldown`, `photoGroup.ts:21`, 7 days, `DUO_COOLDOWN_DAYS`; groups keyed by
   `sceneGroupKey`, `photoScene.ts:409`).
4. Gemini gets a FEED PICTURES block naming who is in which picture and writes only the image
   sentence and the post. The photo saves its companion ids.

### Picture tags: Photo Feature shows them

`PhotoPostPicture`, `src/renderer/components/PhotoPostSpots.tsx:22`: tapping a picture shows an
@handle for each person saved in it. For slot-intro photos, a handle shows only while that person and
the poster are friends or dating (`photoFriendHandle`, `photoDuo.ts:77`): a friendship that ends drops
the tag and keeps the person. For scene photos today every person is tagged regardless, the reader
by `sceneReaderHandle`.

### Caption tags and replies: Bunnyfeeds

- `planOpeningRepliers`, `src/renderer/stores/bunnyfeedsTags.ts:51`: for each slot-intro poster,
  `besideHer` (`:30`, same test as `companionsFor`) lists friends with her; `pickTagFriend`
  (`src/shared/bunnyfeedsCrowd.ts:152`) may pick one to tag; the tagged one replies (`replierOf`,
  `src/renderer/stores/bunnyfeedsReplies.ts:135`); `pickTaggedPostFriend` (`bunnyfeedsCrowd.ts:169`)
  may add one more friend of the poster, preferring someone with feelings for either, then a friend
  of both (`feedClose`), then any friend of hers.
- `tagBlock`, `src/renderer/prompts/bunnyfeedsPrompt.ts:143`: the caption tags that friend **"unless
  her post carries a picture"**. A picture post is tagged by its picture; the caption tags nobody.
  Keep this split.
- `fileOpeningTag` (`bunnyfeedsTags.ts:86`) and `withTagHandles` (`:100`) turn `@key` into handles
  (`convertTags`, `src/shared/bunnyfeedsAbout.ts:217`; the reader's handle `feedReaderHandle`, `:14`).
- The reader's "tagged" notification is `taggedNote`, `src/renderer/stores/bunnyfeedsData.ts:169`:
  it fires only when the post's `postData` tags include `READER_TAG` (`bunnyfeedsAbout.ts:11`). Today
  only about-reader posts set it.
- Later replies know who is in a picture because the post keeps its image text and companions; a
  "who's your friend?" reply answers correctly today. Nothing to change there.

### The after-scene post today

`requestScenePhoto`, `src/renderer/stores/photoScene.ts:102`, on `slotSettled`:

- `sceneRoster` (`:45`) sends the whole closing cast with names, handle, look, clothes, feeling to the
  reader and pair relationships.
- The reader joins the roster only if "Your place in scene photos" is on, the engine is Anima or the
  limit is 2 (SDXL with ppm), the look is filled, and some cast member is `readerFriend` (`:74`:
  lover, or friendly or closer and not an ex). Only those may post the reader.
- `sceneComments` (`:87`): with Bunnyfeeds owning comments, its `slot-posts` lines: the about-reader
  lines when Posts about you is on and `planAboutPost` picked a poster, otherwise the basic crowd
  (`slotCommentLines` + `latePostLines`).
- `scenePostFormat` (`photoScene.ts:134`): an about-reader post is words 70% of the time
  (`requestSceneText`, `photoScene.ts` store `:226`; `sceneTextRequest`, shared `:219`).
- Gemini picks poster, people, shot, or `photo: false`. Keys are translated by `sceneCallByCharKey`
  (`photoScene.ts:286`).

### Bunnyfeeds' about-reader poster today

`planAboutPost`, `src/renderer/stores/bunnyfeedsAbout.ts:118`: from the scene's cast, those who may
post about the reader (`mayPostAbout`, `:100`: lover, or friendly/trusted/devoted and not an ex), a
cast cooldown (`castOnCooldown`, `bunnyfeedsAbout.ts:181`, `ABOUT_COOLDOWN_DAYS` = 7), and
`nextAboutPoster` (`:196`: whoever has gone longest without). It then plans the thread
(stakeholders, jealousy) and crowd.

### The aftermath DM today

`src/shared/photoAftermath.ts`, `src/renderer/stores/photoAftermath.ts`: `aftermathCandidates`
(`:121`) lists who may send; `aftermathFramings` (`:105`) offers "her", "pov", and "together" (the
reader in it) when the reader can be drawn and the engine is Anima or has ppm; on Anima up to two
others who shared the night may be in it, four in all (`peopleLines`, `aftermathPeople` `:293`).
It ignores the group toggle. `checkAftermathPhoto` (`:246`) drops answers over the explicit ceiling.

## What changes

### 1. How many people a photo shows: the group toggle, everywhere

`photoGroupLimit()` decides for the slot-intro pictures (as now), the after-scene post and the
aftermath DM.

- **Toggle off (limit 1):** one person. The after-scene picture is the poster alone, or one person
  the poster took (`by_poster`). The aftermath DM is the sender alone ("her" or "pov"), no
  "together", nobody else from the night. The reader is never in a picture.
- **Toggle on:** 2 on SDXL (ppm installed, as `duoPhotosOn` requires), up to 4 on Anima. The poster
  and the reader count.
- **"Your place in scene photos"** only decides whether the reader may be one of them. It applies
  only while `duoPhotosOn()`. The settings screen (`src/renderer/components/PhotoConfigure.tsx`,
  around `:202`) shows when it can't apply, so it is never ticked doing nothing. Write that note in
  the screen's voice (compare the existing `vu-check-note` lines).
- Release note: with "Group photos" off, Anima scene and aftermath photos show one person, where
  today they can show four.

### 2. The planner: `planScenePost` (new, pure, `src/shared/photoScenePlan.ts`)

Input: the closing cast with what the engine knows (feed contact, `nameKnown`, feeling to the reader,
`canSharePhoto` pairs), the scene's class and event, whether the slot already has a `sceneShot` post,
the groups on cooldown, each cast member's last scene post, `photoGroupLimit()`, whether the reader
can be drawn (option on, `duoPhotosOn`, look filled), whether Posts about you is on, and a `rand`.

Output: `null` (no post), or

```ts
interface ScenePostPlan {
  format: 'photo' | 'text'
  poster: string         // charId
  candidates: string[]   // who may be in the picture besides the poster; SCENE_READER_KEY for the reader
  limit: number          // most people in the picture, the poster included
  aboutReader: boolean
}
```

Rules:

- **No post:** a slot that already has a `sceneShot` post, or no one who can post. The game state
  has no verdict that a scene was an exam, distress or illness, so those stay Gemini's call from the
  summary, as part of the skip (section 3).
- **Poster:** random among the cast who can post (a feed contact whose name the reader knows),
  skipping anyone who posted a scene post within the poster cooldown while someone else can post.
  The engine always picks; Gemini never does. Cooldown length is open (below).
- **Candidates:** as `companionsFor` chooses, from the scene's cast instead of the slot's
  whereabouts: friends or partners of the poster (`canSharePhoto`) whose names the reader knows.
  Share the filter with `companionsFor` rather than copy it. The reader is a candidate when "Your
  place in scene photos" applies, the look is filled, and the poster is a friend or partner of the
  reader (`readerFriend`). Groups on cooldown are excluded as `companionsFor` excludes them.
- **Format:** with Posts about you on and the poster allowed to post about the reader
  (`mayPostAbout`), the about-reader post rolls words 70% as today (`scenePostFormat`), and is
  always words when the reader can't be a candidate. With Posts about you off, it is a picture post,
  as before 1.11.0: a picture or no post, never a words post.
- **No intimate flag.** What the scene's notes record changes nothing here.

Tests go here: the poster pick and cooldown, the candidate list and its size per engine and toggle,
who may post the reader, the no-post cases. No tests of prompt wording.

### 3. The request: choose from the candidates, and write

`scenePhotoRequest` and `sceneTextRequest` take the plan:

- The poster is given. The roster carries only the poster and the candidates; the summary still
  names everyone.
- Gemini picks who of the candidates is in the picture, from the summary, up to `limit`. The reader
  may be alone in it only as `by_poster` (the poster took it).
- Gemini picks the shot; `by_poster` only when someone besides the poster is shown (keep
  `sceneShotsFor`).
- Out of the prompt: whether to post (but see the skip), who posts, who may post the reader, the
  cooldown. Kept: `POSING`, `PEOPLE`, the places, the reader's clothes, Bunnyfeeds' comment lines.
- The schema drops `poster`. `people` keys come from the candidates only.
- **Moment:** pick an appropriate moment. When the scene ended intimately, an earlier safe moment.
  A kiss or sex is never on the feed, in a picture or in words; the prompt asks only for what is
  appropriate to post.
- **Skip:** Gemini keeps a way to post nothing, only for scenes that shouldn't be on the feed: an
  exam or test, illness or distress, a fight, a breakup, bad news, embarrassment (today's `MOMENT`
  lines, `photoScene.ts:159`).
- **Nothing visual:** with words allowed (an about-reader post), answer as a words post
  (`moment: "words"`); without, it is the skip, as before 1.11.0.

### 4. Checking the answer

`checkScenePhoto` drops anyone not on the candidate list, any group on cooldown, more than `limit`,
and a reader-alone picture that isn't `by_poster`; then checks the writing as now. A failed check is
logged with its reason and files nothing.

### 5. Tags

- The photo decides who is tagged: everyone in the picture except the poster. Every candidate is a
  friend or partner of the poster, so all are tagged. The poster is never tagged, in the picture or
  the caption.
- Scene photos switch to the slot-intro rule in `PhotoPostPicture`: a handle only while the person
  and the poster are friends or dating (`photoFriendHandle`). The reader keeps
  `sceneReaderHandle`.
- The caption carries no tag of its own, as `tagBlock` does for picture posts.

### 6. The reader tagged (Bunnyfeeds)

When the reader is in the picture:

- Bunnyfeeds reads the saved people and sets `READER_TAG` in `postData`, so `taggedNote` notifies
  the reader. This works with Posts about you off.
- Replies: the basic crowd, plus one reply from someone who is friends with both the poster and the
  reader, copied from `pickTaggedPostFriend` with the reader as the tagged one. "Friends with the
  reader" needs a reader-side test (`nameKnown`, and feeling toward the reader as `mayPostAbout`
  reads it), since the tag code takes Characters. No one fits: no extra reply. No stakeholders or
  jealousy thread unless it is an about-reader post.
- Bunnyfeeds change only; no core hooks.

### 7. Bunnyfeeds is given the poster

`planAboutPost` no longer picks the poster with `nextAboutPoster`. It takes the poster the engine
picked, checks `mayPostAbout` and its cast cooldown, and plans the thread and crowd for her; if she
can't post about the reader, it isn't an about-reader post.

### 8. The aftermath DM: the same shape

Still its own call this release.

- Photo Feature lists who may appear: the sender, others from `aftermathCandidates` who shared the
  night, and the reader where "together" is allowed, up to `photoGroupLimit()`. Toggle off: "her"
  or "pov" only, the sender alone.
- Gemini picks from them from the summary. No feed tags, no Bunnyfeeds part.
- When the scene's notes record sex with a candidate, the engine already knows they slept together
  and the prompt stops asking. A partner with none recorded still leaves it to Gemini.
- Later, not this release: one call for the feed post and the DM.

### 9. Filing

Unchanged: `prepareScenePostPhoto`, `sceneFilings`, `fileLatePost`, `filingGroups`,
`savePhotoState`. The saved `sceneShot` keeps its shape, so old saves read as before.

## Decided

- The group toggle (`photoGroupLimit`) decides how many people every photo shows, the aftermath DM
  included; "Your place in scene photos" only applies with it on, and the screen says so.
- The engine picks the poster at random, with a poster cooldown; Bunnyfeeds is given her.
- The engine lists the candidates as `companionsFor` does, at most four with the reader; Gemini picks
  from them from the summary. The aftermath DM works the same way.
- The reader may be alone in the picture when the poster took it.
- The photo decides who is tagged: everyone in it but the poster, while friends with the poster.
- The reader in the picture is a real tag: notification, basic crowd, one reply from a friend of both.
- No intimate flag; only an appropriate moment, never a kiss or sex, not even in words.
- With Posts about you off, the post behaves as before 1.11.0: a picture or nothing.
- A post about the reader is words when the reader can't be in the picture.
- Gemini keeps a skip only for scenes that shouldn't be on the feed.
- Slot-intro posts need no change: picture posts are tagged by the picture, words posts by
  Bunnyfeeds.

## Open decisions

1. **Poster cooldown length.** *Suggested:* 7 days, as `ABOUT_COOLDOWN_DAYS` and `DUO_COOLDOWN_DAYS`.

## Files

| File | Change |
|---|---|
| `src/shared/photoScenePlan.ts` | New: `planScenePost`, pure |
| `src/shared/photoScene.ts` | Requests take the plan; candidates; schema drops `poster`; moment/skip; checks |
| `src/renderer/stores/photoScene.ts` | `requestScenePhoto` gathers the planner's input, one call, file |
| `src/renderer/stores/photoGroup.ts` | Share the candidate filter with the planner |
| `src/renderer/components/PhotoPostSpots.tsx` | Scene photo tags: friends of the poster only |
| `src/renderer/components/PhotoConfigure.tsx` | "Your place in scene photos" shown as needing the toggle |
| `src/shared/photoAftermath.ts`, `src/renderer/stores/photoAftermath.ts` | Toggle limit; candidates; sex in the notes answers "slept together" |
| `src/renderer/stores/bunnyfeedsAbout.ts` | `planAboutPost` takes the given poster |
| `src/renderer/stores/bunnyfeedsTags.ts`, `bunnyfeedsData.ts`, `src/shared/bunnyfeedsCrowd.ts` | Reader tag from the picture; reply from a friend of both |
| `docs/mods/photo-feature.md`, `docs/mods/bunnyfeeds.md` | How it is decided; release notes |
| `test/photoScenePlan.test.ts` | New: the planner's rules |
| `test/photoScene.test.ts`, `test/photoAftermath*.test.ts` | Checks of the new answer and limits |

## Order

1. The planner and its tests, wired to nothing.
2. The group toggle limit for scene and aftermath, and the settings note.
3. The picture request and check take the plan; the words request too.
4. Tags: `PhotoPostSpots` rule; Bunnyfeeds reader tag and reply; `planAboutPost` given the poster.
5. The aftermath changes.
6. Docs and release notes.

Each step leaves `npm run typecheck` and the Photo and Bunnyfeeds tests passing.

## Checking it in the game

With Photo, Bunnyfeeds and After Hours on, from a dev save:

- Two friends in a scene, Anima, group photos on: the log names the poster and candidates before
  the call; the picture shows only candidates; each is tagged; the poster isn't.
- Group photos off: one person in the scene post and the DM; "Your place in scene photos" shows it
  can't apply.
- Reader in the picture with Posts about you off: a "tagged" notification, the basic crowd, maybe a
  reply from a friend of both.
- A cast member who isn't the poster's friend: never in the picture.
- The same poster again within the cooldown: someone else posts.
- A scene ending in sex: an earlier safe moment, or a skip; never a kiss or sex on the feed.
- An exam: Gemini skips it; nothing is filed.

## Not in this plan

- Slot-intro feed pictures and their tags (already right).
- The reader look editor, ppm redraws, the drawing prompt builder.
- The merged feed-and-DM call.
