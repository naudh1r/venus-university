# Player look and portrait: plan

Status: design agreed with naudh1r. No code written yet. This plan is the handover for a new
session; read it whole before starting.

Two deliverables:

- **Core hook** in the same org-core PR as `comfyModelFiles` (branch `hooks/photo-model-files`),
  as its own commit so a reviewer can take or drop it separately.
- **Photo Feature** player look and portrait, shipped inside the unreleased Photo 1.10.0. Commit
  it on top of `mod/photo-feature-kit-sdxl-anima` as its own commits. If review stalls the hook,
  those commits come out and become 1.11.

The house rules are in the repo's CLAUDE.md, DESIGN_GUIDE.md and UI_STYLE_GUIDE.md: skim the
design guide, follow the style guide for anything on screen, and keep tests to save integrity
and pure functions. Commits are signed as Naudh1r and pushed only to the fork (`fork` remote).
Never open PRs: naudh1r opens them.

## What the player gets

1. A small button at the **top right** of the player's avatar. The ✕ at the bottom right stays
   as it is. The button shows in-game on the Bunnyboard Profile page only, and only while Photo
   is on. It is not on the New Game application, which has no playthrough yet to keep the look in.
2. Clicking it opens Photo's **Your look** popup, with four tag fields:
   - **Head**: hair colour, length and style, eye colour, face details.
   - **Head accessories**: glasses, earrings and similar.
   - **Body**: skin tone, build (for example muscular, slim, chubby), height.
   - **Upper body**: top, jacket, necklace.

   Upper body is the avatar's clothes. There is no Lower body field in this part: it arrives
   with Part 2's switch (see Later parts). There are no outfit sets.
3. Every field is plain editable text. 🎲 rerolls that field from its pool, and 🔒 keeps it
   during **Reroll all**. Pools follow the player's gender.
4. **Draw** renders an upper-body portrait with the current engine, using only Head, Head
   accessories, Body and Upper body. The background is a soft, blurred everyday place, and the
   player is always clothed.
5. **Redraw with new seed** and **Redraw with same seed** behave as in Photo's info panel.
   Every draw uses the engine chosen in Configure (SDXL or Anima) at that moment, with that
   engine's checkpoint, sampler and style LoRA. The
   sidecar records the engine. As in the info panel, **Redraw with same seed** is hidden when the
   portrait was drawn by the other engine, and the LoRA warning applies.
6. **LoRA**: one optional LoRA and weight for the player, exactly like a character's LoRA in the
   base game. The field shows **only while SDXL is the engine in Configure**. With Anima it is
   hidden, but its value stays saved and comes back if SDXL is chosen again. It's a picker over `models/loras` (via `comfyModelFiles`) plus a weight, kept in
   `look.json`. It goes on the stand-in character's `lora`, in the same shape as `Character['lora']`,
   so `characterLoraOf` reads it unchanged. It follows the same rules as a character's LoRA:
   - **SDXL:** the portrait loads it.
   - **Anima:** it isn't used. Anima uses only Configure's style LoRA, as it does for characters.
   - **Group or scene photos later:** it isn't used, as for characters.
7. **Set as profile picture** hands the drawing to the game's own crop modal. The player frames
   the face and saves, and the game keeps its own copy exactly as with an upload. Cancelling
   changes nothing.

There are no new switches. See Later parts at the end for where this is heading.

## Part A: core hook (`hooks/photo-model-files`, second commit)

The avatar is drawn by one shared hook, `useReaderPicture(theme, home, inputId)` in
`src/renderer/components/ReaderPictureArch.tsx:28`. It returns `{ arch, modals }`, and both
`ProfilePage` (`BunnyboardModal.tsx:1631`) and `PlayerNameModal` (`PlayerNameModal.tsx:147`) use it.
The seat is `.vu-reader-arch-seat`, 120×144 with `position: relative`. The ✕ is
`.vu-reader-arch-seat > .vu-x` at `top: 116px; left: 92px` (`ReaderPictureArch.css:34-38`).
At present no kit API touches the avatar or the crop modal, except the read-only
`playerProfilePicture`.

**One new renderer hook, `readerPictureAction`** (name agreed):

- **Row:** `kind: 'add'`, `since: '0.8.0'`, dispatch `readerPictureActions`, in
  `packages/modkit/src/shared/hookTable.ts` next to `contactTab` (:110).
- **ModHooks:** `readerPictureAction?: ComponentType<ReaderPictureActionProps>`, in
  `packages/modkit/src/renderer/hooks.ts`, with its dispatcher beside `contactTabs` (:1269). The
  host export goes in `packages/modkit/src/host/renderer.ts`.
- **Props:**
  ```ts
  interface ReaderPictureActionProps {
    theme: ScreenTheme
    /** Where the avatar is: the open playthrough's profile, or a New Game application. */
    place: 'game' | 'new-game'
    /** Opens the game's crop modal on this picture, as if the player had uploaded it. */
    offer: (picture: Blob) => Promise<void>
  }
  ```
  Passing `offer` to the component, instead of adding a global kit function, keeps it bound to
  the avatar it was drawn on, and so to the right `PictureHome` (game or application). It also
  needs no new `KIT_APIS` entry.
- **`offer` implementation** in `useReaderPicture`: run the blob through the same path as a
  picked file. `openPickedPicture(file)` (`stores/loop/profilePicture.ts:~108`) checks type and
  size, downsizes to `PROFILE_SOURCE_MAX_SIDE` and gives a `ReaderPicture`. Then call
  `setPicked(next)` and `setPanel('framing')`. Wrap the Blob as a `File` or split out a Blob
  variant; keep the type and size checks.
- **Drawing:** core draws each on-mod component in `.vu-reader-arch-seat`, inside
  `<SlotBoundary slot="readerPictureAction" modId=…>`, at the top right, mirroring the ✕. That
  is about `top: 0; left: 92px`, using the same 40px `.vu-x`-style circle without the danger
  colour. Several mods stack downward; only the first is likely in practice.
- **Docs and kit bookkeeping:**
  - MODDING.md: a hook table row near `contactTab` (:1322), plus a short section on `offer`.
  - `packages/modkit/CHANGELOG.md` Unreleased: one line.
  - `npm run report` in `packages/modkit`, to refresh `api/renderer.api.md` and `api/shared.api.md`.
- **Tests:**
  - A `PROBES` entry in `test/kit/contract.test.ts` (:409), where typecheck forces it. The "asked
    somewhere in the game" grep needs the dispatcher used from `ReaderPictureArch.tsx`.
  - Nothing else: no tests for the wording or the layout.

Check: `npm run typecheck`, `npm test` (the backup and characterTransfer failures are
machine-only and also fail without the change), and `npm run -s report:check` in `packages/modkit`.

## Part B: Photo Feature

### Storage (Photo's mod data only)

- **Folder:** `mod-data/photo-feature/_player/`. The leading `_` fails `SAFE_CHAR_ID`
  (`/^[A-Za-z0-9-]+$/`), so `photoCharacters()` (`src/main/photoFiles.ts:73`) never lists it.
  That means the sweep never treats it as a character and never deletes the unreferenced
  portrait.
- **Files:**
  - `look.json`: the four fields, the locks and the LoRA (name and weight). Part 2 adds `lowerBody` beside them, so read
    unknown keys as absent rather than refusing the file. It is written on every edit, before any drawing.
  - `portrait.webp`: the latest drawing (PNG when WebP is off, like other photos).
  - `portrait.json`: the sidecar, with the same shape as a photo sidecar plus `look`, the exact
    tags it was drawn with. Redraw with the same seed reads it.
- **Path helpers** in `src/main/photoFiles.ts`: add `playerFolder(pid)`, and do not route through
  `getPhotosPath` or `assertSafeCharId`.
- **Backup** (`src/main/localPhotoBackup.ts`): `entryOf` accepts only
  `<pid>/<charId>/<photo file>`. Add `<pid>/_player/{look.json,portrait.webp,portrait.png,portrait.json}`
  explicitly, with the same limits and link checks.
- **Carry to next semester** (`carryPhotos` in `localPhotoService.ts`): copy `_player/` too, but
  never over an existing one in the new playthrough.

### Player as a person for the prompt builders

Both builders read a `Character`: `baseAppearance`, `outfit`, `negativeTags`, `gender`,
`firstName`. Build a synthetic one in shared code with a pure function:

```ts
playerPerson(look: PlayerLook, gender: 'male' | 'female', name: string): Character
// baseAppearance = head + headAccessories + body
// outfit = upperBody; lora = the player's LoRA (Character['lora'] shape); no custom outfits
```

- **Gender:** the game keeps only pronouns (`he`, `she`, `they`, `src/shared/gender.ts:91`), and
  `readerGenderOf` gives `null` for they/them ("counts as both"). So:
  - **he/him or she/her:** the gender comes from the pronouns, and the popup shows no choice.
  - **they/them:** the popup shows a required **Draw as** choice (masculine or feminine; wording
    open), saved in `look.json` as `drawAs: 'male' | 'female'`. Until it is picked, the pools
    and **Draw** wait, with a one-line hint. It changes only how the picture is drawn: the
    pronouns and the story stay they/them.
  - If the pronouns were ever changed later, the derived gender follows them, and `drawAs` is
    kept but only read for they/them.
- **Prompts:** use `buildAnimaPhotoPrompt` or `buildPhotoPrompt` with tier `everyday` and a fixed
  scene sentence, along the lines of "upper body portrait, looking at viewer, on campus, blurry
  background".
  - Not "simple" or "white background": SDXL's photo negative (`photoPrompt.ts:97`) bans
    `simple_background` and `white_background`, which would fight the prompt.
  - **Quality and negative tags follow the engine automatically**, because each engine's builder
    adds its own: SDXL uses `PHOTO_QUALITY` (`photoPrompt.ts:72`) and its negative (:97), and
    Anima uses `ANIMA_QUALITY` / `ANIMA_NEGATIVE` (:1429-1433). The portrait adds no quality tags
    of its own.
  - **Gender-aware tags come from the same builders:** the subject tags (`1boy, solo,
    male_focus` or `1girl, solo`, :1305), the count bans in the negative (a boy bans `1girl` and
    `breasts`, :85-91), Anima's `animaCountBans`, and the male subject and nude vocabulary. All
    of them read `genderOf(person)`.
  - `genderOf` returns `'female'` for anything but `gender: 'male'` (`photoGender.ts:32`). So
    `playerPerson` must always set `gender` explicitly; leaving it unset would draw a male player
    as a girl.
  - The Anima framing must come out as upper body or waist.
  - Pass the scene through the builders' normal path, so the skin rule (bare "tan" → tan skin,
    no skin tag → fair skin) and the gender word apply as they do for characters.
  - With only Upper body in `outfit`, the builders' wardrobe pick has no lower-body clothes to
    pull in.
- **Pure function tests:** only if it carries real logic, such as how the look splits into
  appearance and outfit. No tests of wording.

### Pools (shared, pure)

- **Head, Head accessories, Body:** use the game's own gendered lists in `src/shared/tags.ts`.
  - Head: `HAIR_COLORS` with `SHADES`, `HAIR_LENGTHS`, `HAIR_STYLES` / `MALE_HAIR_STYLES`,
    `HAIR_BANGS`, `HAIR_TEXTURES` / `MALE_HAIR_TEXTURES`, `EYE_COLORS`, and `FACIAL_HAIR` for male.
  - Head accessories: `HEAD_ACCESSORIES` / `MALE_HEAD_ACCESSORIES`.
  - Body: `SKIN_TAGS` / `MALE_SKIN_TAGS`, and `MALE_BUILDS` or `BREAST_SIZES`.
- **Upper body:** Photo-owned lists in a new `src/shared/photoPlayerLook.ts`. Core has
  no clothing pools; outfits come from Gemini. Keep them to Danbooru tags the engines draw well.
  Split by gender, everyday clothes only.
- A roll picks a small coherent set per field (one hair colour, one length, …), using the
  engines' tag spelling. Unlocked fields only.

### Main side (`src/main/photoIpc.ts` and `localPhotoService.ts`)

New `invoke` handlers (kebab-case, mapped in `photoInvoke.ts` `PhotoCalls`):

- `player-look` (pid) gives the `look.json` or null.
- `save-player-look` (pid, look) writes atomically after validating every field: strings, length
  caps, `SAFE` text.
- `draw-portrait` (pid, person, options { seed?, orientation: 'portrait' }) renders through the
  existing render internals. Split the solo SDXL and Anima render out of
  `generatePhoto`/`generateAnimaPhoto` so it can write to the `_player` folder. It does not write
  a character photo file.
  - Use the SDXL face pass as solo photos do.
  - Replace `portrait.*` only once the new picture lands.
  - Write the sidecar.
  - It can be cancelled with the abort signal.
- `read-portrait` (pid) gives the bytes, for the popup and for `offer`.
- Register them in `photoInvocations()` and add them to the docs' handler list
  (`docs/mods/photo-feature.md`).

### Renderer

- **`src/renderer/components/PhotoPlayerLook.tsx`** is the popup. It uses `useModalShell`, the
  kit's `TextField` and `CheckField`, and the same panel chrome as `PhotoConfigure`, with its
  styles in `vu_styles/PhotoPlayerLook.css`.
- **The button component** is registered as `readerPictureAction` in
  `src/renderer/modEntries/photo-feature.ts`. It renders nothing unless `place === 'game'` and
  photo generation is on.
- **Progress:** show it while drawing, using Photo's existing loader options (Bunny hop and the
  rest).
- **Set as profile picture:** `offer(new Blob([bytes], { type: 'image/webp' }))`, then close the
  popup.
- **Manifest:** add the hook to the Photo hooks list in `src/shared/modEntries/photo-feature.ts`.
  A release build lists it in `vxmod.json` automatically.

### Docs (`docs/mods/photo-feature.md`)

- A short "Your look" section for players.
- A changelog bullet under 1.10.0.
- The handler list.
- A modder note on the `_player` folder.

## Edge cases to handle

- **Closing the popup mid-draw:** the draw carries on and lands in `_player/`, and reopening
  shows it.
  - Leaving the game or switching playthrough cancels the draw, through Photo's existing run
    fences (`currentRun` / `runStale`), so a late result never lands in the wrong save.
- **Drawing not possible:** while photo generation is off or ComfyUI is unreachable, **Draw** is
  disabled, and the popup's status line says why, as in the info panel. Editing the fields still
  works.
- **Always clothed:** whatever the Explicit photos and No NSFW images switches say, the portrait
  adds the usual explicit tags to its negative prompt. The avatar shows on screens anyone can see.
- **Stand-in character id:** `playerPerson` needs a `charId` for code that hashes or labels
  people. Use a fixed in-memory id such as `player`, and never build a folder path from it: all
  paths go through `playerFolder(pid)`.
- **LoRA warning:** `photoLoraChange` reads a character photo's sidecar. The portrait needs a
  small variant that reads `_player/portrait.json`, compares against the look's LoRA, and lists
  `models/loras`. Engine rules are as in item 5.
- **Kit range on release:** Photo's manifest must ask for the kit version that brings
  `readerPictureAction` and `comfyModelFiles`, not `>=0.7.0`. Set it once the org picks the
  version.
- **Test branch:** once committed, bring the new Photo files into `test/org-main-after-hours` the
  same way as 1.10.0, with Photo files only. Bring the core hook commit in too, since the test
  branch has `hooks/photo-model-files` merged.

## Decisions (settled with naudh1r)

1. **One portrait at a time.** Each draw or redraw replaces the old one; there is no history.
2. **Hook name:** `readerPictureAction`. **Icon:** a camera, drawn to fit the style guide.
3. **The LoRA field shows only while SDXL is the engine** (see item 6 above).
4. **Wording:** the builder drafts several versions of the popup title, field labels, buttons and
   hints, compares them with existing Photo text (such as "Redraw with new seed" and the
   Configure notes), and shows naudh1r before finalizing.

## Verify by hand

These are things no test can catch:
- draw with SDXL and with Anima;
- redraw with the same seed and with a new one;
- set as profile picture, then crop and cancel;
- reroll and lock;
- they/them;
- Photo off hides the button;
- backup and restore keep `_player/`;
- carry to the next semester;
- the sweep leaves `_player/` alone.

## Later parts (not in this plan)

- **Part 2: the player in scene photos.** There's a Configure switch in Anima's section only.
  Scenes have one photo at most. Gemini dresses the player for the situation and place in its
  photo request; the brief must ask for clothes suited to both. The look fields (head,
  accessories, body) stay fixed. The clothes go through the same tag cleanup as characters'
  outfits. The popup gains a **Lower body** field, shown only while the switch is on, with its
  own pool. With no clothes from Gemini, Photo falls back to the player's Upper and Lower body.
- **Also in Part 2: a Nude body field.** It holds the pubic area and other bare-body details,
  with a gendered pool. Like Lower body, it shows only while the switch is on, and it is read only
  where Explicit photos is allowed. Part 3's aftermath photo uses it. It is kept in `look.json`
  beside the others.
- **Part 3: the aftermath photo.** After private time together, the character sends an explicit
  photo in DMs only, never on the feed, and only where Explicit photos is allowed. The player
  is drawn from their look fields. Its trigger and who appears in it are still to design.
- **Later, maybe: character and player LoRAs on Anima.** This is deferred. ComfyUI usually
  doesn't fail on a LoRA trained for the other base model: it draws a broken or unchanged picture
  with no error. So this would need a check of the LoRA's safetensors header
  (`ss_base_model_version` / `modelspec.architecture`) on the game's own ComfyUI, skipping a
  wrong one with a warning, plus a second LoRA node in the Anima workflow.
