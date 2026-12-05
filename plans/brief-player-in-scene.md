# Scene photos after the scene, and the reader in them: brief

Part 2 of the player look work. Part 1, **Your look** and the reader's portrait, is built on
`mod/photo-feature-kit-sdxl-anima` (see `plan-player-portrait.md`). Everything below is settled
with naudh1r.

## Goal

A scene the reader played gets its photo **after** it ends, chosen from what actually happened,
posted by one of the characters looking back on it. The reader can be in it, drawn from the same
look as their portrait: on Anima in a candid photo of up to four, on SDXL in a posed photo of two.

## In two steps

- **2a: the after-scene photo, characters only, both engines.** Replaces today's start-of-scene
  group photo. Lets the summary call's judgement be play-tested before the reader is involved.
- **2b: the reader in scene photos.** One switch per engine, the reader on the roster, and two
  new Your look fields.

Each step is one reviewable commit.

## What changes and what doesn't

| Photo | After Part 2 |
|---|---|
| A scene the reader played, with one or more characters | **New**: the after-scene photo |
| A solo scene | None, as today |
| The slot's feed photos (characters posting from elsewhere, alone or with friends there) | Unchanged (`slot-intro`) |
| DM photos | Unchanged |

**Today's start-of-scene photo request is removed.** `requests.scene` (`withGroupPhotoRequest`
in `src/renderer/stores/photoGroup.ts`) stops adding its post field and brief lines, and
`afterSceneReply` (`fileGroupPhoto`) stops filing it. The scene's opening and continuation calls
go out exactly as the game builds them. Group posts already on the feed stay as they are, and
older saves keep working.

The slot's feed photos and the after-scene photo **share the week cooldown**: a group that posted
from either path can't post again for a week.

## How a scene ends (investigated)

From the code and Codex's preflight at `93a48e0d`:

| How the scene ends | Closing call (`sceneReplyLanded`, `'closing'`)? | `slotSettled`? |
|---|---|---|
| A normal ending with a goodbye | Yes | Yes, with the closing cast |
| The reader presses **End scene** | **No**: the ledger writes the recap instead (`runEnding(false)`) | Yes, with the closing cast |
| A held late night (texting only, no scene) | No | Yes, with an empty cast and `lateNight` set |

So the trigger is **`slotSettled`**, the one hook every scene ending reaches. The summary is filed
during the ending (`setSceneSummary`), before `slotSettled` runs.

## How the after-scene photo is made

The closing call is left untouched. **No core change is needed.**

1. **Photo hears the ending** through `slotSettled`. It skips a held late night (`lateNight` set)
   and an empty closing cast. It reads the scene's summary from the state it is handed
   (`before.sceneSummary`), falling back to the ledger's recap, and the closing cast.
2. **The game's checks come first**; no call is made when any fails:
   - Photo generation is on;
   - the scene had a cast (not solo);
   - this time slot hasn't had its after-scene photo (**one per slot**, as today's scene photo).
3. **Photo makes its own call** with `completeModStructured` (already in the kit): the summary,
   the roster, and the engine's brief. The answer is "no photo" or one photo. `slotSettled` is
   synchronous, so the call is started there and not waited on.
4. **The game checks the answer** (see below), picks the poster, and **files the post** with
   `fileLatePost` on the poster's feed. The picture draws like any waiting feed picture.

If the game closes during step 3, that scene's photo is lost, nothing else. The post appears
after the scene, around the landing, with its picture still drawing. Confirm while building that
the summary is already filed at `slotSettled` on both endings (goodbye and End scene).

### Who is who

The summary names people by first name, the reader included (in the example below, the reader is
"Minato"). The call gets a roster that maps each name to a key:

- **The reader** (2b, with that engine's switch on): listed under both labels the summary may use,
  **"the reader"** (what the closing prompt asks for) and their **first name** (which summaries
  also use), both mapped to the key `reader`; handle; their look (Head, Head accessories, Body). With they/them, Draw as gives the
  gender; with Draw as unset, the reader is listed as not to be drawn.
- **Each character in the scene's cast**: key (`charId`), first and last name, gender, handle
  (`characterInfo`), saved look and everyday clothes, relationship to the reader
  (`characterInfo`) and to each other (`npcRelationships()`).
- **Anyone named in the summary but not on the roster** (a coach, a stranger) can't be in the
  photo.
- **Groups on cooldown**, as sets of keys.

Gemini answers with **keys, never names**, so two people with the same first name can't be
mixed up. Looks always come from the saved records, so Gemini can't change anyone's appearance.

### Checking the answer

- Every key must be on the roster; unknown keys are dropped.
- At most four people on Anima, two on SDXL; the reader only when that engine's switch and Draw
  as allow; two on SDXL only with ppm available.
- The group must not be on cooldown; if it is, no photo.
- **The poster is picked at random** from the characters in the photo, never the reader. The
  poster is always in the photo.

### The moment test (both engines' briefs; SDXL's photo of two is posed instead, below)

- **Post it** when the moment shows people doing something together that someone there could
  have caught in a quick candid: studying side by side, shooting pool, air hockey, cooking, a
  game night, walking to class.
- **Don't post it** when nothing visual happened (only talking, a phone call), when someone is
  upset, sick or embarrassed, during an exam or test, or when the moment was intimate or
  explicit. Those belong in DMs, and Part 3.
- **No photo is a normal answer.**
- **Candid, never a selfie, never posed**: mid-action, nobody looking at the camera, nobody
  holding a phone. Someone off camera took it.
- **Feed rules**: suggestive at most. Only a safe-for-work moment goes on the feed.
- **A scene that ended intimate** can still post an earlier safe-for-work moment from it (pool,
  then back to her room: the pool photo can go on the feed). The intimate part is never shown or
  hinted at on the feed; it is Part 3's, as her DM.
- **The reader is in it** only when the moment is something the reader did with them.

### The caption looks back

The caption is the poster's own words **after the scene**, about how it turned out: who won, what
they did, how it ended. It never announces what is about to happen, the way today's
start-of-scene post does, and it never mentions or hints at anything intimate or private from
the summary, including how the scene ended.

- Start-of-scene, as today: "arcade with lina, she thinks she can beat me 😏"
- After the scene: "lost 4–5 at air hockey and now i owe him. never again 😤"

Gemini writes one caption per character in the photo, and the game keeps the poster's, so the
caption always matches the poster picked.

## Per engine

The engine is the one Configure has **when the scene ends**. The two briefs and schemas differ;
everything around them is shared.

| | Anima | SDXL |
|---|---|---|
| People | 1–4, the reader included in 2b | 1 candid, or 2 posed side by side (ppm), the reader included in 2b |
| Style | candid, mid-action | one person: candid; two: posing together, side by side |
| Gemini writes | the place, then each person's key and action, the reader's clothes, captions | one sentence per person in the photo (place, clothes, pose, hands, how close), the reader's clothes, captions |
| Prompt built by | Photo's Anima group builder: each person named by look, one sentence each | Photo's existing SDXL pipeline: one person, or a photo of two with ppm, a half each |
| Roster sent | the cast, plus the reader in 2b | the cast, plus the reader in 2b |

### SDXL: one candid, or two posing together

ppm draws two people side by side, each in their own half, which suits a posed shot, not people
interacting. So SDXL's choices are:

1. **Two, posing together**, side by side, facing the camera, in the place the scene happened,
   at its end. Only when ppm is available and the pair isn't on cooldown. Either two characters,
   or **the reader and one character** (2b, SDXL switch on), in which case the character posts it.
2. **One character, candid**, mid-action, by the moment test above.
3. **No photo.**

Whether a pair would pose together is Gemini's judgement, from the pair's relationship and how
the scene went between them:

| Pair | Pose together? |
|---|---|
| A couple (the reader and a partner, or two characters) | Likely |
| Two girls who are friends | Common |
| Two guys who are friends | Sometimes, more after a fun moment than a quiet one |
| A girl and a guy who are friends | Unlikely, unless they're close |
| Rivals, exes, people who just met | Rarely |
| The scene went badly between them | No |

A posed photo still comes at the end of the scene, and its caption still looks back: "we survived
the arcade 😂". Without ppm, SDXL is always one character or none.

An Anima answer for the arcade example:

```
photo: yes
place: "a neon-lit arcade, at the air hockey table"
people:
  - key: reader    action: "leaning over the table, mid-strike"    clothes: "black hoodie, jeans"
  - key: <Lina's charId>   action: "lunging to block the puck, laughing"
captions: { <Lina's charId>: "lost 4–5 at air hockey and now i owe him. never again 😤" }
```

The game swaps each key for the person: `reader` through `playerPerson` (Part 1), with Gemini's
clothes in place of Upper body; Lina from her saved character. The Anima builder then writes,
for example: *the guy with blue hair, in a black hoodie and jeans, leaning over the air hockey
table mid-strike; the girl with brown hair in a side ponytail, in her cardigan, lunging to block
the puck, laughing; a neon-lit arcade, candid.*

## 2b: the reader

- **One switch per engine, off by default**, because they do different things:
  - Configure's **Anima** section: the reader may appear in candid scene photos of up to four.
  - Configure's **SDXL** section: the reader may appear in posed scene photos of two, with one
    character. Needs ppm, like Two in one photo.

  With an engine's switch off, the reader never appears on that engine, and scene photos still
  come after the scene.
- **The reader's look** comes from Your look: Head, Head accessories and Body stay fixed.
- **The reader's clothes** come from Gemini, suited to the situation and the place, through the
  same tag cleanup as a character's outfit. With none from Gemini, Upper body and Lower body
  are used. The clothes are part of the photo's recorded prompt, visible and editable in the
  info panel, and saved nowhere else.
- **The reader is named by look**, never by name, like everyone else in a photo prompt.
- **The reader's LoRA** from Your look is used for the reader's half on SDXL, as a character's
  LoRA is for theirs. No LoRA for the reader on Anima, as in Part 1.
- **Draw as** gives the gender with they/them on both engines; with it unset, the reader is
  left out.
- **Two new Your look fields, shown only while either switch is on**, each with a die, a lock and a
  pool that follows gender:
  - **Lower body**: trousers, skirt, shoes. Used only for the fallback clothes.
  - **Nude body**: the pubic area and other bare-body details. Read only where Explicit photos
    is allowed, and only by Part 3; never in scene photos.

  Both are kept in `look.json`. Part 1 already reads unknown keys there as absent, so looks
  saved before Part 2 load unchanged.
- **The portrait is unchanged**: waist-up, always clothed, the four Part 1 fields.

## The tag row

Today a feed photo of two shows one tag chip, the friend's handle, from the person button at the
bottom of the picture. Part 2 shows one chip per person in the photo except the poster, the
reader's `@firstname` included, side by side in one row, centred at the bottom, wrapping or shrinking
when the handles are long.

## Example of what not to make

A pool hall photo where both people sit side by side, smiling at the camera, with the tables only
as background. Part 2 shows them mid-game instead: one lining up a shot, the other watching,
nobody looking at the camera.

## Worked example

The summary: at BTB Arcade, Minato beat Lina at hoop-shot, things got intimate in the photo booth
with Roxy egging them on, then Minato won air hockey 5–4, and Lina agreed to come over Tuesday.

- **Good**: Minato and Lina mid-match at the air hockey table. Lina is the only character in it,
  so Lina posts it and tags the reader. The caption looks back on losing.
- **Not on the feed**: anything from the photo booth.

| Scene | Photo? | Reader in it? |
|---|---|---|
| Studying together in the library | Yes | Yes |
| Pool with Emilio and Kai | Yes | Yes, mid-shot |
| Lina sings karaoke, the reader watches | Yes | No |
| Gym midterm, Lina with cramps | No | – |
| An argument or a breakup | No | – |

## The reader's handle

The game saves no handle for the reader. Photo shows the reader's tag as **`@` plus their first
name**, lowercase (`@minato`), on the tag row and wherever the roster needs it.

## Not in Part 2

- **Part 3: the aftermath photo.** When a scene ends intimate, the character sends the photo as a
  DM reach-out to the reader, never on the feed, and only where Explicit photos is allowed. The
  reader is drawn from the look fields, with Nude body. To be designed later: its trigger, who
  appears, and how it fits with the same scene's feed photo.
- **LoRAs on Anima** for characters or the reader. Deferred as in Part 1: a LoRA trained for the
  other base model draws a broken picture with no error, so it needs a header check first.
