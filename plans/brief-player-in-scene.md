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

## Open questions

1. **When is the photo taken?** Today it is written as the scene begins. A photo of the reader
   with someone fits better once the scene has happened: Gemini could sum up the scene and pick
   the moment. That changes the trigger, the brief, and when the post appears on the feed.
2. **Does the reader always appear, or only sometimes?** For example: always when the switch is
   on, only when the reader did something with that person, or Gemini decides.
3. **How does the reader count against the cap of four?** Does the reader take one of the four
   places, or join on top of three friends?
4. **Who took the photo?** A selfie by the poster with the reader in it, or a photo somebody
   else took. This changes the prompt's framing rules (the selfie arm, who is left out).
5. **Is the cooldown per group with or without the reader?** If the reader is in most scene
   photos, a group including the reader could repeat often.
6. **How is the reader named in the prompt?** Like the others, by their look ("the guy with blue
   hair"), and never by name. With they/them, the **Draw as** choice decides.
7. **Who may appear with the reader?** Anyone in the scene, or only friends and partners, as
   with group photos today.
8. **How explicit can a scene photo with the reader be?** Feed photos never go past suggestive.
   The reader's Nude body field matters only for Part 3, unless scene photos may go further.
9. **Where can the player see what was drawn?** The info panel already shows the prompt. Should
   the reader's clothes from Gemini also be shown, or saved anywhere?

## Not in Part 2

- **Part 3: the aftermath photo.** After private time together, the character sends an explicit
  photo in DMs only, never on the feed, and only where Explicit photos is allowed. The reader is
  drawn from the look fields, with Nude body. Its trigger and who appears in it still need
  designing; it depends on Part 2's Nude body field.
- **LoRAs on Anima** for characters or the reader. Deferred as in Part 1: a LoRA trained for the
  other base model draws a broken picture with no error, so it needs a header check first.
