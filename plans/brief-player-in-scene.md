# Player in scene photos: brief

Part 2 of the player look work. Part 1, **Your look** and the reader's portrait, is built on
`mod/photo-feature-kit-sdxl-anima` (see `plan-player-portrait.md`). This brief collects what is
already decided and what still needs deciding before a plan is written.

## Goal

The reader can appear in Photo's scene photos, beside the characters they spent the scene with,
drawn from the same look as their portrait.

## Settled

- **Anima only.** A new switch, in Configure's **Anima** section only, turns it on. SDXL photos
  never include the reader. With the switch off, nothing changes from 1.10.0.
- **Scene photos only.** One photo per scene at most, as today. Feed photos of a time slot and DM
  photos stay as they are. Part 3 is the only place the reader appears in a DM.
- **The look stays fixed.** Head, Head accessories and Body come from **Your look**, the same
  fields the portrait uses.
- **Gemini dresses the reader.** The photo request asks Gemini for the reader's clothes as well,
  suited to both the situation and the place: swimwear at the pool, a uniform in P.E., everyday
  clothes elsewhere. These clothes go through the same tag cleanup as a character's outfit.
- **Fallback clothes.** With no clothes from Gemini, Photo uses the reader's Upper body and
  Lower body fields.
- **Two new fields in Your look, shown only while the switch is on**, each with a die, a lock
  and a pool that follows gender, like the other four:
  - **Lower body**: trousers, skirt, shoes. Used only for the fallback.
  - **Nude body**: the pubic area and other bare-body details. Read only where Explicit photos
    is allowed. Part 3 uses it.
  Both are kept in `look.json` beside the others. Part 1 already reads unknown keys there as
  absent, so saves made before Part 2 load unchanged.
- **The portrait stays as it is.** Waist-up, always clothed, the four Part 1 fields only.
- **No LoRA on Anima.** As in Part 1, the reader's LoRA is SDXL only, and SDXL never draws the
  reader into scenes, so the reader has no LoRA in a scene photo.

## Builds on

- **Group photos** (Configure → Anima): a scene photo shows up to three friends today, picked
  from the scene's cast, with the one-week cooldown for the same group. Each person is named by
  their look ("the girl with black hair") in one sentence with their clothes and pose.
- **`playerPerson`** in `src/shared/photoPlayerLook.ts` already turns the look into a person the
  prompt builders accept.
- **The scene's group photo** is written as the scene begins (`src/renderer/stores/photoGroup.ts`)
  and posted on one character's feed.

## Decisions (settled with naudh1r)

1. **Taken after the scene.** When the scene ends, Gemini sums up what happened and picks the
   moment to show. The photo is posted on the feed then, not as the scene begins.
2. **It replaces today's scene photo while the switch is on.** One photo per scene. With the
   switch off, the start-of-scene group photo works as in 1.10.0.
3. **Gemini decides who is in it**, from its summary of the scene: whether the reader appears,
   and which characters. The reader is in it only when the moment involved them.
4. **The cap stays at four**, the reader included: the reader plus up to three characters.
5. **Candid, never a selfie.** It shows what they were doing (playing pool, darts, eating
   together), not people posing for the camera. Nobody holds a phone and nobody looks at it.
6. **The poster is picked at random** from the scene's characters, never the reader, and the
   poster is always in the photo. The caption is in the poster's voice.
7. **The post's tags** list the handles of everyone else in the photo, the reader included and
   the poster left out, in one horizontal row.
8. **The week cooldown applies** to groups with the reader too. Gemini is told up front which
   groups are on cooldown, so it picks other people or another moment. If nothing fits, the
   scene has no photo.
9. **Feed rules for explicitness**: suggestive at most, as on every feed photo. Nude body is
   never used here; it is for Part 3.
10. **The reader is named by look**, never by name, like everyone else in an Anima group prompt
    ("the guy with blue hair"). With they/them, **Draw as** decides. If Draw as is not set, the
    reader is left out of the photo.
11. **The clothes Gemini picks** are part of the photo's recorded prompt, visible and editable in
    the info panel. They are not saved to Your look or anywhere else.

## How a scene ends (investigated)

From the code (`test/org-main-after-hours`) and a play log:

1. A scene reply sets the end, or the reader presses End scene (`endScene()` in `gameLoop.ts`).
2. The game sends the **closing call** (`'closing'` spot, built by `castScenePrompt` in
   `scenePrompt.ts`): "This scene is over now". Gemini writes a short goodbye and a `summary`
   field, a recap of the whole scene. That summary is what the player later sees in the log.
3. The scene ledger is written (memories, events, acts), `slotSettled` runs, and the clock moves.

## How Part 2 works (decided: a separate call fed the summary)

The closing call is left untouched, and no core change is needed.

1. **Photo hears the closing reply** through `sceneReplyLanded` (`spot.spot === 'closing'`). It
   reads `reply.summary` and the scene's cast. This lands before the save that pays for the
   reply.
2. **The game's own checks come first**, with no call made when any fails: the switch is on,
   the engine is Anima, Photo generation is on, the scene had a cast (not solo), today's cap is
   not used up, and a poster is possible.
3. **Photo makes its own small call** with `completeModStructured` (already in the kit), using
   the summary and the roster below. It answers either "no photo" or one photo: the moment, who
   is in it, the reader's clothes if the reader is in it, and the caption.
4. **Photo files the post** with `fileLatePost` on the poster's feed, and the picture is drawn like
   any waiting feed picture.

**If the game closes during step 3**, that scene's photo is lost, nothing else. The waiting
request should be recorded in Photo's mod data first if that turns out to matter.

### Who is who

The summary names people by their first names, the reader included (in the example below, the
reader is "Minato"), so the call needs a roster that maps every name to a person:

- **The reader**: their first name as the summary uses it, marked as the reader; their handle;
  and their look from Your look (Head, Head accessories, Body). With they/them, Draw as gives
  the gender; with Draw as unset, the reader is listed as "not to be drawn".
- **Each character in the scene's cast**: a stable key (their `charId`), first and last name,
  gender, handle, their saved look and everyday clothes, and their relationship to the reader
  and to each other (friend, partner). The key is what Gemini returns, never a name, so two
  people with the same first name can't be confused.
- **Anyone named in the summary who isn't on the roster** (a coach, a stranger) can't be in the
  photo.
- **Which groups are on cooldown**, as sets of keys, so Gemini avoids them.

Gemini returns keys for the people in the photo (the reader as `reader`). The game then checks:
every key is on the roster, the cap of four, the cooldown, and the reader only when Draw as
allows. It **picks the poster at random** from the characters Gemini put in the photo, never the
reader. The caption is written for that poster afterwards, or Gemini writes one caption per
character in the photo and the game keeps the poster's.

### The moment test (in the call's brief)

- **Post it** when the moment shows people doing something together, and someone there could
  have taken a quick candid: studying side by side, shooting pool, air hockey, cooking, a game
  night, walking to class.
- **Don't post it** when nothing visual happened (only talking, a phone call), when someone is
  upset, sick or embarrassed, during an exam or a test, or when the moment was intimate or
  explicit. Those belong in DMs, and Part 3.
- **No photo is a normal answer.**
- **Candid, not posed**: mid-action, nobody looking at the camera, nobody holding a phone.
- **The reader is in it** only when the moment is something the reader did with them.

### Example

The summary: at BTB Arcade, Minato beat Lina at hoop-shot, things got intimate in the photo
booth with Roxy egging them on, then Minato won air hockey 5–4.

- Good: Minato and Lina mid-match at the air hockey table, Lina leaning in to block. Lina is the
  only character in it, so Lina posts it, tagging the reader. Roxy isn't in that moment.
- Not on the feed: anything from the photo booth.

| Scene | Photo? | Reader in it? |
|---|---|---|
| Studying together in the library | Yes | Yes |
| Pool with Emilio and Kai | Yes | Yes, mid-shot |
| Lina sings karaoke, the reader watches | Yes | No |
| Gym midterm, Lina with cramps | No | – |
| An argument or a breakup | No | – |

### Cap

**One after-scene photo per day**, the first scene that qualifies. Easy to change later.

### Still to check while planning

- Scenes that end in a held late night or a stay-over: confirm the closing reply still lands
  through `sceneReplyLanded`.
- Where the reader's handle is read for the tag row.
- Whether characters' handles and relationships are already in Photo's game facts, or need
  reading from the save.

## The tag row

Today a feed photo of two shows one tag chip, the friend's handle, from the person button at the
bottom of the picture. Part 2 puts one chip per person in the photo except the poster, the
reader's handle included, side by side in one row, centred at the bottom, wrapping or shrinking
when the handles are long.

## Example of what not to make

A pool hall photo where both people sit side by side, smiling at the camera, with the tables only
as background. Part 2 shows them mid-game instead: one lining up a shot, the other watching,
nobody looking at the camera.

## Not in Part 2

- **Part 3: the aftermath photo.** After private time together, the character sends an explicit
  photo in DMs only, never on the feed, and only where Explicit photos is allowed. The reader is
  drawn from the look fields, with Nude body. Its trigger and who appears in it still need
  designing; it depends on Part 2's Nude body field.
- **LoRAs on Anima** for characters or the reader. Deferred as in Part 1: a LoRA trained for the
  other base model draws a broken picture with no error, so it needs a header check first.
