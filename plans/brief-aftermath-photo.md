# Brief: Part 3, the aftermath photo

Part 3 of the player-in-photos plan. Parts 1 (Your look) and 2 (the after-scene photo,
`brief-player-in-scene.md`) are built on `mod/photo-feature-kit-sdxl-anima`.

When a scene ends with the reader and a character sleeping together, she texts him right after
the scene with a photo of the moment. It goes to her DM, never the feed. It can be tender (him
asleep in her bed), suggestive (her in his shirt) or, where Explicit photos is allowed, explicit.

## In two steps

- **3a: the kit export, on its own `hooks/` branch from org main.** One function that lets a mod
  send a character's texts as hers. Its own org PR, like `hooks/photo-model-files`.
- **3b: the aftermath photo in Photo**, on `mod/photo-feature-kit-sdxl-anima`, built on 3a.

Each step is one reviewable commit. Photo stays kit-only: `test/kit/boundary.test.ts` must still
pass.

## 3a: `sendLateText`

The kit can file a post (`fileLatePost`) but can't send a text as a character: `noteInThread`
writes a system line, and held replies are core state tied to texts the reader sent.

Add `sendLateText(charId, texts, options?)` to the kit's renderer bridge and hook table
(`renderer:sendLateText`), wrapping the texting loop's private `deliverContactTexts`:

- **What it does:** delivers 1–3 texts as `sender: 'contact'`, the first marked `reachOut`, with the
  normal unread badge and notification. They're stamped with the current slot, or `options.at`.
- **It returns the delivered message ids**, or `[]` when nothing was sent. The caller hangs its
  picture on the last id.
- **It sends nothing** when the game's own reach-out delivery wouldn't:
  - the contact is idle;
  - the reader doesn't have her number (`isFeedContact`);
  - she has blocked him;
  - she has a hangout invitation pending;
  - no game is running, or the run went stale.
- **It writes no save itself**; the slot boundary's save records the texts, as with
  `fileLatePost`.
- **`afterReachOut` doesn't fire**: the caller already knows what it sent.

**Tests:** one for the gate (an idle or blocked contact gets nothing, and `[]` comes back) and
one that the ids come back in order. Update the kit's hook-table docs and `MODDING.md`'s list of
renderer exports.

## 3b: the aftermath photo

### When it's asked

On `slotSettled`, beside Part 2's `requestScenePhoto` and independent of it (**both can happen**:
the feed gets the earlier SFW moment, her DM the aftermath).

Ask only when all of these hold:
- not `lateNight`, a closing cast, a summary (the same summary Part 2 reads);
- `canSendPhotos()`;
- **at least one of:**
  - the ledger's `acts` has a `sex` row, and its `chars` names a closing-cast character;
  - the scene was a night slot and a closing-cast character is the reader's lover, benefits
    partner, or has `hadSex` with him. Gemini then decides from the summary whether they actually
    slept together, and answers no photo otherwise.

Once per slot per run, like Part 2. No week cooldown: it follows what happened.

### Who sends it

One character. When several were in the act, Gemini picks the sender from those named. She must
be someone who could text him: Photo checks `isFeedContact` before asking, so a stranger is never
asked.

### The call

A separate structured call, `aftermathPhoto`, through `completeModStructured` in main and a new
IPC beside `scenePhoto`. The input:
- the summary;
- the candidates, with their roster entries as in Part 2 and their relationship to the reader;
- the engine and its limits;
- the tier ceiling: `explicit` only where `explicitPhotosAllowed`, else `suggestive`;
- whether the reader can be drawn.

The answer is either `{ photo: false }` or:
- `sender`: a candidate's key;
- `texts`: 1–3 short texts in her voice, looking back on the night, the way she'd text him a few
  minutes later. Plain, no stage directions;
- `framing`: `her` | `together` | `him` | `pov`;
- `tier`: `everyday` | `suggestive` | `explicit`;
- `moment`: one sentence for the picture, with no names;
- `readerClothes`, when he's drawn clothed.

`checkAftermathPhoto` validates it like `checkScenePhoto`. Anything that fails a check is no
photo, and so are:
- an unknown sender;
- a tier above the ceiling;
- a framing the engine or the reader can't support.

### What the photo shows (Gemini picks, within the rules)

- **The moments:** after, or, where explicit is allowed, during. During is allowed only at
  `explicit`.
  - her in bed or in his shirt;
  - the two of them tangled in the sheets;
  - him asleep (she took it);
  - a mirror selfie;
  - a moment of the act itself.
- **Framings:**
  - `her`: her alone, a selfie or one she took.
  - `together`: both of them, him drawn from Your look.
  - `him`: him alone, asleep or lying back, taken by her.
  - `pov`: **the reader's point of view** looking at her. At most his hands or body at the edge of
    the frame, never his face. This is the framing whenever he can't be drawn.
- **When he can't be drawn:** the engine's reader switch is off, Your look is empty, or *Draw as*
  is unset. `together` and `him` aren't offered then; `her` and `pov` are.
- **Engines:**
  - **Anima:** all four framings, candid, one or two people.
  - **SDXL:** `her` and `pov` through the single-photo pipeline (`pov` adds the `pov` tag);
    `together` only with ppm installed, as Part 2's posed pair; `him` only through the same
    single pipeline drawing the reader as the subject.
- **The tiers:**
  - The ceiling is `explicit` with Explicit photos on, else `suggestive`. *No NSFW images* forces
    `suggestive`, as DM photos do today.
  - At `explicit`, the reader is drawn with **Nude body** from Your look (the field Part 2 added,
    read only here).
  - At `everyday` or `suggestive` he is clothed: `readerClothes`, else his portrait outfit.
  - Her clothes and nudity follow the existing DM tier rules (`photoGate`, `intimateBrief`'s
    wording).
- **The existing DM-photo rules still apply:**
  - one thing in hand, and the phone counts as one in a selfie;
  - a mirror only where there is one;
  - the light of the place and hour.

### Delivery

1. Draw first, then text. Call `prepare…` for the photo; only once the picture is ready call
   `sendLateText(sender, texts)`. Hang the photo on the last returned id with `setMessagePhoto`.
2. If the draw fails, **send nothing**: an aftermath text that promises a picture and has none
   reads as a bug.
3. If `sendLateText` returns `[]`, drop the picture's file.
4. Use Part 2's run-staleness checks at each await.
5. The photo is an ordinary DM photo afterwards: reroll, redraw, the **i** panel and the lightbox
   all work. The **i** panel shows the prompt only, as everywhere.

### Saves

Nothing new in the save beyond the texts and the message photo, which already have homes. An older
save loads unchanged. A save made while a draw was pending loses that aftermath photo; that's
accepted, as for Part 2.

## Not changing

- Part 2's feed photo, its moment test and the feed's suggestive ceiling.
- Ordinary DM photos and reach-outs.
- The portrait: waist-up and clothed.

## Checks

- **typecheck and tests**, where the backup and zip tests fail in the sandbox on the unchanged
  commit too.
- **New tests, only where save integrity or a pure function needs them:**
  - `checkAftermathPhoto`: the tier ceiling, framing against engine and reader, an unknown sender;
  - the trigger predicate: a sex act, a night partner, and none.
- **Play it in the app:** a dev save, a night scene that ends in bed, End scene. Then check:
  - her texts arrive with the photo right after;
  - with Explicit photos off, the photo is suggestive at most;
  - with the reader switch off, the framing is `her` or `pov`.
