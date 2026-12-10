# Photo Feature 1.11.0: a character's own Anima LoRA

Status: **planned, not started.** Photo-only: no core PR, the same kit as 1.10.0.

## Why

The LoRA on a character in the game is an SDXL LoRA: sprites, CGs and SDXL photos use it. Anima
can't load it, so an Anima photo draws everyone from their words alone, and a character the player
added loses her look there. The one Anima LoRA today is Configure's, over the whole picture.

## The fields

- **Anima LoRA (photos)** in Manage Characters, under Generation, beside body details. It goes
  inside Photo's own `editorField` component, read and written with body details, so no new hook.
- Its list is the LoRAs in ComfyUI's `models/loras` (`comfyModelFiles('loras')`, as Configure's
  lists). Photo can't tell an Anima LoRA from an SDXL one: the player picks the right kind.
- A **weight**, 1.0 by default.
- A **trigger word**, optional, under it.
- Saved in Photo's own data on the character, beside body details. The game's LoRA field is
  untouched.
- The same three in **Your look**, for the player.
- The row shows whenever Photo is on, whichever engine is chosen.

## A photo of one

- That person's Anima LoRA is loaded alongside Configure's Anima LoRA, if both are set.
- The trigger word starts that person's description, before their look, and only when their LoRA
  is used.
- The info panel shows the LoRA; the trigger word is in the prompt, editable before a redraw.
- A redraw checks the LoRA is on ComfyUI and asks first when it would lose or change it, as SDXL's
  does.

## A photo of two or more

One prompt and one sampler can't give each person their own LoRA: loaded together, every look
bleeds into everyone. So:

- **No one pictured has an Anima LoRA:** drawn as now, with every placement.
- **Someone does:** drawn with ComfyUI-ppm's `AttentionCouplePPM`, which supports Anima. Each
  person's description is tied to a region, then each person with a LoRA gets a masked pass over
  their region with their LoRA and trigger word (as `withHalfLoras` does for SDXL's halves).
  People without one are left as drawn.
- Without ComfyUI-ppm installed, such a photo falls back to words only.

### Regions

ppm's regions are masks of any shape (`LatentToMaskBB` boxes as fractions of the picture), and
they may overlap. Where they overlap, both prompts shape the same pixels and the looks can mix; a
masked LoRA pass over an overlap repaints it with that LoRA. So:

- **Side by side:** a vertical strip each. Ships in 1.11.0.
- **One in front, one behind:** the front person gets a large box low in the picture, the one
  behind a smaller one higher and to the side. The front person owns the overlap: theirs is the
  whole box, the one behind loses the overlap. Ships in 1.11.0.
- **On top or underneath:** horizontal bands, one over the other, in a wide picture. Waits until
  tests show the looks don't mix.

## To try before release

On a real ComfyUI with real scenes:

- the strength of the masked LoRA pass (SDXL's is denoise 0.35);
- whether people stay in their regions, side by side and front-and-behind;
- whether the overlap of front-and-behind mixes the two.
