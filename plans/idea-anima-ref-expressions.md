# Expression sprites with Anima and the Ref Adapter: idea

Status: **idea, not started.** Nothing is built. The next step is a test in ComfyUI, outside the
game.

## The idea

Draw a character's seven expression sprites with Anima and the
[Anima Ref Adapter](https://github.com/naudh1r/ComfyUI-Anima-Ref-Adapter) (a fork of
ArcAnima/ComfyUI-Anima-Ref-Adapter), with her neutral sprite as the reference. Only the face is
redrawn, so the neutral sprite's pose and outfit stay as they are. The adapter keeps her face in
the redrawn area: eyes, face shape and hair.

This is for expressions only. Outfits, CGs and Photo Feature's photos are out of scope.

## What the game does today

`assets/workflows/characterExpression.json` redraws the face of the neutral sprite:

- A face-segmentation model (`Anzhc Face seg 640 v2`) finds the face. The mask is eroded by 10
  and feathered.
- The Face Detailer redraws only inside it: denoise **0.5**, 12 steps, cfg 4, `dpmpp_2m_sde`,
  guide size 512, crop factor 3.
- The model is SDXL (`novaAnimeXL`) with the style LoRA, and the character's own LoRA where she
  has one.
- The pose skeleton's ControlNet is in the conditioning. It barely matters for a face redraw.

At 0.5 the face mostly keeps its features. Strong expressions (open mouth, closed eyes, crying)
want more denoise, and a character with no LoRA then drifts away from herself.

## What the adapter would add

- **Stronger expressions without drift.** The reference holds her face at a denoise high enough
  for a big expression.
- **No LoRA needed** for one face across the seven sprites.

## The adapter

- One node, **Anima Ref Adapter**: model, VAE, reference image and the adapter LoRA in, a model
  out to the sampler. It goes after any other LoRA. Settings: `ref_guidance` 4.5,
  `ref_end` 1.0, `correction` `apg`, `ref_megapixels` 1.0.
- Weights: `anima_ref_adapter_v2_r64.safetensors`, 183 MB, downloaded into `models/loras` on
  first use. Anima itself also needs its Qwen3-0.6B text encoder and the Qwen-Image VAE.
- Time: on an 8 GB RTX 3060 Ti at 832x1216, about 65 s per image instead of 33 s, or 50 s at
  `ref_guidance` 1. A face crop at guide size 512 costs far less.
- Weaker points: small details such as earrings, scars and unusual skin tones are often lost,
  and it carries identity much better than style.
- Licence: the node is Apache-2.0. The weights are under the CircleStone Non-Commercial License.
- Development of the adapter is paused.

## Open questions

1. **Style.** An Anima face on an SDXL sprite may look painted differently, even feathered. It
   is cleanest when the neutral sprite is drawn with Anima too. Since expressions only repaint
   that one sprite, the neutral sprite can be drawn without the pose skeleton. Whether every
   character's sprite still needs the same framing is a separate question.
2. **The reference.** The Face Detailer crops around the face and enlarges it, so the model sees
   a close-up. A full-body reference may give the adapter little to hold on to, and a crop of the
   neutral sprite's face may work better.
3. **The graph.** The adapter's model replaces the Face Detailer's model. Anima's text encoder
   replaces SDXL's for the prompt, and the ControlNet is dropped. The Face Detailer should take
   any model, but that is not yet seen with Anima.
4. **Inpainting.** Anima has no dedicated inpainting model that we know of. The Face Detailer's
   masked redraw works with any model, and blends well at low to medium denoise. How far the
   denoise can go before the edge shows is part of the test.

## The test

In ComfyUI, with one character's neutral sprite:

- The seven expressions at denoise 0.5 and about 0.7.
- Each with and without the adapter.
- With the adapter, the reference as the full sprite and as a crop of her face.
- Once with an SDXL neutral sprite and once with an Anima one.

Look at whether the face stays hers, whether the expression reads, and whether the edge of the
redraw shows.

## If it works

The Anima graph would sit beside `characterExpression.json` and run only when the adapter is
installed on the player's ComfyUI. Where it lives, core or a mod, is decided after the test.
