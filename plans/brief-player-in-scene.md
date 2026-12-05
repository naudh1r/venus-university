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

1. A scene reply sets the end, or the reader presses End scene (`endScene()` in
   `gameLoop.ts`). `afterSceneReply` reports that reply with `ending: true`.
2. The game sends the **closing call** (`'closing'` spot, built by `castScenePrompt` in
   `scenePrompt.ts`). Its prompt says "This scene is over now", and Gemini writes a short goodbye
   plus a `summary` field: a recap of the whole scene in the third person, "the reader". The log
   has one closing call per cast scene.
3. The scene ledger is written (memories, events, acts), then `slotSettled` runs, then the clock
   moves on.

**Where Part 2 hooks in, with no new core hook needed:**

- `requests.scene` already extends the closing call, as it extends the opening call for today's
  group photo (`withGroupPhotoRequest` in `photoGroup.ts`). Photo adds its post field there: the
  moment to show, the people in it, the reader's clothes, and the poster's caption. Gemini fills it
  in the same call that writes the summary, so the photo comes from the whole scene at no extra
  call.
- `sceneReplyLanded` reports the closing reply with `spot.spot === 'closing'`, after its lines
  are on the transcript and **before the save that pays for it**. Photo files the post there with
  `fileLatePost`, so a game closed after the reply keeps the post and its waiting picture, as
  other waiting pictures already are.

**One gap, worth a one-line core change:** the `requests.scene` hook is handed `{ cast, state,
query }` but not which scene call it is. Photo could guess from the schema (only the closing call
asks for `summary`), but that breaks silently if the schema changes. Adding the `SceneSpot`
(`'opening' | 'continue' | 'closing' | 'solo'`) to that context fixes it; it would join the hooks
PR on `hooks/photo-model-files`.

**Still to check while planning:**

- Solo scenes (`'solo'` spot) have no cast, so no scene photo.
- A scene that ends in a held late night or a stay-over: confirm the closing call still runs
  before the night is held.
- How the reader's handle is read for the tag row.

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
