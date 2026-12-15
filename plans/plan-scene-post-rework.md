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

**The engine decides from the game state. Gemini only writes.** A call sent gives a post, unless
the scene shouldn't be on the feed at all.

| Decided by the engine, before the call | Written by Gemini |
|---|---|
| Whether there is a post | The place, as seen |
| Picture or words | One action per person, what they hold, where they look, where they stand |
| Who posts it | The caption |
| Who may be in the picture (the candidates), the reader included | Who of them is in it, and the shot |
| Who is tagged: everyone in it but the poster | The replies (with Bunnyfeeds' lines, as now); the frame |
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
  candidates: string[]      // who may be in the picture besides the poster; SCENE_READER_KEY for the reader
  limit: number             // most people in the picture, the poster included
  aboutReader: boolean
}
```

Rules, each a line of code the planner owns:

- **No post** for: an exam or test, a scene the class or event marks as distress or illness (today's
  `MOMENT` line), a slot that already has a `sceneShot` post, or no cast. These are what Gemini
  declines most often today.
- **Format:** with Bunnyfeeds' about-reader post planned, words 70% of the time, as now
  (`scenePostFormat`). A post about the reader is always words when the reader can't be in the
  picture (see "How many people a photo shows"). There is no intimate flag: what the scene's notes
  record changes nothing here, and the prompt keeps intimate moments off the feed (see the fallback).
- **Poster:** random among the cast who can post (a feed contact the reader knows), skipping anyone
  who posted a scene post within a poster cooldown while someone else can post. The engine picks,
  always: Bunnyfeeds no longer picks the about-reader poster, it is given this one (below).
- **Candidates:** who may be in the picture besides the poster, as `companionsFor` chooses the
  slot-intro group today, from the scene's cast: friends or partners of the poster whose names the
  reader knows. The reader is a candidate when "Your place in scene photos" applies (below), the look
  is filled, and the poster is a friend or partner of the reader (today's `readerPosters`). At most
  the limit the group toggle sets, the poster and the reader included.
- **Who is in it:** Gemini picks from the candidates, from the summary, so the picture fits what
  happened; the check drops anyone not on the list, and any group on cooldown. The reader may be in
  it alone when the poster took it (`by_poster`).
- **Tags:** the photo decides who is tagged: everyone in the picture except the poster, as opening
  photos show their tags (`photoFriendHandle`). Every candidate is a friend of the poster, so all are
  tagged; a friendship that ends later drops the tag and keeps the person. The reader is tagged
  whenever in it. The poster is never tagged, in the picture or the caption.
- **Shot:** Gemini's, from the moment: candid, posed or selfie, and `by_poster` only when someone
  besides the poster is shown.

The planner is where the tests go: the poster pick and its cooldown, the candidate list and its size
per engine and toggle, who may post the reader, the no-post cases, and the check that drops people
off the list. These are the rules a save's feed is computed from. No tests of the
prompt's wording.

### How many people a photo shows

The group toggle ("Two in one photo" on SDXL, "Group photos" on Anima) decides it for every photo:
the slot-intro pictures, the after-scene post and the aftermath DM. Today the after-scene post and
the DM ignore it and follow only the engine and ppm.

- **Toggle off:** one person. The after-scene picture is the poster alone, or one person the poster
  took (`by_poster`). The aftermath DM is the sender alone ("her" or "pov"), with no "together" and no
  one else from the night. The reader is never in the picture.
- **Toggle on:** SDXL, two, with ppm installed; Anima, up to four.
- **"Your place in scene photos"** only decides whether the reader may be one of them, so it needs
  the toggle on (and ppm on SDXL). Today on SDXL without ppm the box can be ticked and do nothing;
  the settings screen should show when it can't apply.

Release note: an Anima player with "Group photos" off gets scene and aftermath photos of one person,
where today they can show up to four.

### Tagging the reader (Bunnyfeeds)

When the plan puts the reader in the picture, the post tags them for real, the way an opening post
tags a friend beside the poster (`bunnyfeedsTags.ts`):

- Photo Feature marks who the picture shows; Bunnyfeeds reads that mark and sets `READER_TAG`, so
  the reader gets the "tagged" notification (`taggedNote`). Today only about-reader posts set it. As
  for opening picture posts, the caption carries no tag of its own (`tagBlock`: "Unless her post
  carries a picture").
- The replies are the basic crowd (`slotCommentLines`), plus one reply from someone who is friends
  with both the poster and the reader, as `pickTaggedPostFriend` adds a joiner for a tagged friend.
  No one fits: no extra reply. No stakeholders or jealousy thread; those stay with Posts about you.
- The tag code takes Characters; the reader needs a small variant that reads who knows the reader
  (name known, how they feel about the reader). This is a Bunnyfeeds change only, no core hook.

### 2. The request: write, don't decide

`scenePhotoRequest` and `sceneTextRequest` (`src/shared/photoScene.ts`) take the plan and tell
Gemini what was decided, the way the FEED PICTURES block does:

- Who posts it, and the candidates who may be in it, by roster key.
- The roster carries only the poster and the candidates, not the whole cast; the summary still
  names everyone, for the moment.
- The rules the engine now owns leave the prompt: whether to post, who posts, who may post the
  reader, who may be in it. What stays is choosing and writing: the shot, `POSING`, `PEOPLE`, the
  places, the reader's clothes, and Bunnyfeeds' comment lines.
- The schema drops `photo` and `poster`. `people` takes keys from the candidates only.

### 3. The fallback: words instead of no post

Only Gemini can tell whether the scene had a safe, visual moment. So the picture schema gets one
more way out instead of `photo: false`:

- `moment: "picture" | "words"`. With `words`, Gemini writes the caption as a words post and leaves
  the picture fields empty. The engine files it as a words post.
- Only with Bunnyfeeds' Posts about you on. With it off, the post behaves as before 1.11.0: a
  picture, or no post, with Gemini's skip below.
- The prompt asks for an earlier, appropriate moment when the scene ended intimately, and for words
  when the scene has nothing to show that is safe to post, such as only talking. A kiss or sex is
  never on the feed, in a picture or in words, and is not marked intimate either: the prompt only
  asks for what is appropriate to post.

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

It stays its own call in this release, and works the same way: Photo Feature lists who may appear
(the sender's candidates, others who shared the night, and the reader where allowed), up to the
group toggle's limit, and Gemini picks from them from the summary. A DM has no feed tags and no
Bunnyfeeds part. Its engine side already picks the candidates (`aftermathCandidates`), the
sender's timing (`aftermathTiming`) and the framings; Gemini still decides `photo: true/false` from
the summary ("did they sleep together").

It follows the group toggle (see "How many people a photo shows"). Also in this release, this moves
to the engine: when the scene's notes record sex with a candidate,
the engine already knows they slept together, so the prompt stops asking. A partner after an evening
with no sex recorded still leaves it to Gemini.

**Later, not this release:** one call for the feed post and the DM when a DM is due. That needs the
DM part of the answer held until it is due (after a stay-over, the next morning; on a held night,
until the clock reaches the slot), which is new holding code. It is easier once both sides are
"engine decides, Gemini writes".

## Decided

- The group toggle decides how many people every photo shows, the aftermath DM included.
- The engine picks the poster at random, with a poster cooldown; Bunnyfeeds is given her.
- The engine lists the candidates as the slot-intro group is chosen today, at most four with the
  reader; Gemini picks from them from the summary. The aftermath DM works the same way.
- The reader may be in it alone when the poster took it.
- The photo decides who is tagged: everyone in it but the poster.
- The reader in the picture is a real tag with a notification, the basic crowd and one reply from a
  friend of both.
- No intimate flag; the prompt asks only for an appropriate moment, never a kiss or sex.
- A post about the reader is words only when the reader can't be in the picture.
- With Posts about you off, the post behaves as before 1.11.0: a picture or nothing, no words post.
- Gemini keeps a skip, only for scenes that shouldn't be on the feed: a fight, a breakup, bad news,
  embarrassment. "Nothing visual" becomes words where words are allowed.

## Open decisions

1. **Poster cooldown length.** *Suggested:* the about-reader cooldown Bunnyfeeds uses today
   (`ABOUT_COOLDOWN_DAYS`), for every scene post.

## Files

| File | Change |
|---|---|
| `src/shared/photoScenePlan.ts` | New: `planScenePost`, pure |
| `src/shared/photoScene.ts` | Requests take the plan; prompt and schema slimmed; `moment` fallback; checks |
| `src/renderer/stores/photoScene.ts` | `requestScenePhoto` gathers the planner's input, then one call, then file |
| `src/renderer/components/PhotoConfigure.tsx`, `src/renderer/components/PhotoPostSpots.tsx` | "Your place in scene photos" shown as needing the toggle; scene tags friends only |
| `src/renderer/stores/photoGroup.ts` | Share the group search with `companionsFor` rather than copy it |
| `src/shared/photoAftermath.ts`, `src/renderer/stores/photoAftermath.ts` | Sex in the notes answers "slept together"; the prompt stops asking |
| `docs/mods/photo-feature.md` | How the after-scene post is decided; release notes |
| `test/photoScenePlan.test.ts` | New: the planner's rules |
| `test/photoScene.test.ts` | Checks of the slimmed answer |

Bunnyfeeds no longer picks the about-reader poster: `planAboutPost` takes the poster the engine
picked (still checking `mayPostAbout` and its cast cooldown) and plans the thread and crowd for her.
It gains the reader tag above (`bunnyfeedsTags.ts`, `bunnyfeedsData.ts`, `bunnyfeedsCrowd.ts`).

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
- Count the scene-end calls against the posts filed: every call sent files a post, except Gemini's skip for a scene that shouldn't be on the feed.

## Not in this plan

- The slot-intro feed pictures (already engine-decided).
- The reader-in-photo look editor, ppm redraws and the drawing prompt builder.
- The merged feed-and-DM call (above, later).
