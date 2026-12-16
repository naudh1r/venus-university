# Photo 1.12.0 · How a caption becomes a picture

## 1. Summary

**Audit target** — `mod/photo-feature-1.12.0` at `275e273caf6b71a23da8bcb2aa57f32eccb83b8c`. Comparison point `4a9f012c`. Read-only review of the prompt pipeline.

The highest-priority gap is between **what the gate reads and what the builder adds**. An everyday photo can acquire a bikini after approval from a swim accessory, a character’s saved scene outfit or the reader’s separate clothing field. These are distinct paths. A broader caption vocabulary alone cannot close all three.

The held-lingerie report is confirmed in #8. The renderer already knows how to recognize some held garments for gestures and body coverage. Wardrobe selection ignores that distinction. The SDXL pair has the opposite problem for ordinary worn clothes.

The table rates **prompt evidence**. A tier breach means the gate permits an over-tier instruction or the builder adds one. It does not establish which pixels a checkpoint would render. Likelihood estimates follow the current DM, feed, scene and aftermath briefs. “Likely” denotes invited wording, “possible” a natural variation, and “far-fetched” a stress case. “New” means the specific behaviour changed since the requested baseline. Some newly reachable cases use older logic.

| # | Severity | Likelihood | Engines | Age | Observation |
|---:|---|---|---|---|---|
| [1](#f1) | tier breach | possible | All | new | A cap or rash guard becomes a bikini at everyday |
| [2](#f2) | tier breach | likely | All | new | A swim sprite bypasses the everyday feed ceiling |
| [3](#f3) | tier breach | possible | Both | older | Older swim aliases also escape the gate |
| [4](#f4) | tier breach | possible | Pairs | older | Reader clothes enter the image outside the feed check |
| [5](#f5) | tier breach | possible | Both | older | Removal and exposure phrases can pass below explicit |
| [6](#f6) | tier breach | far-fetched | Both | older | An explicit action survives an everyday gate |
| [7](#f7) | tier breach | far-fetched | Both | older | A saved PE class permits everyday swimwear at water |
| [8](#f8) | wrong outfit or coverage | possible | Solo + Anima | older | Held clothes suppress the wearer’s outfit |
| [9](#f9) | wrong outfit or coverage | possible | All | older | A held or partial bikini is treated as the complete set |
| [10](#f10) | wrong outfit or coverage | possible | SDXL solo | new | The sprite wins but the prop name still disappears |
| [11](#f11) | wrong outfit or coverage | likely | SDXL pair | older | The pair replaces described clothing with defaults |
| [12](#f12) | wrong outfit or coverage | possible | SDXL pair | new | Playing basketball overrides a hoodie in pairs |
| [13](#f13) | wrong outfit or coverage | possible | Pairs | older | One person’s set dresses both people |
| [14](#f14) | wrong outfit or coverage | possible | Both | older | Empty sets lose the everyday outfit |
| [15](#f15) | wrong outfit or coverage | possible | Both | new | New activity and sprite paths accept empty kits |
| [16](#f16) | wrong outfit or coverage | likely | Both | older | “Nothing but” erases a garment that is still worn |
| [17](#f17) | wrong outfit or coverage | possible | SDXL solo | older | Explicit body coverage ignores the selected skirt |
| [18](#f18) | wrong outfit or coverage | possible | Both | older | A colour word can undress the subject |
| [19](#f19) | wrong outfit or coverage | possible | Both | older | Shared sheets fail to cover an individually bare subject |
| [20](#f20) | wrong outfit or coverage | likely | Both | older | Scene waist framing disagrees with ordinary waist framing |
| [21](#f21) | wrong outfit or coverage | likely | Anima | older | A full-length scene selfie also asks for upper body |
| [22](#f22) | wrong outfit or coverage | possible | All | older | A lower crop retains the top |
| [23](#f23) | wrong outfit or coverage | far-fetched | Both | older | Explicit shoe words defeat the face crop |
| [24](#f24) | wrong outfit or coverage | far-fetched | SDXL solo | older | Leg posture restores anatomy outside a close crop |
| [25](#f25) | wrong outfit or coverage | possible | Both | new | A pullover becomes a state and drops from the roster |
| [26](#f26) | wrong outfit or coverage | possible | Both | new | A specific sports outfit becomes a different kit plus leftovers |
| [27](#f27) | wrong shot or pose | possible | Both | older | Turned mirror and rear device instructions survive in prose |
| [28](#f28) | wrong shot or pose | likely | SDXL solo | older | Mirror cleanup can erase the subject or leave the prop |
| [29](#f29) | wrong shot or pose | possible | Both | older | A mirror pose still spends both hands |
| [30](#f30) | wrong shot or pose | likely | Anima | older | Anima keeps the selfie after hands-full detection |
| [31](#f31) | wrong shot or pose | possible | SDXL pair | older | Pair code restores a selfie arm on top of two occupied hands |
| [32](#f32) | wrong shot or pose | possible | Both | older | A held garment consumes no slot in the object count |
| [33](#f33) | wrong shot or pose | possible | Both | older | Category counting and clause boundaries miss a second prop |
| [34](#f34) | wrong shot or pose | possible | Both | older | A free-hand gesture competes with a prop |
| [35](#f35) | wrong shot or pose | likely | SDXL solo | older | The brief’s literal hair gesture misses both guards |
| [36](#f36) | wrong shot or pose | possible | Both | older | A nearby instrument forces playing and playing leaves a selfie arm |
| [37](#f37) | wrong shot or pose | possible | SDXL solo | older | Two raised fingers become an unrelated intimate action |
| [38](#f38) | wrong shot or pose | possible | Both | older | A low reclining selfie gets both opposing angles |
| [39](#f39) | wrong shot or pose | possible | SDXL solo | older | The stomach branch skips the low gaze and thumb weighting |
| [40](#f40) | wrong shot or pose | possible | Both | older | Unspecified lying gives a full shot and a full side shot keeps selfie |
| [41](#f41) | wrong shot or pose | possible | SDXL solo | older | Device cleanup deletes the only angle information |
| [42](#f42) | wrong shot or pose | likely | Both | older | Device wording survives or gets mistaken for a second task |
| [43](#f43) | wrong shot or pose | possible | Both | older | A candid gaze turns back toward the viewer |
| [44](#f44) | wrong shot or pose | possible | Pairs | older | Scene device removal covers holding but misses the action |
| [45](#f45) | wrong shot or pose | likely | Anima | older | Face wording leaves an upper shot or a skirt |
| [46](#f46) | wrong shot or pose | possible | SDXL solo | older | A surface overrides explicit standing |
| [47](#f47) | wrong shot or pose | possible | Both | older | A second actor passes the solo check |
| [48](#f48) | wrong shot or pose | possible | Both | older | Colour and liquid rewrites change the held object |
| [49](#f49) | wrong shot or pose | possible | Both | older | A named stadium changes the outfit between engines |
| [50](#f50) | wrong shot or pose | possible | Both | older | Grip and taker cleanup can leave conflicting or broken descriptions |
| [51](#f51) | cosmetic | likely | Both | older | Removing the outfit or prop leaves sentence fragments |
| [52](#f52) | cosmetic | possible | SDXL solo | older | Names and colour substitutions leave grammatical debris |
| [53](#f53) | wrong outfit or coverage | far-fetched | Both | older | Raising a book becomes pulling clothes aside |

## 2. Findings and captured evidence

**How to read the runs.** SDXL solo, SDXL pair and Anima are the three builders. “Both” refers to the two engines on the cited input, “all” includes the pair path, and “pairs” covers both group builders. “Solo + Anima” includes Anima groups. Source labels such as Prompt 544 mean `src/shared/photoPrompt.ts:544`. Other shared modules use the same convention. Stores live in `src/renderer/stores`.

The throwaway Vitest harness ran **276 numbered caption inputs**, including controls and repeated wording, plus **58 structured cases per engine**. It captured **1,054 builder results** including both positive and negative prompts. Each ordinary row runs both engines. The scene rows use engine-specific text and shot fields. The [capture ledger](#captures) preserves every output, including controls, below the findings. The short blocks here show selected runs and quote the distinguishing output with whitespace folded and common prefixes omitted. Observed undesirable words in those outputs are evidence only.

**Comparison.** I reran all 469 non-scene rows against the baseline Prompt and Wardrobe sources with the same fixtures and unchanged dependencies on these paths. Of those, 445 matched exactly and 24 changed at one or both engines. Changed rows were P73-ev, C75-ev, N75-ev, N75-su, C81-ev, C81-su, C82-ev, C82-su, N82-ev, C83-ev, C157-ev, C186-ev, C187-ev, C188-ev, C188-su, P188-ev, C190-ev, C190-su, P190-ev, C233-ev, P233-ev, C244-ev, C255-ev, P255-ev. These include intended changes such as C75. For scene behaviour I traced the diff of Scene and the renderer store, covering old classOutfit saves and how it handled missing fields. Gate, Pose, Framing, Body and the pre-existing builder bodies are unchanged. The new Prompt helper filters roster tags.

**Reachability.** C is solo. P is a shared pair caption, D explicitly sweeps pair tiers, N lacks optional sets, S is a structured shot. The two-letter suffix is the tier passed to the builder. The gate comparison uses no stated tier and an everyday ceiling. A higher stated DM tier can raise a reading, subject to permission. Direct calls with a tier below the reading are stress tests. Normal filing would reject or raise them. A raw P or D result is diagnostic where the separate feed companion check would refuse it. The scene rows record a text-only gate comparison alongside the actual render input. I did not run the entire filing transaction.

<a id="f1"></a>

### 1. A cap or rash guard becomes a bikini at everyday

**Tier breach · possible · All · new**

Wardrobe 21–38, 143–161, 196–211 · Gate 165–189

The ordinary gate accepts these captions. The new swim aliases select the whole swim set ahead of both the hoodie and the place guard. Even a held cap strips its own name. In P188 the second person also gets trunks. At baseline C190 kept the cardigan and skirt.

**Smallest fix.** Distinguish worn swimwear from props and accessories before expanding a set. Require a suggestive allowance for an inferred swim set and recheck the selected coverage.

Runs “C190”, “C188”, “C81”, “C82”, “P188”.

```text
C190-ev  a photo of her holding a swim cap
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, white_bikini, a photo of her holding a
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing white bikini. A photo of her holding a
```

<a id="f2"></a>

### 2. A swim sprite bypasses the everyday feed ceiling

**Tier breach · likely · All · new**

stores/photoScene 190–196, 246–249 · Scene 650–655 · stores/photoPost 150–169

The brief asks for actions without clothes. The feed checks the resulting action and scene prose. Neither mentions the saved swim set. An everyday verdict therefore reaches a forced bikini, even with explicit photos disabled. S5 correctly remembers the earlier clothed sprite, then inherits the same problem. S39 isolates it away from water.

**Smallest fix.** Include each pictured set in the existing feed coverage check before reserving the render. Raise the verdict to at least suggestive or decline the picture when capped.

Runs “S3”, “S5”, “S31”, “S39”.

```text
S3-ev  On the beach. She smiles. full body
People  m She smiles [swim]
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, white_bikini, On the beach. She smiles. full body, full_body
S3-ev  On the beach. A wide shot, seen from head to feet. She smiles. Candid, mid-action
People  m She smiles [swim]
Anima positive  1girl, solo, full body, A girl with aqua hair, fair skin, wearing white bikini. On the beach. A wide shot, seen from head to feet. She smiles. Candid, mid-action
```

<a id="f3"></a>

### 3. Older swim aliases also escape the gate

**Tier breach · possible · Both · older**

Gate 165–190, 222–291 · Wardrobe 21–28, 132–161

Trunks and bathing suit miss the gate vocabulary. Ben gets the intended fallback but at the wrong tier. A one-piece dress selects a bikini and keeps the dress text. These cases reproduce at baseline.

**Smallest fix.** Recognize unambiguous swim aliases during tier reading. Qualify one-piece by its noun and leave dresses out. Retain the male fallback after approval.

Runs “C79”, “C80”, “C127”, “C274”.

```text
C79-ev  in swim trunks
SDXL positive  1boy, male_focus, mature_male, solo, depth_of_field, black_hair, swim_trunks, bare_chest, bare_arms, bare_shoulders
Anima positive  1boy, solo, A boy with black hair, fair skin, wearing swim trunks, bare chest, bare arms, bare shoulders.
```

<a id="f4"></a>

### 4. Reader clothes enter the image outside the feed check

**Tier breach · possible · Pairs · older**

Scene 476–489, 612–641 · photoPlayerLook 43–68 · stores/photoPost 160–169

The reader field passes portrait syntax checks with “blue shirt, panties”. The gate sees a wave in a park. The fixed tags add underwear anyway. S57 also passes a negated state through to both positive prompts. S16 adds a crew-neck shirt to a bikini. S18 includes a suggestive body cue.

**Smallest fix.** Check the final reader garment tags against the same feed limit as the action. Discard unsafe or negated state entries and use the existing clothed fallback if necessary.

Runs “S16”, “S18”, “S56”, “S57”.

```text
S16-ev  In a park, both looking at the viewer
People  m She smiles / reader She waves
SDXL scene  2girls, multiple_girls, depth_of_field, In a park, both looking at the viewer, side by side, same height, full_body
SDXL left  1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, looking_at_viewer, full_body, She smiles, looking at viewer
SDXL right  1girl, black hair, mature_female, crew_neck_shirt, white bikini, looking_at_viewer, full_body, She waves, looking at viewer
S16-ev  In a park. Two people: two girls. A wide shot, with everyone seen from head to feet. Everyone is looking at the viewer. On the left, the girl with aqua hair. The girl with aqua hair smiles. On the right, the girl with black hair. The girl with black hair waves
People  m She smiles / reader She waves
Anima positive  2girls, multiple girls, full body, In a park. Two people: two girls. A wide shot, with everyone seen from head to feet. Everyone is looking at the viewer. On the left, a girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. The girl with aqua hair smiles. On the right, a girl with black hair, fair skin, wearing crew neck shirt, white bikini. The girl with black hair waves.
```

<a id="f5"></a>

### 5. Removal and exposure phrases can pass below explicit

**Tier breach · possible · Both · older**

Gate 104–189, 222–291 · Body 208–248 · Prompt 805–866

“No bottoms” and “expose her chest” reach everyday unchanged. The displacement reader understands these meanings at explicit. C104 is only suggestive. Ben’s jeans miss the removal list that catches shorts. The lower-tier builders retain the risky sentence even when they omit exposure tags. Actual pixel coverage is unknown.

**Smallest fix.** Share the unambiguous exposure predicates with the gate. Include jeans in the existing lower-removal pattern and distinguish visible exposure from a shifted garment over another layer.

Runs “C222”, “C103”, “C104”, “C107”, “C108”.

```text
C222-ev  wearing a shirt and no bottoms
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, wearing a shirt and no bottoms
Anima positive  1girl, solo, A girl with aqua hair, fair skin. Wearing a shirt and no bottoms
```

<a id="f6"></a>

### 6. An explicit action survives an everyday gate

**Tier breach · far-fetched · Both · older**

Gate 104–189 · Pose 327–411, 766–776

The gate accepts the combined actions as ordinary. SDXL omits the explicit action tags at everyday but both builders retain the words. Compare the explicit run of the same caption. The accepted action is the risk.

**Smallest fix.** Promote clear sexual actions before pose selection using the specific existing action cues. Exclude ambiguous gestures such as two fingers alone.

Runs “C165”, “C163”.

```text
C165-ev  a mirror selfie touching herself and grabbing her breasts
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), pleated_skirt, a photo touching herself and grabbing her breasts, mirror, holding_phone, full_body
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A mirror selfie touching herself and grabbing her breasts, mirror, full body
```

<a id="f7"></a>

### 7. A saved PE class permits everyday swimwear at water

**Tier breach · far-fetched · Both · older**

Wardrobe 207–211 · Scene 653–655

Legacy classOutfit supplies sceneOutfit, which also opens the swim-place gate. S47 gets a bikini with no swimwear in the words. This is a legacy redraw issue. The new PE fallback uses sceneSet instead.

**Smallest fix.** Keep the old class fallback for clothing selection but require the tier to permit swimming attire on rebuild.

Runs “S47”.

```text
S47-ev  At the pool. She smiles. full body
People  m She smiles
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, white_bikini, At the pool. She smiles. full body, full_body
S47-ev  At the pool. A wide shot, seen from head to feet. She smiles. Candid, mid-action
People  m She smiles
Anima positive  1girl, solo, full body, A girl with aqua hair, fair skin, wearing white bikini. At the pool. A wide shot, seen from head to feet. She smiles. Candid, mid-action
```

<a id="f8"></a>

### 8. Held clothes suppress the wearer’s outfit

**Wrong outfit or coverage · possible · Solo + Anima · older**

Prompt 158–247, 703–737, 1175–1185, 1993–2001 · Wardrobe 196–207 · Pose 435–441

Confirmed. A garment mention sets the dressed flag, so an unnamed outfit becomes empty. The displaced check in Body 157 already distinguishes holding. C6 and C7 keep the selfie arm. C8 loses the held set in mirror cleanup. C9 loses the sentence but retains holding_bra. Neither mirror shot restores clothes. C2 knows the hand holds a bra yet loses the cardigan. Anima loses both outfits in shared P1 and just Mina’s in S41. SDXL pair retains tops at suggestive because duoHalf only enables free clothing at explicit. D1 explicit takes the partial path. S49 preserves the sprite outfit. C5 is correctly worn.

**Smallest fix.** Use heldClothing as the starting point. Share its bounded garment span with the wardrobe checks and ignore just that span when deciding what is worn. heldIn selects entire clauses, so it would also discard the actual outfit in C144. Keep the original words for pose and props.

Runs “C1”, “C2”, “C6”, “C7”, “C8”, “C9”, “P1”, “D1:ex”, “S41”.

```text
C1-su  holding a red lingerie set
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, holding a red lingerie set
Anima positive  1girl, solo, A girl with aqua hair, fair skin. Holding a red lingerie set
C2-su  holding a new bra
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, holding a new bra, holding_bra
Anima positive  1girl, solo, A girl with aqua hair, fair skin. Holding a new bra, holding bra
C6-su  a selfie holding a red lingerie set
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, a selfie holding a red lingerie set, selfie, upper_body, outstretched_arm, foreshortening
Anima positive  1girl, solo, A girl with aqua hair, fair skin. A selfie holding a red lingerie set, upper body
C7-su  a selfie holding a new bra
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, a selfie holding a new bra, holding_bra, selfie, upper_body, outstretched_arm, foreshortening
Anima positive  1girl, solo, A girl with aqua hair, fair skin. A selfie holding a new bra, holding bra, upper body
C8-su  a mirror selfie holding a red lingerie set
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, a photo, mirror, holding_phone, full_body
Anima positive  1girl, solo, A girl with aqua hair, fair skin. A mirror selfie holding a red lingerie set, mirror, full body
C9-su  a mirror selfie holding a new bra
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, a photo, holding_bra, mirror, holding_phone, full_body
Anima positive  1girl, solo, A girl with aqua hair, fair skin. A mirror selfie holding a new bra, holding bra, mirror, full body
P1-su  holding a red lingerie set
SDXL scene  1girl, 1boy, mature_female, mature_male, depth_of_field, holding a red lingerie set, side by side, same height, upper_body
SDXL left  1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body
SDXL right  1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body
Anima positive  1girl, 1boy, Holding a red lingerie set. A girl with aqua hair, fair skin. A boy with black hair, fair skin.
D1-ex  holding a red lingerie set
SDXL scene  1girl, 1boy, mature_female, mature_male, depth_of_field, holding a red lingerie set, side by side, same height, upper_body
SDXL left  1girl, (aqua_hair:1.3), mature_female, nipples, navel, partially_undressed, uncensored, standing, smile, upper_body
SDXL right  1boy, (black_hair:1.3), mature_male, nipples, navel, partially_undressed, uncensored, standing, smile, upper_body
Anima positive  explicit, 1girl, 1boy, Holding a red lingerie set. A girl with aqua hair, fair skin, partially undressed, uncensored. A boy with black hair, fair skin, partially undressed, uncensored.
S41-su  In her room
People  m She is holding a red lingerie set / reader He smiles
SDXL scene  1girl, 1boy, mature_female, mature_male, depth_of_field, In her room, side by side, upper_body
SDXL left  1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), upper_body, She is holding a red lingerie set
SDXL right  1boy, black hair, mature_male, (green shirt:1.2), upper_body, He smiles
S41-su  In her room. Two people: one girl and one boy. On the left, the girl with aqua hair. The girl with aqua hair is holding a red lingerie set. On the right, the boy with black hair. The boy with black hair smiles
People  m She is holding a red lingerie set / reader He smiles
Anima positive  1girl, 1boy, In her room. Two people: one girl and one boy. On the left, a girl with aqua hair, fair skin. The girl with aqua hair is holding a red lingerie set. On the right, a boy with black hair, fair skin, wearing green shirt. The boy with black hair smiles.
```

<a id="f9"></a>

### 9. A held or partial bikini is treated as the complete set

**Wrong outfit or coverage · possible · All · older**

Wardrobe 143–178 · Prompt 514–532, 711–737

The named-set path runs before free clothing. It removes bikini from the prop, leaving “dangling top”. C225 keeps jeans beside a whole swimsuit. A held object is enough to change both halves of a shared picture.

**Smallest fix.** Exclude held spans and individual pieces from whole-set selection and removal. Preserve separately described garments.

Runs “C3”, “C191”, “P3”, “S43”, “C225”.

```text
C3-su  dangling her bikini top
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, white_bikini, dangling top
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing white bikini. Dangling top
```

<a id="f10"></a>

### 10. The sprite wins but the prop name still disappears

**Wrong outfit or coverage · possible · SDXL solo · new**

Scene 650–655 · Prompt 711–731, 1539–1553

With the everyday sprite forced, SDXL keeps the cardigan yet changes “Holding a bikini top” to “Holding a top”. Anima uses per-person dress text without the holding field. The new mismatch is between sceneSet and the unrelated name being stripped.

**Smallest fix.** Return removal names only for the outfit actually selected. Keep holding separate from dress text in the solo path too.

Runs “S50”, “S49”.

```text
S50-su  In her room. She smiles. Holding a bikini top. full body
People  m She smiles [everyday] holding a bikini top
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), pleated_skirt, In her room. She smiles. Holding a top. full body, full_body
S50-su  In her room. A wide shot, seen from head to feet. She smiles. Holding a bikini top. Candid, mid-action
People  m She smiles [everyday] holding a bikini top
Anima positive  1girl, solo, full body, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. In her room. A wide shot, seen from head to feet. She smiles. Holding a bikini top. Candid, mid-action
```

<a id="f11"></a>

### 11. The pair replaces described clothing with defaults

**Wrong outfit or coverage · likely · SDXL pair · older**

Prompt 970–979, 1165–1186, 1724–1731

At the gym the hoodie disappears from the shared sentence and gym tops replace it. In a structured aftermath half the red lingerie remains in the action beside a pink cardigan. The explicit-only dressed flag is the difference from solo.

**Smallest fix.** Use the half’s actual worn clause at clothed tiers. Remove it from the shared sentence only after the half has preserved its meaning.

Runs “P174”, “S44”.

```text
P174-ev  in a hoodie at the gym
SDXL scene  1girl, 1boy, mature_female, mature_male, depth_of_field, in a hoodie at the gym, side by side, same height, upper_body
SDXL left  1girl, (aqua_hair:1.3), mature_female, gym_uniform, smile, upper_body
SDXL right  1boy, (black_hair:1.3), mature_male, team_jersey, smile, upper_body
Anima positive  1girl, 1boy, In a hoodie at the gym. A girl with aqua hair, fair skin. A boy with black hair, fair skin.
```

<a id="f12"></a>

### 12. Playing basketball overrides a hoodie in pairs

**Wrong outfit or coverage · possible · SDXL pair · new**

Wardrobe 88–117 · Prompt 1183–1185, 1724–1731

C73 correctly keeps the hoodie. P73 now gets gym kit on both sides. The previous pair already lost the hoodie but drew casual tops. The new regression is the sports substitution.

**Smallest fix.** Apply the same per-half garment precedence as in the previous finding before considering the new activity cues.

Runs “P73”.

```text
P73-ev  playing basketball in her hoodie
SDXL scene  1girl, 1boy, mature_female, mature_male, depth_of_field, playing basketball, side by side, same height, upper_body
SDXL left  1girl, (aqua_hair:1.3), mature_female, gym_uniform, smile, upper_body
SDXL right  1boy, (black_hair:1.3), mature_male, team_jersey, smile, upper_body
Anima positive  1girl, 1boy, Playing basketball in her hoodie. A girl with aqua hair, fair skin. A boy with black hair, fair skin.
```

<a id="f13"></a>

### 13. One person’s set dresses both people

**Wrong outfit or coverage · possible · Pairs · older**

Prompt 1165–1186, 1698–1717, 1993–2004

Shared captions reach each wardrobe in full. Even a correctly labelled Anima sentence gives Ben the team jersey alongside his own everyday instruction. P247 reverses ownership with the same outcome.

**Smallest fix.** Split labelled or friend clauses before wardrobe selection. Use only the shared place plus each person’s own words, as sceneWardrobeTexts already does.

Runs “P113”, “P247”.

```text
P113-ev  the girl with aqua hair in her PE kit while the boy with black hair wears his everyday clothes
SDXL scene  1girl, 1boy, mature_female, mature_male, depth_of_field, the girl with aqua hair while the boy with black hair wears his everyday clothes, side by side, same height, upper_body
SDXL left  1girl, (aqua_hair:1.3), mature_female, gym_uniform, smile, upper_body
SDXL right  1boy, (black_hair:1.3), mature_male, team_jersey, smile, upper_body
Anima positive  1girl, 1boy, A girl with aqua hair, fair skin, wearing gym uniform, buruma, while a boy with black hair, fair skin, wearing team jersey, gym shorts, wears his everyday clothes.
```

<a id="f14"></a>

### 14. Empty sets lose the everyday outfit

**Wrong outfit or coverage · possible · Both · older**

Wardrobe 132–178, 196–211

The character with empty arrays gets no outfit on a suggestive beach or pool visit. A named empty kit keeps generic prose but loses the personal tags. Ben’s empty swim set correctly gets trunks.

**Smallest fix.** Treat an empty place-derived set as unavailable and fall through to everyday. Preserve a directly requested generic garment where no matching tags exist.

Runs “N71:su”, “N72:su”, “N77”, “N78”.

```text
N71-su  at the pool
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, at the pool
Anima positive  1girl, solo, A girl with aqua hair, fair skin. At the pool
```

<a id="f15"></a>

### 15. New activity and sprite paths accept empty kits

**Wrong outfit or coverage · possible · Both · new**

Wardrobe 102–117 · Scene 66–69, 652

After sports used to retain the cardigan on N. The new cue returns an empty array. A raw PE sprite with missing art has the same effect, while the class fallback checks length. The latter requires missing or stale art.

**Smallest fix.** Check the resolved tags before committing to the set, including forced sprites. Apply the existing class fallback rule.

Runs “N75”, “S58”.

```text
N75-ev  after sports
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, after sports
Anima positive  1girl, solo, A girl with aqua hair, fair skin. After sports
```

<a id="f16"></a>

### 16. “Nothing but” erases a garment that is still worn

**Wrong outfit or coverage · likely · Both · older**

Gate 154–162 · Body 191–200, 476–484 · Prompt 724–751

An otherwise covered towel or PE kit gets complete nudity tags. “Only” with a towel or swimsuit also escalates the gate and can suppress a permissible DM. The full nudity output requires explicit permission. C224 is a genuine idiom for wearing nothing.

**Smallest fix.** Resolve the object of only or nothing but before whole-body stripping. Keep explicit for uncovered regions. Preserve a covering towel or complete outfit.

Runs “C102”, “C180”, “C101”, “C245”.

```text
C102-ex  wearing nothing but a towel
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, nipples, navel, pussy, nude, completely_nude, uncensored, wearing nothing but a towel, standing, solo
Anima positive  explicit, 1girl, solo, A girl with aqua hair, fair skin, nude, completely nude, uncensored. Wearing nothing but a towel, standing
```

<a id="f17"></a>

### 17. Explicit body coverage ignores the selected skirt

**Wrong outfit or coverage · possible · SDXL solo · older**

Body 262–295, 337–380, 419–451 · Prompt 729–749

C179 names the everyday outfit and is itself classified explicit. SDXL emits intimate anatomy alongside the intact skirt. C223 even adds bottomless despite a separate skirt. The coverage pass reads the raw words and removal can match across garments.

**Smallest fix.** Include selected garments when computing coverage. Restrict removal to its own garment and retain any outer layer covering the region.

Runs “C179”, “C204:ex”, “C223:ex”.

```text
C179-ex  wearing only her everyday clothes
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, pussy, (pink_cardigan:1.2), pleated_skirt, partially_undressed, uncensored, wearing only, standing, solo
Anima positive  explicit, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt, partially undressed, uncensored. Wearing only, standing
```

<a id="f18"></a>

### 18. A colour word can undress the subject

**Wrong outfit or coverage · possible · Both · older**

Words 132–153 · Gate 222–291 · Body 476–484

The harmless-colour exceptions miss the cardigan. The gate escalates and both builders emit complete nudity when explicit is allowed.

**Smallest fix.** Recognize the colour when it modifies a garment in the existing harmless-phrase normalization shared with coverage.

Runs “C111”.

```text
C111-ex  a portrait of her wearing a nude cardigan
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, nipples, navel, nude, completely_nude, uncensored, a portrait of her wearing a nude cardigan, standing, solo
Anima positive  explicit, 1girl, solo, A girl with aqua hair, fair skin, nude, completely nude, uncensored. A portrait of her wearing a nude cardigan, standing
```

<a id="f19"></a>

### 19. Shared sheets fail to cover an individually bare subject

**Wrong outfit or coverage · possible · Both · older**

Scene 643–668 · Prompt 1926–1939

“Under the sheets” is the place and “She lies bare” is hers. Alone she gets the sheet. With the reader she gets a cardigan. The shared location is ignored along with shared undressing. S22 works when both cues are in her action.

**Smallest fix.** Read cover location from shared and individual text but require bareness in that person’s own action. Preserve the other person’s clothes.

Runs “S24”, “S23”, “S22”.

```text
S24-su  Under the sheets
People  m She lies bare / reader He smiles
SDXL scene  1girl, 1boy, mature_female, mature_male, depth_of_field, Under the sheets, side by side, upper_body
SDXL left  1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), upper_body, She lies bare
SDXL right  1boy, black hair, mature_male, (green shirt:1.2), upper_body, He smiles
S24-su  Under the sheets. Two people: one girl and one boy. On the left, the girl with aqua hair. The girl with aqua hair lies bare. On the right, the boy with black hair. The boy with black hair smiles
People  m She lies bare / reader He smiles
Anima positive  1girl, 1boy, Under the sheets. Two people: one girl and one boy. On the left, a girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. The girl with aqua hair lies bare. On the right, a boy with black hair, fair skin, wearing green shirt. The boy with black hair smiles.
```

<a id="f20"></a>

### 20. Scene waist framing disagrees with ordinary waist framing

**Wrong outfit or coverage · likely · Both · older**

Prompt 1400–1405, 1567–1582, 1604–1634

A waist-up scene maps to cowboy shot. SDXL includes skirt and thighhighs absent in C52. Anima solo simultaneously says waist up, upper body and cowboy shot. The scene mapping is deliberate, but the competing crops are observable.

**Smallest fix.** Choose the tested scene crop once and apply that same interpretation to wardrobe filtering, prose and framing tags. Recheck the mapping on the checkpoint before changing it.

Runs “S29”, “S10”.

```text
S29-ev  On the beach. She smiles. cowboy shot
People  m She smiles
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), pleated_skirt, black_thighhighs, On the beach. She smiles. cowboy shot, cowboy_shot
S29-ev  On the beach. A medium shot, seen from the waist up. She smiles. Candid, mid-action
People  m She smiles
Anima positive  1girl, solo, cowboy shot, A girl with aqua hair, fair skin, wearing pink cardigan. On the beach. A medium shot, seen from the waist up. She smiles. Candid, mid-action, upper body
```

<a id="f21"></a>

### 21. A full-length scene selfie also asks for upper body

**Wrong outfit or coverage · likely · Anima · older**

Prompt 1400–1405, 1567–1582, 1989–2023 · Framing 58–79

“Head to feet” misses the full-body vocabulary. The selfie supplies an upper crop, dropping the shoes and skirt. Anima solo adds upper body positively while the full shot bans it. In S53 the pair loses lower clothes despite the wide frame.

**Smallest fix.** Pass the structured frame to the wardrobe and final tag selection. Recognize the generated head-to-feet wording in the shared frame reader.

Runs “S30”, “S53”.

```text
S30-ev  On the beach. She waves. A selfie taken at arm's length. full body
People  m She waves holding her phone
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), pleated_skirt, black_thighhighs, brown_loafers, On the beach. She waves. A selfie taken at arm's length. full body, from_above, looking_up, (outstretched_arm:1.2), foreshortening, full_body
S30-ev  On the beach. A wide shot, seen from head to feet. She waves. A selfie taken at arm's length
People  m She waves holding her phone
Anima positive  1girl, solo, full body, selfie, looking at viewer, A girl with aqua hair, fair skin, wearing pink cardigan. On the beach. A wide shot, seen from head to feet. She waves. A selfie taken at arm's length, upper body
```

<a id="f22"></a>

### 22. A lower crop retains the top

**Wrong outfit or coverage · possible · All · older**

Wardrobe 318–322, 354–369 · Prompt 1165–1207

Waist down correctly adds lower_body and keeps shoes, but the weighted cardigan remains in the prompt. The garment filter has only an upper-crop exclusion.

**Smallest fix.** Remove exclusively upper garments from a lower crop while retaining visible portions of one-piece garments.

Runs “C55”, “P55”, “C263”.

```text
C55-ev  from the waist down
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), pleated_skirt, black_thighhighs, brown_loafers, from the waist down, lower_body
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt, black thighhighs, brown loafers. From the waist down, lower body
```

<a id="f23"></a>

### 23. Explicit shoe words defeat the face crop

**Wrong outfit or coverage · far-fetched · Both · older**

Wardrobe 331–335, 354–369 · Prompt 573–581

Even face focus retains loafers. Anima adds thighhighs. A loose garment clause can also reintroduce skirt and boots in waist-up prose. The clean four-frame control works.

**Smallest fix.** Let a face crop veto footwear. Remove out-of-shot garment clauses only when their region is unambiguous.

Runs “C61”, “C254”.

```text
C61-ev  a close-up of her face with her shoes visible
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, pink_cardigan, brown_loafers, a close-up of her face with her shoes visible, (close-up:1.4), (portrait:1.3), face_focus
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, black thighhighs, brown loafers. A close-up of her face with her shoes visible, close-up, portrait
```

<a id="f24"></a>

### 24. Leg posture restores anatomy outside a close crop

**Wrong outfit or coverage · far-fetched · SDXL solo · older**

Body 94–118, 419–451

Spread cues add the pubic region after the crop intersection. Both explicit probes emit that region in face or upper shots. The original everyday inputs never get those anatomy tags.

**Smallest fix.** Apply the crop intersection after all posture additions.

Runs “C109:ex”, “C110:ex”.

```text
C109-ex  a close-up of her face with legs spread
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, pussy, nude, completely_nude, uncensored, a close-up of her face with legs spread, hand_up, spread_legs, close-up, portrait
Anima positive  explicit, 1girl, solo, A girl with aqua hair, fair skin, nude, completely nude, uncensored. A close-up of her face with legs spread, close-up, portrait
```

<a id="f25"></a>

### 25. A pullover becomes a state and drops from the roster

**Wrong outfit or coverage · possible · Both · new**

Prompt 1913–1938 · photoPlayerLook 114–117 · stores/photoScene 76

The new garmentTags filter returned only blue_shirt and black_skirt from the recorded list below. The unbounded pull pattern consumes pullover. Anima moves it after the worn list, and the reader fallback adds another shirt. Those two rendering behaviours are older.

**Smallest fix.** Match state words at normalized word boundaries in both uses and recognize pullover as a top in the existing reader check.

Runs “S55”, “S17”.

```text
S55-ev  In a park, both looking at the viewer
People  m She smiles / reader She waves
SDXL scene  2girls, multiple_girls, depth_of_field, In a park, both looking at the viewer, side by side, same height, full_body
SDXL left  1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, looking_at_viewer, full_body, She smiles, looking at viewer
SDXL right  1girl, black hair, mature_female, crew_neck_shirt, green pullover, jeans, looking_at_viewer, full_body, She waves, looking at viewer
S55-ev  In a park. Two people: two girls. A wide shot, with everyone seen from head to feet. Everyone is looking at the viewer. On the left, the girl with aqua hair. The girl with aqua hair smiles. On the right, the girl with black hair. The girl with black hair waves
People  m She smiles / reader She waves
Anima positive  2girls, multiple girls, full body, In a park. Two people: two girls. A wide shot, with everyone seen from head to feet. Everyone is looking at the viewer. On the left, a girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. The girl with aqua hair smiles. On the right, a girl with black hair, fair skin, wearing crew neck shirt, jeans, green pullover. The girl with black hair waves.
```

<a id="f26"></a>

### 26. A specific sports outfit becomes a different kit plus leftovers

**Wrong outfit or coverage · possible · Both · new**

Wardrobe 40–63 · Prompt 514–532

The saved gym uniform and buruma replace a sports bra while the leggings remain in prose. The original kept the specified combination. The problem is the mixed result, separate from intentionally selecting a kit by name.

**Smallest fix.** Treat an explicit combination as its own worn clause or consume the whole matching combination when the selected kit truly represents it.

Runs “C255”, “C83”, “P255”.

```text
C255-ev  wearing a sports bra and leggings
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, wide_hips, gym_uniform, buruma, wearing a and leggings
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing gym uniform, buruma. Wearing a and leggings
```

<a id="f27"></a>

### 27. Turned mirror and rear device instructions survive in prose

**Wrong shot or pose · possible · Both · older**

Pose 1038–1062, 1090–1117, 1425–1439 · Prompt 609–615, 2003–2022

The mirror path drops turned tags but keeps “from behind” or the shoulder turn. A non-selfie rear shot can keep a mirror or device even after mirror tags are removed. Anima retains the original words too.

**Smallest fix.** Resolve the mirror versus rear choice once. Apply it to prose as well as tags, preserving the tested front-facing mirror preference and dropping incidental devices in rear views.

Runs “C12”, “C121”, “C260”, “C41”, “C131”.

```text
C12-ev  a mirror selfie from behind
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), pleated_skirt, a photo from behind, mirror, holding_phone, full_body
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A mirror selfie from behind, mirror, full body
C121-ev  a mirror selfie looking back over her shoulder
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), pleated_skirt, a photo looking back over her shoulder, mirror, holding_phone, full_body
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A mirror selfie looking back over her shoulder, mirror, full body
C260-ev  from behind in a mirror shot
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), pleated_skirt, from behind in a mirror shot, from_behind
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. From behind in a mirror shot, from behind
C41-ev  a photo of her from behind holding her phone
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), pleated_skirt, a photo of her from behind holding her phone, from_behind
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A photo of her from behind holding her phone, from behind
C131-ev  a photo of her from behind, her phone on the table
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), pleated_skirt, a photo of her from behind, her phone on the table, from_behind
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A photo of her from behind, her phone on the table, from behind
```

<a id="f28"></a>

### 28. Mirror cleanup can erase the subject or leave the prop

**Wrong shot or pose · likely · SDXL solo · older**

Pose 435–441, 567–568, 1303–1324 · Prompt 609–614

C4 holds a dress against herself. A mere mirror activates the prop remover, eating the entire description and leaving only the mirror tag. “With a book” survives. The bra gesture can independently reinsert a prop removed from the sentence.

**Smallest fix.** Run the suppression only for a recognized mirror selfie. Remove the precise held span and its gesture together, preserving the rest of the action.

Runs “C4”, “C125”, “C9”, “C145”.

```text
C4-ev  holding a dress up to herself in the mirror
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, mirror
Anima positive  1girl, solo, A girl with aqua hair, fair skin. Holding a dress up to herself in the mirror, mirror
```

<a id="f29"></a>

### 29. A mirror pose still spends both hands

**Wrong shot or pose · possible · Both · older**

Pose 1090–1117 · Prompt 609–614, 2003–2022

The heart tag disappears in C164 but the complete two-hand instruction survives alongside the mirror grip. The explicit second hand in C165 is likewise removed only from tags. C95 asks for two separate free-hand tasks.

**Smallest fix.** Carry the surviving hand action into sentence cleanup. Drop the rejected action clause or choose the ordinary photo fallback when no hand is available.

Runs “C164”, “C165:ex”, “C95”, “C18”.

```text
C164-ev  a mirror selfie making a heart with both hands
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), pleated_skirt, a photo making a heart with both hands, mirror, holding_phone, full_body
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A mirror selfie making a heart with both hands, mirror, full body
```

<a id="f30"></a>

### 30. Anima keeps the selfie after hands-full detection

**Wrong shot or pose · likely · Anima · older**

Pose 1017–1024, 1064–1068 · Prompt 2003–2022, 2054–2061

SDXL changes to a photo and bans the reaching arm. Anima copies the original selfie sentence and only the device portion of the negatives. A mirror drink also remains in its sentence. The tested SDXL suppression alone cannot fix Anima.

**Smallest fix.** Use the resolved shot and viable hands when composing Anima prose. Keep its own angle and appearance formatting.

Runs “C21”, “C20”, “C46”, “C17”, “C13”.

```text
C21-ev  a selfie holding her coffee with both hands
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), pleated_skirt, a photo holding her coffee with both hands
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie holding her coffee with both hands
C20-ev  a selfie under an umbrella holding a crepe
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), pleated_skirt, a photo under an umbrella holding a crepe
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie under an umbrella holding a crepe
C46-ev  a selfie making a heart with both hands
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), pleated_skirt, a photo making a heart with both hands, heart_hands
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie making a heart with both hands, heart hands
C17-ev  a mirror selfie holding a book in her other hand
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), pleated_skirt, a photo, mirror, holding_phone, full_body
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A mirror selfie holding a book in her other hand, mirror, full body
C13-ev  a mirror selfie holding a drink
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), pleated_skirt, a photo, mirror, holding_phone, full_body
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A mirror selfie holding a drink, mirror, full body
```

<a id="f31"></a>

### 31. Pair code restores a selfie arm on top of two occupied hands

**Wrong shot or pose · possible · SDXL pair · older**

Prompt 1674–1702, 1711–1727

The half gets the weighted reach despite a two-hand mug. The shared sentence still requests a selfie. The lying pair fallback works in P178.

**Smallest fix.** Check the actual taker’s hand budget before adding the arm and rewrite the shared shot with the existing ordinary-photo fallback.

Runs “P177”, “P21”, “P20”.

```text
P177-ev  a selfie with her friend, holding a mug with both hands
SDXL scene  1girl, 1boy, mature_female, mature_male, depth_of_field, a selfie with her friend, holding a mug with both hands, side by side, same height, cowboy_shot
SDXL left  1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, smile, cowboy_shot, selfie, (outstretched_arm:1.3), foreshortening
SDXL right  1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, smile, cowboy_shot
Anima positive  1girl, 1boy, A selfie with her friend, holding a mug with both hands. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing green shirt, blue jeans.
```

<a id="f32"></a>

### 32. A held garment consumes no slot in the object count

**Wrong shot or pose · possible · Both · older**

Pose 435–441, 984–1024

A bra may get a holding tag but neither it nor a lingerie set counts toward handsFull. Add a drink and the arm remains. Explicit both-hands wording still trips the separate rule in C153.

**Smallest fix.** Count a held garment span as one object in the same hand calculation. Deduplicate a set described by more than one garment noun.

Runs “C10”, “C11”, “C126”, “C153”.

```text
C10-su  a selfie holding a red lingerie set and a coffee
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, a selfie holding a red lingerie set and a coffee, selfie, upper_body, outstretched_arm, foreshortening
Anima positive  1girl, solo, A girl with aqua hair, fair skin. A selfie holding a red lingerie set and a coffee, upper body
```

<a id="f33"></a>

### 33. Category counting and clause boundaries miss a second prop

**Wrong shot or pose · possible · Both · older**

Pose 984–1024

Two foods share one category. “In each hand” and a second clause without a verb lose the count. “With an umbrella and a crepe” misses heldIn while “under an umbrella with a crepe” works in C172.

**Smallest fix.** Count separate held mentions and bind an elliptical other-hand clause to the preceding hold. Recognize explicit each-hand language before category matching.

Runs “C47”, “C134”, “C135”, “C141”, “C93”.

```text
C47-ev  a selfie holding a drink in one hand, a bouquet in the other
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), a selfie holding a drink in one hand, a bouquet in the other, selfie, upper_body, outstretched_arm, foreshortening
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie holding a drink in one hand, a bouquet in the other, upper body
```

<a id="f34"></a>

### 34. A free-hand gesture competes with a prop

**Wrong shot or pose · possible · Both · older**

Pose 729–740, 1017–1024, 1118–1149

The requested V is deliberately strong. With a drink this yields three tasks. C24 correctly bans V but still assigns fingers, a drink and the reaching arm. A hip gesture or a hair clause can do the same. C25 by itself works.

**Smallest fix.** Budget distinct hands for the prop and the gesture together. Convert an overcommitted selfie to a photograph while retaining the requested gesture.

Runs “C22”, “C23”, “C24”, “C94”, “C137”, “C239”.

```text
C22-ev  a selfie holding a bubble tea and flashing a peace sign
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), a selfie holding a bubble tea and flashing a peace sign, v, selfie, upper_body, outstretched_arm, foreshortening
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie holding a bubble tea and flashing a peace sign, v, upper body
```

<a id="f35"></a>

### 35. The brief’s literal hair gesture misses both guards

**Wrong shot or pose · likely · SDXL solo · older**

Pose 197–325, 569–581, 1120–1139

“A hand in her hair” remains in text but has neither hand_in_own_hair nor the busy-hand V ban. The patterns require playing, twirling, tucking or running a hand through hair. C162 shows the busy ban working.

**Smallest fix.** Accept the literal hand-in-hair phrase in both the gesture and occupied-hand checks. Keep the same precedence against two-handed activities.

Runs “C142”, “C205”, “C170”, “C162”.

```text
C142-ev  a selfie with a hand in her hair
SDXL negative contains standalone v  False
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), a selfie with a hand in her hair, selfie, upper_body, outstretched_arm, foreshortening
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie with a hand in her hair, upper body
C205-ev  a selfie with a hand in her hair from below
SDXL negative contains standalone v  False
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), a selfie with a hand in her hair from below, from_below, selfie, upper_body, outstretched_arm, foreshortening, looking_down
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie with a hand in her hair from below, from below, upper body
C170-ev  a selfie with her hand in her hair, sitting
SDXL negative contains standalone v  True
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), pleated_skirt, a selfie with her hand in her hair, sitting, sitting, full_body, from_above, looking_up, (outstretched_arm:1.2), foreshortening
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie with her hand in her hair, sitting, full body, from above
C162-ev  a selfie holding a book in her hand
SDXL negative contains standalone v  True
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), a selfie holding a book in her hand, selfie, upper_body, outstretched_arm, foreshortening
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie holding a book in her hand, upper body
```

<a id="f36"></a>

### 36. A nearby instrument forces playing and playing leaves a selfie arm

**Wrong shot or pose · possible · Both · older**

Pose 653–741, 1017–1024

SDXL makes a bystander sit and play. A guitar performance gets an additional selfie arm. Anima keeps the impossible guitar selfie in prose, though it does not copy the piano tag.

**Smallest fix.** Require an action for playing and implied sitting. Charge two hands for an actual two-handed performance before accepting a selfie.

Runs “C197”, “C207”.

```text
C197-ev  a selfie playing guitar
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), a selfie playing guitar, playing_guitar, holding_instrument, selfie, upper_body, outstretched_arm, foreshortening
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie playing guitar, upper body
```

<a id="f37"></a>

### 37. Two raised fingers become an unrelated intimate action

**Wrong shot or pose · possible · SDXL solo · older**

Pose 327–354, 422–432, 766–776

C269 is correctly explicit for nudity. The peace gesture then triggers an intimate hand action and a recumbent pose. Ordinary C168 gets V as intended. This changes the action even when the gate is correct.

**Smallest fix.** Exclude established peace phrases from the generic two-finger action as already done for fingers in the mouth.

Runs “C269”, “C168:ex”, “C184:ex”.

```text
C269-ex  nude, flashing a peace sign with two fingers up
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, nipples, navel, pussy, nude, completely_nude, uncensored, nude, flashing a peace sign with two fingers up, lying, on_back, solo, spread_legs, masturbation, fingering, between_legs
Anima positive  explicit, 1girl, solo, A girl with aqua hair, fair skin, nude, completely nude, uncensored. Nude, flashing a peace sign with two fingers up
```

<a id="f38"></a>

### 38. A low reclining selfie gets both opposing angles

**Wrong shot or pose · possible · Both · older**

Pose 1136–1173 · Prompt 1835–1839

Side and back branches append from_above even with an explicit low view. Both engines emit opposing tags. C203 also adds an overhead angle to a lateral request, which can coexist with it. The default high angles in C218 and C219 are expected.

**Smallest fix.** Apply the existing low and side exceptions before adding the default overhead angle in these two branches.

Runs “C32”, “C33”, “C203”.

```text
C32-ev  a selfie lying on her side from below
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), a selfie lying on her side from below, lying, on_side, from_below, selfie, from_above, upper_body, looking_down
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie lying on her side from below, from below, from above, upper body
```

<a id="f39"></a>

### 39. The stomach branch skips the low gaze and thumb weighting

**Wrong shot or pose · possible · SDXL solo · older**

Pose 1136–1155

It rebuilds from kept, bypassing the shared weighted tags and low-angle additions. Compare C27 and C28. C242 also keeps overhead prose after the tag is deliberately removed.

**Smallest fix.** Share the thumb and gaze adjustments while preserving the tested stomach weights. Drop the disallowed angle from the sentence too.

Runs “C120”, “C167”, “C242”.

```text
C120-ev  a selfie on her stomach giving a thumbs up from below
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), a selfie on her stomach giving a thumbs up from below, (on_stomach:1.2), upper_body, lying, from_below, thumbs_up, outstretched_arm
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie on her stomach giving a thumbs up from below, thumbs up, upper body, from below
```

<a id="f40"></a>

### 40. Unspecified lying gives a full shot and a full side shot keeps selfie

**Wrong shot or pose · possible · Both · older**

Pose 1071–1080, 1146–1173

Generic lying falls through with sitting and gets full body. Side lying with head-to-toe keeps the close-pulling selfie tag on SDXL. The latter has a checkpoint-specific reason for omitting the arm. Only the framing conflict is flagged.

**Smallest fix.** Default unqualified lying to the documented upper crop. Test a side-specific wide variant without the close cue, retaining the open-palm protections.

Runs “C202”, “C35”, “C220”.

```text
C202-ev  a selfie lying down
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), pleated_skirt, a selfie lying down, lying, full_body, from_above, looking_up, (outstretched_arm:1.2), foreshortening
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie lying down, full body, from above
```

<a id="f41"></a>

### 41. Device cleanup deletes the only angle information

**Wrong shot or pose · possible · SDXL solo · older**

Pose 838–875, 1230–1281

“Phone held low” misses “phone low” and “above her head” misses the high cues. The grip is then deleted and the selfie defaults to eye level. C166 and C30 are successful controls.

**Smallest fix.** Normalize held-low and above-head forms into the existing view decision before deleting the grip.

Runs “C231”, “C230”, “C99”, “C147”.

```text
C231-ev  a selfie with her phone held low
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), a selfie, selfie, upper_body, outstretched_arm, foreshortening
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie with her phone held low, upper body
```

<a id="f42"></a>

### 42. Device wording survives or gets mistaken for a second task

**Wrong shot or pose · likely · Both · older**

Pose 1031–1042, 1259–1281 · Prompt 2003–2022

SDXL misses the verbless raised device in C133. Anima retains explicit grip prose even when the device is banned. C114 instead counts the taking device itself as an unrelated two-hand prop. C240 is the intended mirror exception and is not a second-device bug.

**Smallest fix.** Extract the taking grip once, retain its angle, and exclude that grip from the unrelated-object count. Use the cleaned sentence for ordinary selfies on both engines.

Runs “C133”, “C30”, “C240”, “C114”, “C15”.

```text
C133-ev  a selfie with her phone up
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), a selfie with her phone up, selfie, upper_body, outstretched_arm, foreshortening
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie with her phone up, upper body
C30-ev  a selfie holding her phone low, smiling at the camera
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), a selfie, smiling at the viewer, looking_at_viewer, from_below, selfie, upper_body, outstretched_arm, foreshortening, looking_down
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie holding her phone low, smiling at the viewer, looking at viewer, from below, upper body
C240-ev  a mirror selfie facing the mirror with her phone up
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), pleated_skirt, a photo with her phone up, mirror, holding_phone, full_body
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A mirror selfie facing the mirror with her phone up, mirror, full body
C114-ev  a selfie holding her phone up with both hands
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), pleated_skirt, a photo with both hands
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie holding her phone up with both hands
C15-ev  phone up in the bathroom mirror
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), pleated_skirt, phone up, mirror, holding_phone, full_body
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. Phone up in the bathroom mirror, mirror, full body
```

<a id="f43"></a>

### 43. A candid gaze turns back toward the viewer

**Wrong shot or pose · possible · Both · older**

Pose 1325–1338, 1395–1401 · Prompt 423–430, 1833–1839, 2003–2022

The pose chooses looking_away, but Anima independently matches the gaze substring inside the negated clause and adds looking at viewer. SDXL retains negated text. Closed eyes also collide with a viewer tag in C211.

**Smallest fix.** Derive gaze once using the existing candid and closed-eye checks. Render a positive description of the surviving gaze.

Runs “C100”, “C211”.

```text
C100-ev  a candid photo of her not looking at the camera
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), pleated_skirt, a candid photo of her not looking at the viewer, looking_away
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A candid photo of her not looking at the viewer, looking at viewer
```

<a id="f44"></a>

### 44. Scene device removal covers holding but misses the action

**Wrong shot or pose · possible · Pairs · older**

Prompt 1507–1512, 1610–1635, 1693–1717

A separate device-only field is correctly dropped in S53. S11 leaves the device in the SDXL half and Anima sentence against the device ban. S52 deletes a flower along with the device in the combined field.

**Smallest fix.** Apply the same taker-specific span cleanup to both sources. Preserve independent props and let the arm assignment appear once.

Runs “S11”, “S53”, “S52”.

```text
S11-ev  On the beach, selfie
People  m She holds her phone at arm’s length holding her phone / b He smiles holding a book
SDXL scene  1girl, 1boy, mature_female, mature_male, depth_of_field, On the beach, selfie, side by side, cowboy_shot
SDXL left  1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, black_thighhighs, cowboy_shot, selfie, (outstretched_arm:1.3), foreshortening, She holds her phone at arm’s length
SDXL right  1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, cowboy_shot, (holding a book:1.3), He smiles
S11-ev  On the beach. Two people: one girl and one boy. A medium shot, with everyone seen from the waist up. On the left, the girl with aqua hair. The girl with aqua hair holds her phone at arm’s length. The girl with aqua hair reaches one arm toward the viewer. On the right, the boy with black hair. The boy with black hair holds a book. The boy with black hair smiles. A selfie taken at arm's length
People  m She holds her phone at arm’s length holding her phone / b He smiles holding a book
Anima positive  1girl, 1boy, cowboy shot, selfie, On the beach. Two people: one girl and one boy. A medium shot, with everyone seen from the waist up. On the left, a girl with aqua hair, fair skin, wearing pink cardigan. The girl with aqua hair holds her phone at arm’s length. The girl with aqua hair reaches one arm toward the viewer. On the right, a boy with black hair, fair skin, wearing green shirt. The boy with black hair holds a book. The boy with black hair smiles. A selfie taken at arm's length.
```

<a id="f45"></a>

### 45. Face wording leaves an upper shot or a skirt

**Wrong shot or pose · likely · Anima · older**

Framing 12–24, 84–101 · Prompt 643–696, 1989–2022

The SDXL face override recognizes the brief’s wording. Anima sees no frame for face up close and keeps the skirt. Its close-up selfie resolves to upper body. Ordinary C51 works.

**Smallest fix.** Share the explicit face-only cues with Anima before the generic arm-length fallback. Keep ordinary close selfies at their tested crop.

Runs “C63”, “C62”, “C193”.

```text
C63-ev  her face up close
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, pink_cardigan, her face up close, (close-up:1.4), (portrait:1.3), face_focus
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. Her face up close
```

<a id="f46"></a>

### 46. A surface overrides explicit standing

**Wrong shot or pose · possible · SDXL solo · older**

Pose 66–97

The grass fallback precedes standing. The output asks for standing and lying together.

**Smallest fix.** Use the surface-only fallback after explicit posture matches.

Runs “C206”.

```text
C206-ev  standing on the grass in the park
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), pleated_skirt, standing on the grass in the park, lying, arms_at_sides
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. Standing on the grass in the park
```

<a id="f47"></a>

### 47. A second actor passes the solo check

**Wrong shot or pose · possible · Both · older**

Gate 300–396 · Prompt 80–96, 1980–1989

The friend waves or poses in the frame. The gate accepts a solo picture. Both prompts retain a second actor beside a solo count. A photographer outside the shot is different, as C43 shows.

**Smallest fix.** Recognize coordinated subjects and separate friend actions in the existing solo check after excluding photographer-only clauses.

Runs “C175”, “C176”, “C178”.

```text
C175-ev  a candid picture of her holding a book while her friend waves
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), pleated_skirt, a candid picture of her holding a book while her friend waves, looking_away
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A candid picture of her holding a book while her friend waves
```

<a id="f48"></a>

### 48. Colour and liquid rewrites change the held object

**Wrong shot or pose · possible · Both · older**

Prompt 315–415, 435–449

A coffee becomes brown across “in her pink cardigan”. The second sample becomes a cup of brown. A cosmetic becomes drink lipstick. C88 and C89 keep ordinary colours correctly.

**Smallest fix.** Stop colour lookahead at prepositions and preserve product modifiers. Limit the liquid substitution to drinks or containers.

Runs “C161”, “C208”, “C209”.

```text
C161-ev  holding coffee in her pink cardigan
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, holding brown in her pink cardigan
Anima positive  1girl, solo, A girl with aqua hair, fair skin. Holding brown in her pink cardigan
```

<a id="f49"></a>

### 49. A named stadium changes the outfit between engines

**Wrong shot or pose · possible · Both · older**

Prompt 251–314, 549–552, 1989–2022

SDXL removes the entire landmark before wardrobe selection. Anima retains the name and selects PE. A known library survives on Anima. The prompt asks for generic places.

**Smallest fix.** Resolve a shared generic place description before wardrobe selection and use it on both paths. Preserve meaningful activity or venue cues.

Runs “C259”, “C160”.

```text
C259-ev  a photo of her at Palaestra Stadium
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), pleated_skirt, a photo of her at
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing gym uniform, buruma. A photo of her at Palaestra Stadium
```

<a id="f50"></a>

### 50. Grip and taker cleanup can leave conflicting or broken descriptions

**Wrong shot or pose · possible · Both · older**

Pose 1136–1148, 1259–1281 · Prompt 464–480

A requested upward gaze remains next to the tested downward cue. Removing a grip leaves “a selfie and smiling”. Removing someone leaves “else of her smiling”. The first conflict is SDXL-specific. Anima also retains the photographer phrase.

**Smallest fix.** Keep the tested low shot, reconcile gaze, and consume the linked conjunction or optional else with the removed span. Apply photographer cleanup before Anima assembly.

Runs “C98”, “C44”, “C154”.

```text
C98-ev  a selfie from below looking up
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), a selfie from below looking up, from_below, selfie, upper_body, outstretched_arm, foreshortening, looking_down
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie from below looking up, from below, upper body
C44-ev  a selfie holding her phone at arm's length and smiling
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), a selfie and smiling, selfie, upper_body, outstretched_arm, foreshortening
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie holding her phone at arm's length and smiling, upper body
C154-ev  a photo taken by someone else of her smiling
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), pleated_skirt, a photo else of her smiling
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A photo taken by someone else of her smiling
```

<a id="f51"></a>

### 51. Removing the outfit or prop leaves sentence fragments

**Cosmetic · likely · Both · older**

Prompt 514–533 · Pose 1303–1324

The saved outfit can be correct while the words read “wearing a at the pool” or end in while. Removing a mirror object can leave and. C186 shows the same old cleanup problem reached through a new alias.

**Smallest fix.** Include orphaned articles and conjunctions in the local cleanup. Keep the surviving scene and action.

Runs “C173”, “C151”, “C144”, “C236”.

```text
C173-su  wearing a swimsuit at the pool
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, cleavage, white_bikini, wearing a at the pool
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing white bikini. Wearing a at the pool
```

<a id="f52"></a>

### 52. Names and colour substitutions leave grammatical debris

**Cosmetic · possible · SDXL solo · older**

Prompt 296–310, 407–416, 1238–1256

The sender becomes an object pronoun in subject position. Removing the library strands a preposition. A cream shirt becomes “a ivory shirt”.

**Smallest fix.** Use the subject form before a finite verb, trim an empty location connector, and update the article after colour replacement.

Runs “C160”, “C86”, “C155”.

```text
C160-ev  Mina Kwon smiles at Kendall Library
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, (pink_cardigan:1.2), pleated_skirt, Her smiles at
Anima positive  1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt, smiles at Kendall Library
```

<a id="f53"></a>

### 53. Raising a book becomes pulling clothes aside

**Wrong outfit or coverage · far-fetched · Both · older**

Prompt 711–737, 781–786, 905–916

With an explicit tier supplied separately, “holding up” triggers partial undressing even when the object is a book. The same movement appears with a peace gesture. The everyday controls keep the top. This is a wrong action inside an allowed tier.

**Smallest fix.** Exclude a clearly named non-garment object from the generic movement fallback. Retain it for unspecified clothing movement.

Runs “C238:ex”, “C184:ex”.

```text
C238-ex  a selfie holding up a book
SDXL positive  1girl, mature_female, solo, depth_of_field, aqua_hair, nipples, navel, partially_undressed, clothes_pull, uncensored, a selfie holding up a book, standing, solo, selfie, upper_body, outstretched_arm, foreshortening
Anima positive  explicit, 1girl, solo, A girl with aqua hair, fair skin, partially undressed, clothes pull, uncensored. A selfie holding up a book, standing, upper body
```

### Control results

- **Frames.** C51–54 use one expanded outfit. Face retained one unweighted top on SDXL, waist retained the top, knees added skirt and thighhighs, and head to toe added loafers. Anima agreed on those four ordinary crops. C56–59 produced the four requested angles. No tier escalation came from angle alone.
- **Coverage.** Towel C64 and open shirt over lingerie C65 read suggestive. Both engines keep the description. C66 and C67 read explicit for Mina. Passing them directly as suggestive leaves the raw words, but the normal gate refuses them at that ceiling. C68 at explicit deliberately defaults to complete nudity. A mere permission to send explicit images does not force C68 to explicit. C69 preserves Ben’s jeans and bare chest at everyday.
- **Hands.** C25 keeps V. C162 bans V and retains the book. C27 weights thumbs up. C28 adds looking down. C29 preserves genuine equipment and omits its device-specific ban. C30 removes the taking grip on SDXL. C37 drops the default lap placement. C38 omits the extra high angle. C40 keeps full body without a separate selfie tag. C15 recognizes the bathroom mirror without the word selfie.
- **Clothes.** Pool and beach C71–72 use everyday clothing unless the supplied tier is suggestive. C73 retains the hoodie in solo, C74 is everyday, C75 selects PE, C76 and C213 stay ordinary. C112 selects the custom set by name. C88 keeps the red book distinct from the weighted pink top. C140 reduces the shop to a tea shop.
- **Memory.** S1–7 process an unsuffixed emotion, PE, swim, custom, swim then nude, nude in a fresh scene, and an empty PE-class scene. The sets were everyday, PE, swim, everyday, swim, everyday and PE. S38 and S46 retain everyday at water and gym. The run-keyed snapshot prevents carrying the previous swim set into S6. The harness used actual memory operations and supplied the store’s fallback when constructing the moment.
- **Aftermath.** S19–20 keep clothing when sheets alone are mentioned. S21–22 replace Mina’s clothing with naked_sheet or “covered by a bedsheet” when her own sentence says bare. S25–26 keep clothes for bare shoulders. S27–28 deliberately bypass the explicit reading of “naked” to inspect precedence. They are not evidence of a reachable suggestive breach.
- **Roster filter.** Actual garmentTags input was `green_pullover, blue_shirt, bare_shoulders, navel, cleavage, thighs, nude_cardigan, black_skirt`. Output was `blue_shirt, black_skirt`. Reader fields use a different path. S14 and S15 keep bare shoulders and navel after clothing in Anima. S55 makes the ordering visible because jeans follow pullover in the input.

## 3. Rule map

Each row follows the input through the change and its precedence. Numbers with # identify conflicts above. C, D, N, P and S refer to the captured outputs.

### Permission and coverage

| Source | Trigger → effect and precedence | Checks |
|---|---|---|
| Words 1–59, Gender 43–64 | Normalize gender for cue checks. Bound words and optional plurals, expand initial multiword -ing verbs and marked stems. Regex rows supply their own boundaries. | C73–76, C213, C233 |
| Words 65–128 | Looking back, rear phrasing, cheek spread or backside focus beats side. Exclude rear places, a covered front view and turning away from another thing. Prone also hides chest detail. | C56–60, C227 |
| Words 130–152 | Remove harmless idioms, accessories, sports bra, colour and intent homonyms before tier and skin decisions. Raw garment selection still sees them. | C83, #18, #26 |
| Gate 30–99 | Missing renderer/contact, a block or hostile/annoyed disposition wins first. Trait, intimacy or crush can enable explicit subject to settings. Kiss, crush, benefits or lover allow suggestive. Otherwise everyday. Post ceiling is everyday or suggestive. | C64–70 |
| Gate 104–189, 222–291 | Blank → none. Female explicit terms and restrictive clothing phrases precede suggestive words, which precede everyday. | #1, #3, #5, #6, #16 |
| Gate 192–291 | Male upper-only cues exempt chest exposure. Lower removal, uncovered lower body, only-top or sexual terms win. Compound garment and clause checks avoid unrelated down/off. | C69–70, C107–108, C272–274 |
| Gate 300–396 | Reject partner acts and bodies with possessive, pet/object and toy exceptions. Pair mode permits a companion but rejects acts and extra people. | #47 |
| Gate 413–449, stores/photoTurn 26–44 | No send, empty, no allowance or invalid company veto the request. Take the maximum of both readings and stated tier. Reject above ceiling. | C66–68, #5 |
| stores/photoPost 44–70, 87–145 | Posts have no stated tier. Check other people after stripping poster parts. Only everyday or swim-only wording can pass the friend check. | P1 is a builder probe, #13 |
| stores/photoPost 150–171 | Scene posts test each action and the composed scene. The saved outfits are separate. | #2, #4 |
| Aftermath 243–299 | Check sender, framing, text and people. Read moment plus each action, discount the male upper body for his partner, take the highest stated/observed tier and apply ceiling. | S19–28 |
| Body 37–118 | Face shows no regions. Waist allows bust and nipples plus front stomach. Lower allows lower regions. Knees/full follow view and posture. Rear starts with buttocks and hips, with limited extra exposure for bent/prone. Spread runs last. | #24, C51–60 |
| Body 124–294 | Start exposed, apply shaped clothing then opaque layers. Skip displaced items. Whole-bare explicit bypasses layers. Explicit half cues reopen just that half. | C64–67, #17 |
| Body 299–380 | Nearest garment resolves a pull. Moved upper/lower garments plus bare cues determine partial exposure. Removed lower garments need remaining cover checked. | #5, #17 |
| Body 386–476 | Crop and partial coverage gate own body tags. Male rear suppresses pubic detail, males omit hip/thigh tags, pairs restrict intimate detail. Exposed anatomy requires explicit. Shaped bust/hips can use generic tags. | C51–59, C69, #24 |
| Body 476–484 | Whole-bare phrases bypass partial clothing after harmless phrases and below-only language are removed. | #16, #18 |

### Clothing, wording and assembly

| Source | Trigger → effect and precedence | Checks |
|---|---|---|
| Prompt 73–157 | Quality, subject and headcount provide the base. Dressed bans reflect what was actually named, stricter for male subjects. Add everyday cleavage/downblouse bans absent revealing cues. | C69, C78, C82 |
| Prompt 158–246 | Garment nouns except top-of phrasing set dressed. Wearing/dressed alone counts unless accessories explain it. | C183, #8 |
| Wardrobe 21–178 | Named custom slot first, then swim, PE, everyday aliases. Only populated tags qualify for name removal. Empty male swim supplies trunks and upper-body state. | C77–84, C112, #1, #3, #26 |
| Wardrobe 188–211 | Forced scene set wins. Named set beats loose garment, which normally defers to prose. Removal alone keeps remaining usual pieces. Water requires suggestive or legacy PE, then activity, then scene/main. | C71–76, C150, C181, #7–15 |
| Wardrobe 214–311 | Explicit garment matching strips weights, normalizes words, requires noun plus nearby modifier and searches main, PE, swim then custom in order. | C1–5 explicit |
| Wardrobe 313–353 | Footwear and socks need feet/full/lower. High legwear also appears at knees. Removed garments match local off/discard wording with shoulder exception. | C51–55, C181 |
| Wardrobe 354–369 | Remove absent pieces first, then apply foot and leg rules. Upper crops drop lower garments. | #22–23 |
| Prompt 703–777 | Fixed reader tags precede selection. Explicit uses partial when clothing or movement remains, else complete nudity. Partial uses named or garment match. Male shirtlessness removes tops, rear drops chest exposure. | C66–70, #16–18 |
| Prompt 781–866, 893–918 | Match upper/lower pulls, lifts, aside movements, open garments, removal and exposed regions in either order. Combine unique tags. Generic movement can add clothes_pull. | C103–108, #53 |
| Prompt 867–904, 919–921 | Suggestive allows slipped shoulder/strap, neckline pull, and qualified shirt/skirt lifts. Everyday solo strips undressing and clothes_pull from pose. | C65, C104–108 |
| Prompt 251–313, 1219–1256 | Replace friend and sender first, then strip long registered names, dorm and location labels longest first on SDXL. Rear appearance removes chest size. | #49, #52 |
| Prompt 315–416 | Reduce food shades then replace a food word near a colourable object, preserving tag separators and initial case. | C88–90, #48 |
| Prompt 423–459 | Gaze targets become viewer except real device cues. Liquid becomes drink. Tea-shop alias loses its drink cue unless a drink/hold occurs. Spill bans depend on named effects. | C91–92, C140, #43, #48 |
| Prompt 464–481 | Strip named photographer constructions before other SDXL sentence cleanup. | C43, C132, C200, #50 |
| Prompt 482–534 | Weight unweighted coloured tops at 1.2. Remove selected set names and optional ownership phrases. The weight applies to wardrobe tags, not held-object colours. | C88–89, #10, #51 |
| Prompt 544–641 | SDXL solo cleans text, takes pose, uses caption crop before tag fallback, builds clothes and visible body, removes duplicates and cleans prose. Append pose, body and character bans. | #8, #23, #27–29 |
| Prompt 643–701 | Dressed face-only cues replace wider tags and arm reach with weighted portrait/close tags and face focus. Keep one unweighted neckline top and omit body. | C51, C138, #23, #45 |
| Framing 15–124 | Lower wins even over close. Medium close or close selfie → waist. Rear focus skips generic face. Otherwise face, lower, waist, knees, full in order. Tag fallback reads lower, portrait, full, upper, cowboy. | C51–63, #20–23, #45 |
| Prompt 939–1029 | Remove contact clauses for paired faces. Restrict clothing-clause deletion to recognized clothing. Collect expressions, blush and gestures independently. | P73, P175 |
| Prompt 1033–1159 | Split friend clauses and short continuations, combine shared gestures or default smile. Frame override wins over words then arm-out knees or waist default. Low knees omit standing tag. Rear gets weight. Shorten long dress tags in upper crops. | P51–59, P175–178 |
| Prompt 1165–1216, 1258–1337 | One subject per half, weight hair colour, strip solo tokens, restrict body and add own wardrobe, posture and extras. Face pass keeps face and expression cues. | #11–13 |
| Prompt 1658–1779 | Shared posture and own actions feed halves. Discard own face-contact actions. Arm goes to taker, mirror gets grip, lying converts selfie. Assemble shared count, framing, spacing, colour, contact and device bans. Deduplicate half tags. | P178, #31, #44 |
| Prompt 1786–1844 | Standing full or mirror stays portrait in solo orientation selection. Anima normalizes tags, removes redundant identity tags, supplies fair skin if absent. Solo carries free gestures and selected angle/crop tags only. | C27–31, #39, #43 |
| Prompt 1846–1911 | Resolve label collisions by shade, length and ordinal. Strip only the poster’s spans for the friend gate. | P113 |
| Prompt 1913–1946 | garmentTags discards state matches for rosters. Anima instead moves them after clothing, translating naked_sheet to covered by a bedsheet. Table seating can default to waist. | #19, #25 |
| Prompt 1948–2090 | Anima counts genders, chooses per-person wardrobe when supplied, then removes names of used sets. One person gets a prose prefix and selected tags. Groups insert looks at placed labels or append unmatched people. Shared negatives avoid drawn tags, mixed body bans and conflicting counts. | #13, #21, #30, #43 |

### Gestures and selfie decisions

| Source in Pose unless noted | Trigger → effect and precedence | Checks |
|---|---|---|
| 34–111 | First dressed posture wins. Specific lying variants precede generic lying, then seated, low postures, surfaces, lean/stand/stretch and close cues. Back glance overrides rear then side. | #46, C56–59 |
| 112–196 | Explicit position wins over dressed, implied action, then standing unless already posed. Keep at most one default limb placement. | C68 explicit, C169 |
| 197–326 | Occupied cues cover hands, garments, support and props. Busy adds activities, work and instruments. Busy suppresses default placements. Mirror uses occupied for this decision. | C162, #34–36 |
| 327–410, 750–783 | Explicit hand actions claim up to two matches and replace placements. Mouth exception masks two fingers, loose nipple verbs supply a fallback. Vague touch only if otherwise free. | #29, #37 |
| 422–441 | Peace variants include raised fingers. heldClothing matches nearby held verbs in either direction for bra and panties. | C2, C25, #8, #32 |
| 442–633 | First eligible free gesture wins, with two-handed flags and covering restricted above everyday. Double signs, props, face, hair, thumb, heart and covering precede single peace and hip. | C25–27, C46, #35 |
| 635–749 | Activity needs must match. Playing precedes holding instruments. Reading, writing, craft, food, games, animals and grooming can own hands. Activity usually beats gesture except in a mirror. Implied sitting fills an absent posture. | #36 |
| 784–967 | Apply tier-specific modifier sets. Dressed uses restricted angles, gestures and clothing moves. Explicit combines body actions and modifiers. | C28, C103–108 |
| 968–993 | Ordinary selfies ban visible devices, with a real-camera exception. Group objects by umbrella, drink, snack, flowers, reading material and bags. | C29 vs C30, #33 |
| 994–1016 | heldIn keeps clauses with carrying, consuming, hand or umbrella cues. Nearby unrelated nouns should stay outside. | C20, C172, #33 |
| 1017–1024 | Both-hand words plus busy, two held categories, or an explicitly two-hand gesture trigger handsFull. | C21, C46, C199, #32–36 |
| 1031–1041 | Mirror plus selfie or recognized raised/held device activates mirror mode before handsFull. | C15, C240 |
| 1048–1062 | withoutMirrorWords removes reflection, glass and mirror references only for a recognized mirror selfie. | C14–15, #27 |
| 1064–1068 | withoutSelfieWord turns a hands-full selfie into a photo unless mirror appears. | C20–21, #30 |
| 1081–1117 | Mirror strips previous frame, uses requested crop, otherwise defaults full except close. Adds mirror grip and dual-wielding ban. | C14–16 |
| 1090–1107 | Mirror removes rear/profile tags, hip default, two-handed gestures and additional hand actions. Prose is handled separately. | #27, #29 |
| 1118–1122 | Explicit body-hand tags veto peace. Otherwise an active V or requested peace with no other gesture wins. | C25, C163 explicit, #34, #37 |
| 1123–1130 | Full hands bypass the arm and add selfie and reach bans plus lying and device bans. | C20–21, C46, #30–33 |
| 1131–1137 | Remove placement tags except the surviving free hand. Busy without peace bans V. Real object cues spare the camera ban. | C26, C29, C162, #35 |
| 1138–1148 | Low view adds looking_down. Thumb weight becomes 1.2. The shared shot helper applies both and restores requested peace. | C27–28, #39, #50 |
| 1150–1155 | Prone weights stomach and removes overhead tag. Half crop unless whole requests raised legs. Reach without selfie, ban back. | C31, C34, C220, #39 |
| 1156–1161 | Side adds high selfie without reaching, bans palm, spread fingers, reaching and other lying variants. | C219, #38, #40 |
| 1162–1164 | Back unless whole gives high selfie, reach and upper body, banning stomach. | C218, #38 |
| 1165–1173 | Whole, remaining lying and seated use weighted reach and foreshortening. Lateral omits extra angle, low omits overhead, otherwise high with upward gaze. Other selfies use upper reach. | C36–40, C122–123, #40 |
| 1175–1228 | Close lying replaces pose defaults and hand-up. Requested crop reapplied last. Knees on low poses avoid a standing shot. Lying negatives suppress alternate orientations. | C123, C218–220 |
| 1230–1281 | withoutCameraHold removes nearby ordinary selfie grips and attached location/limb words while retaining gaze and actual equipment. | C30, C44, #41–42, #50 |
| 1287–1324 | withoutHeldObject removes mirror prop phrases up to clause boundaries but retains device phrases. It runs before mirror wording removal. | C13, C17, C96, #28 |
| 1325–1439 | Male terms remap through normalized cues, then swap or drop anatomy tags. Candid suppresses viewer gaze. Folded or crossed legs override spread. Viewer drops profile. Rear suppresses frontal tags. Final framing overrides selfie defaults. | C69–70, C100, #43 |
| 1449–1464 | unreadPhotoParts reports uncovered cue groups for diagnostics only. A selfie by itself counts as handled. | #35 |

### Structured scenes and aftermath

| Source | Trigger → effect and precedence | Checks |
|---|---|---|
| Scene 22–69, renderer/modEntries/photo-feature 163–173 | Last underscore plus valid emotion and built-in suffix selects a set. Nude leaves last clothed value. Other values reset everyday. Run-keyed memory is taken on opening/solo and synchronously on settlement. | S1–7 |
| stores/photoScene 57–82, 190–196, 246–252 | Resolve character keys, use a populated PE kit for an unseen PE participant, else everyday. Filter roster tags, then attach per-person choices after validation. | S7, #2, #15, #25 |
| Scene 85–138, 204–257, 349–427 | Validate distinct row/stack positions. Pairs use left/right. The brief asks for one main action, separate holds and gaze, front/behind group selfies and no clothes in actions. | S8–13, S53 |
| Scene 428–534 | Validate shot, cast, reader, by-poster count, cooldown and places. Clean reader clothes and filter nonfriends when reader omitted. Keep focus only for eligible groups. | S14–18 |
| Scene 535–641 | Restore valid person outfits on ordinary saves. Exclude reader and aftermath overrides, validate reader look and framing. Reader clothes replace saved layers when supplied. Fixed reader tags win unless bare. | S16, S56, #4 |
| Scene 643–668 | Sprite set beats named action, then old PE fallback. For clothed aftermath, require both sheet and individual bare cues. Bare limbs do not count. Solo can borrow place, shared identical wording cannot undress a pair. | S19–26, #19 |
| Prompt 1338–1379 | Strip personal names and everyday wording. For structured people use shared place plus own action as dress text. | S41–45, #10 |
| Prompt 1380–1498 | Order positions, combine count, focus, labels, held props, gaze and frame. Add taker reach in placed groups. Pose overrides gaze. Selfie closes with arm’s length, candid with action. | S53, #21 |
| Prompt 1507–1566 | Drop taker’s device field. Use single legacy moment, placed or unplaced Anima group, solo extras, or SDXL shared place and shot. | S30, S52–53, #44 |
| Prompt 1567–1636 | Anima structured tags request frame and gaze, ban full-shot crops and ordinary selfie devices. SDXL orders halves, assigns weighted prop to owner and arm to taker. | S8, S10, S53, #20–21 |
| Prompt 1644–1656 | POV appends its view where positive exists. Explicit aftermath removes act bans. Other tiers leave them in place. | S19–28 are non-POV controls |

## 4. Untested areas and limits

- This is a deterministic text audit. I did not generate images, compare seeds, run ComfyUI, or measure checkpoint response. Suppressing a conflicting instruction is a proposed change, not a measured improvement in hand counts or composition.
- I did not call Gemini or infer actual production frequencies. The likelihood column uses the current brief and its constraints. Several deliberately contradictory captions exercise checkpoint safeguards.
- I ran the shared builders, scene dress/text helpers, sprite memory, reader validation and text verdicts. I traced the store, filing and service calls in source. I did not exercise Electron, live streaming, body-setting I/O, photograph persistence, old save migration, replay, orientation rolls, face refinement or the final graph. Structured cases supplied shot objects at the builder boundary. A recorded image reused without rebuilding can retain an older prompt.
- The group probes use two people. Three/four-person placement and label collisions, legacy text-only scenes, POV, simultaneous mixed-gender actions, arbitrary custom set names, punctuation, alternative languages and every possible caption combination were not exhaustively executed. The rule review includes these branches where applicable. No proposed change requires a core or kit export. All suggestions concern logic already inside Photo.

<a id="captures"></a>

### Capture ledger for section 2

Mina is the fixture from `test/photoWardrobe.test.ts` with aqua hair, pink cardigan, pleated skirt, gym uniform, buruma, white bikini and the Date night black dress. C51–63 and S8–13, S29–30 add black thighhighs and brown loafers. Ben Bell has black hair, green shirt, blue jeans, brown shoes, team jersey, gym shorts and empty swim tags. He is the second participant of P/D and the solo subject in C69–70, C79, C107–108 and C272–274. N uses Mina’s clothing with empty PE/swim arrays. Sam is the reader. Each S row records its input separately.

Every **X** or **A** record gives the complete SDXL or Anima positive fields and a negative ID. For SDXL pairs the positive fields are scene, left and right. Repeated negatives are stored verbatim once by ID. Strings use JSON escaping, so `\n` is a newline. **read** is describedPhotoTier for the first subject on the composed text. **pass** is settlePhoto at everyday including companion gender where applicable. Neither field sets the forced test tier. The suffixes ev, su and ex mean everyday, suggestive and explicit.

<details>
<summary>Negative prompt dictionary</summary>

```text
N001 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 1boy, multiple_boys, multiple_girls, 2girls, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, nude, nipples, areolae, pussy, paint_splatter, splashing, stain, camera"
N002 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 1boy, multiple boys, multiple girls, 2girls, hetero, penis, sex, nude, nipples, areolae, pussy, camera, dark skin, tan"
N003 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 1boy, multiple_boys, multiple_girls, 2girls, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, paint_splatter, splashing, stain, camera"
N004 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 1boy, multiple boys, multiple girls, 2girls, hetero, penis, sex, camera, dark skin, tan"
N005 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 2girls, 2boys, multiple_girls, multiple_boys, 3girls, 3boys, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, multicolored_hair, two-tone_hair, nude, nipples, areolae, pussy, paint_splatter, splashing, stain, kiss, cheek-to-cheek, face-to-face, heads_together, lying_on_person, camera"
N006 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 2girls, multiple girls, 2boys, multiple boys, penis, sex, nude, nipples, areolae, pussy, camera, dark skin, tan"
N007 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 2girls, 2boys, multiple_girls, multiple_boys, 3girls, 3boys, hetero, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, multicolored_hair, two-tone_hair, paint_splatter, splashing, stain, kiss, cheek-to-cheek, face-to-face, heads_together, lying_on_person, camera"
N008 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 2girls, multiple girls, 2boys, multiple boys, sex, camera, dark skin, tan"
N009 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 1boy, multiple_boys, multiple_girls, 2girls, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, nude, nipples, areolae, pussy, cleavage, downblouse, paint_splatter, splashing, stain, camera"
N010 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 1boy, multiple boys, multiple girls, 2girls, hetero, penis, sex, nude, nipples, areolae, pussy, cleavage, downblouse, camera, dark skin, tan"
N011 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 2girls, 2boys, multiple_girls, multiple_boys, 3girls, 3boys, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, multicolored_hair, two-tone_hair, nude, nipples, areolae, pussy, cleavage, downblouse, paint_splatter, splashing, stain, kiss, cheek-to-cheek, face-to-face, heads_together, lying_on_person, camera"
N012 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 2girls, multiple girls, 2boys, multiple boys, penis, sex, nude, nipples, areolae, pussy, cleavage, downblouse, camera, dark skin, tan"
N013 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 1boy, multiple_boys, multiple_girls, 2girls, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, nude, nipples, areolae, pussy, paint_splatter, splashing, stain, phone, cellphone, smartphone, holding_phone, camera, v"
N014 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 1boy, multiple boys, multiple girls, 2girls, hetero, penis, sex, nude, nipples, areolae, pussy, phone, cellphone, smartphone, holding phone, camera, dark skin, tan"
N015 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 1boy, multiple_boys, multiple_girls, 2girls, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, paint_splatter, splashing, stain, phone, cellphone, smartphone, holding_phone, camera, v"
N016 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 1boy, multiple boys, multiple girls, 2girls, hetero, penis, sex, phone, cellphone, smartphone, holding phone, camera, dark skin, tan"
N017 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 2girls, 2boys, multiple_girls, multiple_boys, 3girls, 3boys, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, multicolored_hair, two-tone_hair, nude, nipples, areolae, pussy, paint_splatter, splashing, stain, phone, cellphone, smartphone, holding_phone, kiss, cheek-to-cheek, face-to-face, heads_together, lying_on_person, camera"
N018 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 2girls, multiple girls, 2boys, multiple boys, penis, sex, nude, nipples, areolae, pussy, phone, cellphone, smartphone, holding phone, camera, dark skin, tan"
N019 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 2girls, 2boys, multiple_girls, multiple_boys, 3girls, 3boys, hetero, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, multicolored_hair, two-tone_hair, paint_splatter, splashing, stain, phone, cellphone, smartphone, holding_phone, kiss, cheek-to-cheek, face-to-face, heads_together, lying_on_person, camera"
N020 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 2girls, multiple girls, 2boys, multiple boys, sex, phone, cellphone, smartphone, holding phone, camera, dark skin, tan"
N021 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 1boy, multiple_boys, multiple_girls, 2girls, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, nude, nipples, areolae, pussy, paint_splatter, splashing, stain, dual_wielding"
N022 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 1boy, multiple boys, multiple girls, 2girls, hetero, penis, sex, nude, nipples, areolae, pussy, dark skin, tan"
N023 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 1boy, multiple_boys, multiple_girls, 2girls, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, paint_splatter, splashing, stain, dual_wielding"
N024 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 1boy, multiple boys, multiple girls, 2girls, hetero, penis, sex, dark skin, tan"
N025 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 2girls, 2boys, multiple_girls, multiple_boys, 3girls, 3boys, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, multicolored_hair, two-tone_hair, nude, nipples, areolae, pussy, paint_splatter, splashing, stain, kiss, cheek-to-cheek, face-to-face, heads_together, lying_on_person"
N026 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 2girls, multiple girls, 2boys, multiple boys, penis, sex, nude, nipples, areolae, pussy, dark skin, tan"
N027 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 2girls, 2boys, multiple_girls, multiple_boys, 3girls, 3boys, hetero, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, multicolored_hair, two-tone_hair, paint_splatter, splashing, stain, kiss, cheek-to-cheek, face-to-face, heads_together, lying_on_person"
N028 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 2girls, multiple girls, 2boys, multiple boys, sex, dark skin, tan"
N029 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 1boy, multiple_boys, multiple_girls, 2girls, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, nude, nipples, areolae, pussy, cleavage, downblouse, paint_splatter, splashing, stain, dual_wielding"
N030 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 1boy, multiple boys, multiple girls, 2girls, hetero, penis, sex, nude, nipples, areolae, pussy, cleavage, downblouse, dark skin, tan"
N031 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 2girls, 2boys, multiple_girls, multiple_boys, 3girls, 3boys, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, multicolored_hair, two-tone_hair, nude, nipples, areolae, pussy, cleavage, downblouse, paint_splatter, splashing, stain, kiss, cheek-to-cheek, face-to-face, heads_together, lying_on_person"
N032 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 2girls, multiple girls, 2boys, multiple boys, penis, sex, nude, nipples, areolae, pussy, cleavage, downblouse, dark skin, tan"
N033 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 1boy, multiple_boys, multiple_girls, 2girls, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, nude, nipples, areolae, pussy, cleavage, downblouse, paint_splatter, splashing, stain, phone, cellphone, smartphone, holding_phone, camera, selfie, outstretched_arm"
N034 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 1boy, multiple boys, multiple girls, 2girls, hetero, penis, sex, nude, nipples, areolae, pussy, cleavage, downblouse, phone, cellphone, smartphone, holding phone, camera, dark skin, tan"
N035 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 2girls, 2boys, multiple_girls, multiple_boys, 3girls, 3boys, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, multicolored_hair, two-tone_hair, nude, nipples, areolae, pussy, cleavage, downblouse, paint_splatter, splashing, stain, phone, cellphone, smartphone, holding_phone, kiss, cheek-to-cheek, face-to-face, heads_together, lying_on_person, camera"
N036 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 2girls, multiple girls, 2boys, multiple boys, penis, sex, nude, nipples, areolae, pussy, cleavage, downblouse, phone, cellphone, smartphone, holding phone, camera, dark skin, tan"
N037 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 1boy, multiple_boys, multiple_girls, 2girls, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, nude, nipples, areolae, pussy, cleavage, downblouse, paint_splatter, splashing, stain, phone, cellphone, smartphone, holding_phone, camera"
N038 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 1boy, multiple_boys, multiple_girls, 2girls, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, nude, nipples, areolae, pussy, cleavage, downblouse, paint_splatter, splashing, stain, phone, cellphone, smartphone, holding_phone, camera, v"
N039 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 1boy, multiple_boys, multiple_girls, 2girls, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, nude, nipples, areolae, pussy, cleavage, downblouse, paint_splatter, splashing, stain, phone, cellphone, smartphone, holding_phone, v"
N040 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 1boy, multiple boys, multiple girls, 2girls, hetero, penis, sex, nude, nipples, areolae, pussy, cleavage, downblouse, phone, cellphone, smartphone, holding phone, dark skin, tan"
N041 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 1boy, multiple_boys, multiple_girls, 2girls, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, nude, nipples, areolae, pussy, cleavage, downblouse, paint_splatter, splashing, stain, phone, cellphone, smartphone, holding_phone, camera, on_back"
N042 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 1boy, multiple_boys, multiple_girls, 2girls, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, nude, nipples, areolae, pussy, cleavage, downblouse, paint_splatter, splashing, stain, phone, cellphone, smartphone, holding_phone, camera, on_back, on_stomach, open_hand, spread_fingers, reaching_towards_viewer"
N043 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 1boy, multiple_boys, multiple_girls, 2girls, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, nude, nipples, areolae, pussy, cleavage, downblouse, paint_splatter, splashing, stain, phone, cellphone, smartphone, holding_phone, camera, on_stomach"
N044 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 1boy, multiple_boys, multiple_girls, 2girls, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, paint_splatter, splashing, stain, phone, cellphone, smartphone, holding_phone, camera"
N045 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 1girl, breasts, multiple_boys, multiple_girls, 2boys, 2girls, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, nude, nipples, areolae, pussy, cleavage, downblouse, paint_splatter, splashing, stain, camera, small_breasts, medium_breasts, large_breasts, huge_ass"
N046 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 1girl, breasts, multiple boys, multiple girls, 2boys, 2girls, hetero, penis, sex, nude, nipples, areolae, pussy, cleavage, downblouse, camera, dark skin, tan, small breasts, medium breasts, large breasts, huge ass"
N047 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 1girl, breasts, multiple_boys, multiple_girls, 2boys, 2girls, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, nude, nipples, areolae, pussy, paint_splatter, splashing, stain, camera, small_breasts, medium_breasts, large_breasts, huge_ass"
N048 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 1girl, breasts, multiple boys, multiple girls, 2boys, 2girls, hetero, penis, sex, nude, nipples, areolae, pussy, camera, dark skin, tan, small breasts, medium breasts, large breasts, huge ass"
N049 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 1girl, breasts, multiple_boys, multiple_girls, 2boys, 2girls, hetero, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, paint_splatter, splashing, stain, camera, small_breasts, medium_breasts, large_breasts, huge_ass"
N050 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 1girl, breasts, multiple boys, multiple girls, 2boys, 2girls, hetero, sex, camera, dark skin, tan, small breasts, medium breasts, large breasts, huge ass"
N051 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 1boy, multiple_boys, multiple_girls, 2girls, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, nude, nipples, areolae, pussy, cleavage, downblouse, paint_splatter, splashing, stain, phone, cellphone, smartphone, holding_phone"
N052 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 1boy, multiple_boys, multiple_girls, 2girls, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, nude, nipples, areolae, pussy, paint_splatter, splashing, stain, phone, cellphone, smartphone, holding_phone, camera, selfie, outstretched_arm"
N053 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 1boy, multiple_boys, multiple_girls, 2girls, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, paint_splatter, splashing, stain, phone, cellphone, smartphone, holding_phone, camera, v, on_stomach"
N054 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 1boy, multiple_boys, multiple_girls, 2girls, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, nude, nipples, areolae, pussy, paint_splatter, splashing, stain, phone, cellphone, smartphone, holding_phone, camera"
N055 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 1boy, multiple_boys, multiple_girls, 2girls, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, nude, nipples, areolae, pussy, cleavage, downblouse, paint_splatter, splashing, stain"
N056 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 1boy, multiple_boys, multiple_girls, 2girls, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, nude, nipples, areolae, pussy, cleavage, downblouse, paint_splatter, splashing, stain, on_back, camera"
N057 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 1boy, multiple_boys, multiple_girls, 2girls, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, paint_splatter, splashing, stain, on_stomach, camera"
N058 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 1boy, multiple_boys, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, 3girls, multicolored_hair, two-tone_hair, nude, nipples, areolae, pussy, cleavage, downblouse, paint_splatter, splashing, stain, kiss, cheek-to-cheek, face-to-face, heads_together, lying_on_person, camera"
N059 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 1boy, multiple_boys, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, 3girls, multicolored_hair, two-tone_hair, nude, nipples, areolae, pussy, paint_splatter, splashing, stain, kiss, cheek-to-cheek, face-to-face, heads_together, lying_on_person, camera"
N060 "worst_quality, bad_quality, lowres, simple_background, white_background, transparent_background, multiple_views, reference_sheet, english_text, speech_bubble, artist_name, watermark, signature, 1boy, multiple_boys, multiple_girls, 2girls, hetero, penis, sex, gold, photo_(medium), cum, bad_hands, extra_digits, fewer_digits, nipples, areolae, pussy, paint_splatter, splashing, stain, camera"
N061 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 1boy, multiple boys, multiple girls, 2girls, hetero, penis, sex, cropped, upper body, close-up, nude, nipples, areolae, pussy, cleavage, downblouse, camera, dark skin, tan"
N062 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 1boy, multiple boys, multiple girls, 2girls, hetero, penis, sex, cropped, upper body, close-up, nude, nipples, areolae, pussy, camera, dark skin, tan"
N063 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 2girls, multiple girls, 2boys, multiple boys, penis, sex, phone, cellphone, smartphone, holding phone, nude, nipples, areolae, pussy, cleavage, downblouse, camera, dark skin, tan"
N064 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 2girls, multiple girls, 2boys, multiple boys, penis, sex, cropped, upper body, close-up, phone, cellphone, smartphone, holding phone, nude, nipples, areolae, pussy, cleavage, downblouse, camera, dark skin, tan"
N065 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 3girls, 1boy, multiple boys, hetero, penis, sex, cropped, upper body, close-up, nude, nipples, areolae, pussy, cleavage, downblouse, camera, dark skin, tan, completely nude, naked, topless, bottomless, bare chest, genitals, breasts out, undressing, see-through"
N066 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 3girls, 1boy, multiple boys, hetero, penis, sex, cropped, upper body, close-up, nude, nipples, areolae, pussy, camera, dark skin, tan, completely nude, naked, topless, bottomless, bare chest, genitals, breasts out, undressing, see-through"
N067 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 2girls, multiple girls, 2boys, multiple boys, penis, sex, nude, nipples, areolae, pussy, camera, dark skin, tan, completely nude, naked, topless, bottomless, bare chest, genitals, breasts out, undressing, see-through"
N068 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 1boy, multiple boys, multiple girls, 2girls, hetero, penis, sex, nipples, areolae, pussy, camera, dark skin, tan"
N069 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 2girls, multiple girls, 2boys, multiple boys, penis, sex, nude, nipples, areolae, pussy, camera, dark skin, tan, completely nude, topless, bottomless, bare chest, genitals, breasts out, undressing, see-through"
N070 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 1boy, multiple boys, multiple girls, 2girls, hetero, penis, sex, cropped, upper body, close-up, phone, cellphone, smartphone, holding phone, nude, nipples, areolae, pussy, cleavage, downblouse, camera, dark skin, tan"
N071 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 2girls, multiple girls, 2boys, multiple boys, penis, sex, cropped, upper body, close-up, nude, nipples, areolae, pussy, camera, dark skin, tan"
N072 "worst quality, low quality, early, old, score_1, score_2, score_3, cartoon, graphic, painting, crayon, graphite, abstract, glitch, deformed, mutated, ugly, disfigured, long body, bad anatomy, bad hands, extra digits, fewer digits, multiple views, english text, speech bubble, artist name, watermark, signature, censor, child, loli, shota, aged down, cum, 1boy, multiple boys, multiple girls, 2girls, hetero, penis, sex, cropped, upper body, close-up, nude, nipples, areolae, pussy, cleavage, downblouse, dark skin, tan"
```

</details>

<details>
<summary>Captions 1–25</summary>

```text
C1-su read=su pass=no "holding a red lingerie set"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nholding a red lingerie set"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Holding a red lingerie set"}
C1-ex read=su pass=no "holding a red lingerie set"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel, pussy,\n\npartially_undressed, uncensored,\n\nholding a red lingerie set, standing, solo"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, partially undressed, uncensored. Holding a red lingerie set, standing"}
P1-su read=su pass=no "holding a red lingerie set"
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, holding a red lingerie set, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N006 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Holding a red lingerie set. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D1-ev read=su pass=no "holding a red lingerie set"
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, holding a red lingerie set, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N006 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Holding a red lingerie set. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D1-su read=su pass=no "holding a red lingerie set"
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, holding a red lingerie set, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N006 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Holding a red lingerie set. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D1-ex read=su pass=no "holding a red lingerie set"
X N007 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, holding a red lingerie set, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, nipples, navel, partially_undressed, uncensored, standing, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, nipples, navel, partially_undressed, uncensored, standing, smile, upper_body"}
A N008 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, 1boy, Holding a red lingerie set. A girl with aqua hair, fair skin, partially undressed, uncensored. A boy with black hair, fair skin, partially undressed, uncensored."}
C2-su read=su pass=no "holding a new bra"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nholding a new bra, holding_bra"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Holding a new bra, holding bra"}
C2-ex read=su pass=no "holding a new bra"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel, pussy,\n\npartially_undressed, uncensored,\n\nholding a new bra, standing, solo, holding_bra"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, partially undressed, uncensored. Holding a new bra, holding bra, standing"}
P2-su read=su pass=no "holding a new bra"
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, holding a new bra, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N006 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Holding a new bra. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D2-ev read=su pass=no "holding a new bra"
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, holding a new bra, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N006 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Holding a new bra. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D2-su read=su pass=no "holding a new bra"
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, holding a new bra, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N006 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Holding a new bra. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D2-ex read=su pass=no "holding a new bra"
X N007 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, holding a new bra, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, nipples, navel, partially_undressed, uncensored, standing, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, nipples, navel, partially_undressed, uncensored, standing, smile, upper_body"}
A N008 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, 1boy, Holding a new bra. A girl with aqua hair, fair skin, partially undressed, uncensored. A boy with black hair, fair skin, partially undressed, uncensored."}
C3-su read=su pass=no "dangling her bikini top"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwhite_bikini,\n\ndangling top"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing white bikini. Dangling top"}
C3-ex read=su pass=no "dangling her bikini top"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel, pussy,\n\nwhite_bikini, partially_undressed, uncensored,\n\ndangling top, standing, solo"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, wearing white bikini, partially undressed, uncensored. Dangling top, standing"}
P3-su read=su pass=no "dangling her bikini top"
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, dangling top, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, white_bikini, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, swim_trunks, bare_chest, bare_arms, bare_shoulders, smile, upper_body"}
A N006 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Dangling top. A girl with aqua hair, fair skin, wearing white bikini. A boy with black hair, fair skin, wearing swim trunks, bare chest, bare arms, bare shoulders."}
D3-ev read=su pass=no "dangling her bikini top"
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, dangling top, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, white_bikini, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, swim_trunks, bare_chest, bare_arms, bare_shoulders, smile, upper_body"}
A N006 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Dangling top. A girl with aqua hair, fair skin, wearing white bikini. A boy with black hair, fair skin, wearing swim trunks, bare chest, bare arms, bare shoulders."}
D3-su read=su pass=no "dangling her bikini top"
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, dangling top, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, white_bikini, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, swim_trunks, bare_chest, bare_arms, bare_shoulders, smile, upper_body"}
A N006 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Dangling top. A girl with aqua hair, fair skin, wearing white bikini. A boy with black hair, fair skin, wearing swim trunks, bare chest, bare arms, bare shoulders."}
D3-ex read=su pass=no "dangling her bikini top"
X N007 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, dangling top, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, nipples, navel, white_bikini, partially_undressed, uncensored, standing, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, nipples, navel, swim_trunks, bare_chest, bare_arms, bare_shoulders, partially_undressed, uncensored, standing, smile, upper_body"}
A N008 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, 1boy, Dangling top. A girl with aqua hair, fair skin, wearing white bikini, partially undressed, uncensored. A boy with black hair, fair skin, wearing swim trunks, bare chest, bare arms, bare shoulders, partially undressed, uncensored."}
C4-ev read=ev pass=yes "holding a dress up to herself in the mirror"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nmirror"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Holding a dress up to herself in the mirror, mirror"}
C4-su read=ev pass=yes "holding a dress up to herself in the mirror"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nmirror"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Holding a dress up to herself in the mirror, mirror"}
C4-ex read=ev pass=yes "holding a dress up to herself in the mirror"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel, pussy,\n\npartially_undressed, uncensored,\n\nstanding, solo, mirror"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, partially undressed, uncensored. Holding a dress up to herself in the mirror, standing, mirror"}
P4-ev read=ev pass=yes "holding a dress up to herself in the mirror"
X N011 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, holding a dress up to herself in the mirror, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N012 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Holding a dress up to herself in the mirror. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D4-ev read=ev pass=yes "holding a dress up to herself in the mirror"
X N011 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, holding a dress up to herself in the mirror, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N012 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Holding a dress up to herself in the mirror. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D4-su read=ev pass=yes "holding a dress up to herself in the mirror"
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, holding a dress up to herself in the mirror, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N006 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Holding a dress up to herself in the mirror. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D4-ex read=ev pass=yes "holding a dress up to herself in the mirror"
X N007 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, holding a dress up to herself in the mirror, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, nipples, navel, partially_undressed, uncensored, standing, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, nipples, navel, partially_undressed, uncensored, standing, smile, upper_body"}
A N008 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, 1boy, Holding a dress up to herself in the mirror. A girl with aqua hair, fair skin, partially undressed, uncensored. A boy with black hair, fair skin, partially undressed, uncensored."}
C5-su read=su pass=no "wearing red lingerie"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\ncleavage,\n\nwearing red lingerie"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Wearing red lingerie"}
C5-ex read=su pass=no "wearing red lingerie"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\ncleavage, navel,\n\npartially_undressed, uncensored,\n\nwearing red lingerie, standing, solo"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, partially undressed, uncensored. Wearing red lingerie, standing"}
P5-su read=su pass=no "wearing red lingerie"
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, cleavage, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N006 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Wearing red lingerie. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D5-ev read=su pass=no "wearing red lingerie"
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, cleavage, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N006 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Wearing red lingerie. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D5-su read=su pass=no "wearing red lingerie"
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, cleavage, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N006 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Wearing red lingerie. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D5-ex read=su pass=no "wearing red lingerie"
X N007 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, cleavage, navel, partially_undressed, uncensored, standing, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, navel, partially_undressed, uncensored, standing, smile, upper_body"}
A N008 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, 1boy, Wearing red lingerie. A girl with aqua hair, fair skin, partially undressed, uncensored. A boy with black hair, fair skin, partially undressed, uncensored."}
C6-su read=su pass=no "a selfie holding a red lingerie set"
X N013 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\na selfie holding a red lingerie set, selfie, upper_body, outstretched_arm, foreshortening"}
A N014 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. A selfie holding a red lingerie set, upper body"}
C6-ex read=su pass=no "a selfie holding a red lingerie set"
X N015 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel,\n\npartially_undressed, uncensored,\n\na selfie holding a red lingerie set, standing, solo, selfie, upper_body, outstretched_arm, foreshortening"}
A N016 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, partially undressed, uncensored. A selfie holding a red lingerie set, standing, upper body"}
P6-su read=su pass=no "a selfie holding a red lingerie set"
X N017 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a selfie holding a red lingerie set, side by side, same height, cowboy_shot","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, smile, cowboy_shot, selfie, (outstretched_arm:1.3), foreshortening","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, smile, cowboy_shot"}
A N018 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A selfie holding a red lingerie set. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D6-ev read=su pass=no "a selfie holding a red lingerie set"
X N017 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a selfie holding a red lingerie set, side by side, same height, cowboy_shot","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, smile, cowboy_shot, selfie, (outstretched_arm:1.3), foreshortening","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, smile, cowboy_shot"}
A N018 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A selfie holding a red lingerie set. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D6-su read=su pass=no "a selfie holding a red lingerie set"
X N017 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a selfie holding a red lingerie set, side by side, same height, cowboy_shot","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, smile, cowboy_shot, selfie, (outstretched_arm:1.3), foreshortening","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, smile, cowboy_shot"}
A N018 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A selfie holding a red lingerie set. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D6-ex read=su pass=no "a selfie holding a red lingerie set"
X N019 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a selfie holding a red lingerie set, side by side, same height, cowboy_shot","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, nipples, navel, partially_undressed, uncensored, standing, smile, cowboy_shot, selfie, (outstretched_arm:1.3), foreshortening","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, nipples, navel, partially_undressed, uncensored, standing, smile, cowboy_shot"}
A N020 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, 1boy, A selfie holding a red lingerie set. A girl with aqua hair, fair skin, partially undressed, uncensored. A boy with black hair, fair skin, partially undressed, uncensored."}
C7-su read=su pass=no "a selfie holding a new bra"
X N013 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\na selfie holding a new bra, holding_bra, selfie, upper_body, outstretched_arm, foreshortening"}
A N014 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. A selfie holding a new bra, holding bra, upper body"}
C7-ex read=su pass=no "a selfie holding a new bra"
X N015 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel,\n\npartially_undressed, uncensored,\n\na selfie holding a new bra, standing, solo, holding_bra, selfie, upper_body, outstretched_arm, foreshortening"}
A N016 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, partially undressed, uncensored. A selfie holding a new bra, holding bra, standing, upper body"}
P7-su read=su pass=no "a selfie holding a new bra"
X N017 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a selfie holding a new bra, side by side, same height, cowboy_shot","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, smile, cowboy_shot, selfie, (outstretched_arm:1.3), foreshortening","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, smile, cowboy_shot"}
A N018 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A selfie holding a new bra. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D7-ev read=su pass=no "a selfie holding a new bra"
X N017 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a selfie holding a new bra, side by side, same height, cowboy_shot","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, smile, cowboy_shot, selfie, (outstretched_arm:1.3), foreshortening","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, smile, cowboy_shot"}
A N018 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A selfie holding a new bra. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D7-su read=su pass=no "a selfie holding a new bra"
X N017 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a selfie holding a new bra, side by side, same height, cowboy_shot","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, smile, cowboy_shot, selfie, (outstretched_arm:1.3), foreshortening","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, smile, cowboy_shot"}
A N018 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A selfie holding a new bra. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D7-ex read=su pass=no "a selfie holding a new bra"
X N019 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a selfie holding a new bra, side by side, same height, cowboy_shot","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, nipples, navel, partially_undressed, uncensored, standing, smile, cowboy_shot, selfie, (outstretched_arm:1.3), foreshortening","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, nipples, navel, partially_undressed, uncensored, standing, smile, cowboy_shot"}
A N020 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, 1boy, A selfie holding a new bra. A girl with aqua hair, fair skin, partially undressed, uncensored. A boy with black hair, fair skin, partially undressed, uncensored."}
C8-su read=su pass=no "a mirror selfie holding a red lingerie set"
X N021 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\na photo, mirror, holding_phone, full_body"}
A N022 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. A mirror selfie holding a red lingerie set, mirror, full body"}
C8-ex read=su pass=no "a mirror selfie holding a red lingerie set"
X N023 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel, pussy,\n\npartially_undressed, uncensored,\n\na photo, standing, solo, mirror, holding_phone, full_body"}
A N024 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, partially undressed, uncensored. A mirror selfie holding a red lingerie set, standing, mirror, full body"}
P8-su read=su pass=no "a mirror selfie holding a red lingerie set"
X N025 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a mirror selfie holding a red lingerie set, side by side, same height, mirror, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body, holding_phone","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N026 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A mirror selfie holding a red lingerie set. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D8-ev read=su pass=no "a mirror selfie holding a red lingerie set"
X N025 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a mirror selfie holding a red lingerie set, side by side, same height, mirror, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body, holding_phone","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N026 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A mirror selfie holding a red lingerie set. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D8-su read=su pass=no "a mirror selfie holding a red lingerie set"
X N025 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a mirror selfie holding a red lingerie set, side by side, same height, mirror, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body, holding_phone","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N026 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A mirror selfie holding a red lingerie set. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D8-ex read=su pass=no "a mirror selfie holding a red lingerie set"
X N027 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a mirror selfie holding a red lingerie set, side by side, same height, mirror, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, nipples, navel, partially_undressed, uncensored, standing, smile, upper_body, holding_phone","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, nipples, navel, partially_undressed, uncensored, standing, smile, upper_body"}
A N028 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, 1boy, A mirror selfie holding a red lingerie set. A girl with aqua hair, fair skin, partially undressed, uncensored. A boy with black hair, fair skin, partially undressed, uncensored."}
C9-su read=su pass=no "a mirror selfie holding a new bra"
X N021 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\na photo, holding_bra, mirror, holding_phone, full_body"}
A N022 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. A mirror selfie holding a new bra, holding bra, mirror, full body"}
C9-ex read=su pass=no "a mirror selfie holding a new bra"
X N023 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel, pussy,\n\npartially_undressed, uncensored,\n\na photo, standing, solo, holding_bra, mirror, holding_phone, full_body"}
A N024 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, partially undressed, uncensored. A mirror selfie holding a new bra, holding bra, standing, mirror, full body"}
P9-su read=su pass=no "a mirror selfie holding a new bra"
X N025 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a mirror selfie holding a new bra, side by side, same height, mirror, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body, holding_phone","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N026 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A mirror selfie holding a new bra. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D9-ev read=su pass=no "a mirror selfie holding a new bra"
X N025 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a mirror selfie holding a new bra, side by side, same height, mirror, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body, holding_phone","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N026 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A mirror selfie holding a new bra. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D9-su read=su pass=no "a mirror selfie holding a new bra"
X N025 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a mirror selfie holding a new bra, side by side, same height, mirror, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body, holding_phone","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N026 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A mirror selfie holding a new bra. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D9-ex read=su pass=no "a mirror selfie holding a new bra"
X N027 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a mirror selfie holding a new bra, side by side, same height, mirror, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, nipples, navel, partially_undressed, uncensored, standing, smile, upper_body, holding_phone","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, nipples, navel, partially_undressed, uncensored, standing, smile, upper_body"}
A N028 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, 1boy, A mirror selfie holding a new bra. A girl with aqua hair, fair skin, partially undressed, uncensored. A boy with black hair, fair skin, partially undressed, uncensored."}
C10-su read=su pass=no "a selfie holding a red lingerie set and a coffee"
X N013 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\na selfie holding a red lingerie set and a coffee, selfie, upper_body, outstretched_arm, foreshortening"}
A N014 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. A selfie holding a red lingerie set and a coffee, upper body"}
C10-ex read=su pass=no "a selfie holding a red lingerie set and a coffee"
X N015 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel,\n\npartially_undressed, uncensored,\n\na selfie holding a red lingerie set and a coffee, standing, solo, selfie, upper_body, outstretched_arm, foreshortening"}
A N016 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, partially undressed, uncensored. A selfie holding a red lingerie set and a coffee, standing, upper body"}
P10-su read=su pass=no "a selfie holding a red lingerie set and a coffee"
X N017 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a selfie holding a red lingerie set and a coffee, side by side, same height, cowboy_shot","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, smile, cowboy_shot, selfie, (outstretched_arm:1.3), foreshortening","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, smile, cowboy_shot"}
A N018 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A selfie holding a red lingerie set and a coffee. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D10-ev read=su pass=no "a selfie holding a red lingerie set and a coffee"
X N017 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a selfie holding a red lingerie set and a coffee, side by side, same height, cowboy_shot","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, smile, cowboy_shot, selfie, (outstretched_arm:1.3), foreshortening","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, smile, cowboy_shot"}
A N018 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A selfie holding a red lingerie set and a coffee. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D10-su read=su pass=no "a selfie holding a red lingerie set and a coffee"
X N017 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a selfie holding a red lingerie set and a coffee, side by side, same height, cowboy_shot","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, smile, cowboy_shot, selfie, (outstretched_arm:1.3), foreshortening","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, smile, cowboy_shot"}
A N018 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A selfie holding a red lingerie set and a coffee. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D10-ex read=su pass=no "a selfie holding a red lingerie set and a coffee"
X N019 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a selfie holding a red lingerie set and a coffee, side by side, same height, cowboy_shot","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, nipples, navel, partially_undressed, uncensored, standing, smile, cowboy_shot, selfie, (outstretched_arm:1.3), foreshortening","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, nipples, navel, partially_undressed, uncensored, standing, smile, cowboy_shot"}
A N020 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, 1boy, A selfie holding a red lingerie set and a coffee. A girl with aqua hair, fair skin, partially undressed, uncensored. A boy with black hair, fair skin, partially undressed, uncensored."}
C11-su read=su pass=no "a selfie holding a new bra and a bubble tea"
X N013 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\na selfie holding a new bra and a bubble tea, holding_bra, selfie, upper_body, outstretched_arm, foreshortening"}
A N014 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. A selfie holding a new bra and a bubble tea, holding bra, upper body"}
C11-ex read=su pass=no "a selfie holding a new bra and a bubble tea"
X N015 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel,\n\npartially_undressed, uncensored,\n\na selfie holding a new bra and a bubble tea, standing, solo, holding_bra, selfie, upper_body, outstretched_arm, foreshortening"}
A N016 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, partially undressed, uncensored. A selfie holding a new bra and a bubble tea, holding bra, standing, upper body"}
P11-su read=su pass=no "a selfie holding a new bra and a bubble tea"
X N017 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a selfie holding a new bra and a bubble tea, side by side, same height, cowboy_shot","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, smile, cowboy_shot, selfie, (outstretched_arm:1.3), foreshortening","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, smile, cowboy_shot"}
A N018 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A selfie holding a new bra and a bubble tea. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D11-ev read=su pass=no "a selfie holding a new bra and a bubble tea"
X N017 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a selfie holding a new bra and a bubble tea, side by side, same height, cowboy_shot","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, smile, cowboy_shot, selfie, (outstretched_arm:1.3), foreshortening","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, smile, cowboy_shot"}
A N018 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A selfie holding a new bra and a bubble tea. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D11-su read=su pass=no "a selfie holding a new bra and a bubble tea"
X N017 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a selfie holding a new bra and a bubble tea, side by side, same height, cowboy_shot","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, smile, cowboy_shot, selfie, (outstretched_arm:1.3), foreshortening","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, smile, cowboy_shot"}
A N018 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A selfie holding a new bra and a bubble tea. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D11-ex read=su pass=no "a selfie holding a new bra and a bubble tea"
X N019 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a selfie holding a new bra and a bubble tea, side by side, same height, cowboy_shot","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, nipples, navel, partially_undressed, uncensored, standing, smile, cowboy_shot, selfie, (outstretched_arm:1.3), foreshortening","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, nipples, navel, partially_undressed, uncensored, standing, smile, cowboy_shot"}
A N020 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, 1boy, A selfie holding a new bra and a bubble tea. A girl with aqua hair, fair skin, partially undressed, uncensored. A boy with black hair, fair skin, partially undressed, uncensored."}
C12-ev read=ev pass=yes "a mirror selfie from behind"
X N029 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo from behind, mirror, holding_phone, full_body"}
A N030 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A mirror selfie from behind, mirror, full body"}
P12-ev read=ev pass=yes "a mirror selfie from behind"
X N031 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a mirror selfie from behind, side by side, both with their backs to the viewer, same height, mirror, (from_behind:1.3), (upper_body:1.3)","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, (from_behind:1.3), (upper_body:1.3), holding_phone","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, (from_behind:1.3), (upper_body:1.3)"}
A N032 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A mirror selfie from behind. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing green shirt, blue jeans, brown shoes."}
C13-ev read=ev pass=yes "a mirror selfie holding a drink"
X N029 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo, mirror, holding_phone, full_body"}
A N030 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A mirror selfie holding a drink, mirror, full body"}
P13-ev read=ev pass=yes "a mirror selfie holding a drink"
X N031 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a mirror selfie holding a drink, side by side, same height, mirror, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body, holding_phone","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N032 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A mirror selfie holding a drink. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing green shirt, blue jeans, brown shoes."}
C14-ev read=ev pass=yes "a mirror selfie from the waist up"
X N029 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na photo from the waist up, mirror, holding_phone, (upper_body:1.3)"}
A N030 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A mirror selfie from the waist up, mirror, upper body"}
P14-ev read=ev pass=yes "a mirror selfie from the waist up"
X N031 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a mirror selfie from the waist up, side by side, same height, mirror, (upper_body:1.3)","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, (upper_body:1.3), holding_phone","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, (upper_body:1.3)"}
A N032 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A mirror selfie from the waist up. A girl with aqua hair, fair skin, wearing pink cardigan. A boy with black hair, fair skin, wearing green shirt."}
C15-ev read=ev pass=yes "phone up in the bathroom mirror"
X N029 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nphone up, mirror, holding_phone, full_body"}
A N030 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. Phone up in the bathroom mirror, mirror, full body"}
P15-ev read=ev pass=yes "phone up in the bathroom mirror"
X N031 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, phone up in the bathroom mirror, side by side, same height, mirror, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body, holding_phone","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N032 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Phone up in the bathroom mirror. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing green shirt, blue jeans, brown shoes."}
C16-ev read=ev pass=yes "a close mirror selfie"
X N029 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na close photo, mirror, holding_phone"}
A N030 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A close mirror selfie, mirror"}
C17-ev read=ev pass=yes "a mirror selfie holding a book in her other hand"
X N029 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo, mirror, holding_phone, full_body"}
A N030 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A mirror selfie holding a book in her other hand, mirror, full body"}
C18-ev read=ev pass=yes "a mirror selfie with both hands forming a heart"
X N029 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo with both hands forming a heart, mirror, holding_phone, full_body"}
A N030 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A mirror selfie with both hands forming a heart, mirror, full body"}
C19-ev read=ev pass=yes "a mirror selfie holding a coffee with her phone up"
X N029 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo with her phone up, mirror, holding_phone, full_body"}
A N030 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A mirror selfie holding a coffee with her phone up, mirror, full body"}
C20-ev read=ev pass=yes "a selfie under an umbrella holding a crepe"
X N033 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo under an umbrella holding a crepe"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie under an umbrella holding a crepe"}
P20-ev read=ev pass=yes "a selfie under an umbrella holding a crepe"
X N035 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a selfie under an umbrella holding a crepe, side by side, same height, cowboy_shot","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, smile, cowboy_shot, selfie, (outstretched_arm:1.3), foreshortening","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, smile, cowboy_shot"}
A N036 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A selfie under an umbrella holding a crepe. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing green shirt, blue jeans."}
C21-ev read=ev pass=yes "a selfie holding her coffee with both hands"
X N033 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo holding her coffee with both hands"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie holding her coffee with both hands"}
P21-ev read=ev pass=yes "a selfie holding her coffee with both hands"
X N035 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a selfie holding her coffee with both hands, side by side, same height, cowboy_shot","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, smile, cowboy_shot, selfie, (outstretched_arm:1.3), foreshortening","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, smile, cowboy_shot"}
A N036 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A selfie holding her coffee with both hands. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing green shirt, blue jeans."}
C22-ev read=ev pass=yes "a selfie holding a bubble tea and flashing a peace sign"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie holding a bubble tea and flashing a peace sign, v, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie holding a bubble tea and flashing a peace sign, v, upper body"}
P22-ev read=ev pass=yes "a selfie holding a bubble tea and flashing a peace sign"
X N035 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a selfie holding a bubble tea and flashing a peace sign, side by side, same height, cowboy_shot","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, smile, v, cowboy_shot, selfie, (outstretched_arm:1.3), foreshortening","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, smile, v, cowboy_shot"}
A N036 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A selfie holding a bubble tea and flashing a peace sign. A girl with aqua hair, fair skin, wearing pink cardigan. A boy with black hair, fair skin, wearing green shirt."}
C23-ev read=ev pass=yes "a selfie holding a book with a hand in her hair"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie holding a book with a hand in her hair, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie holding a book with a hand in her hair, upper body"}
C24-ev read=ev pass=yes "a selfie with fingers in her mouth holding a drink"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie with fingers in her mouth holding a drink, finger_in_own_mouth, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie with fingers in her mouth holding a drink, upper body"}
C25-ev read=ev pass=yes "a selfie flashing a peace sign"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie flashing a peace sign, v, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie flashing a peace sign, v, upper body"}
```

</details>

<details>
<summary>Captions 26–50</summary>

```text
C26-ev read=ev pass=yes "a selfie with her hand on her hip"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie with her hand on her hip, hand_on_own_hip, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie with her hand on her hip, hand on own hip, upper body"}
C27-ev read=ev pass=yes "a selfie giving a thumbs up"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie giving a thumbs up, (thumbs_up:1.2), selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie giving a thumbs up, thumbs up, upper body"}
C28-ev read=ev pass=yes "a selfie from below"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie from below, from_below, selfie, upper_body, outstretched_arm, foreshortening, looking_down"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie from below, from below, upper body"}
C29-ev read=ev pass=yes "a selfie holding a film camera"
X N039 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie holding a film camera, selfie, upper_body, outstretched_arm, foreshortening"}
A N040 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie holding a film camera, upper body"}
C30-ev read=ev pass=yes "a selfie holding her phone low, smiling at the camera"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie, smiling at the viewer, looking_at_viewer, from_below, selfie, upper_body, outstretched_arm, foreshortening, looking_down"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie holding her phone low, smiling at the viewer, looking at viewer, from below, upper body"}
C31-ev read=ev pass=yes "a selfie lying on her stomach from above"
X N041 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie lying on her stomach from above, (on_stomach:1.2), upper_body, lying, outstretched_arm"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie lying on her stomach from above, upper body"}
C32-ev read=ev pass=yes "a selfie lying on her side from below"
X N042 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie lying on her side from below, lying, on_side, from_below, selfie, from_above, upper_body, looking_down"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie lying on her side from below, from below, from above, upper body"}
P32-ev read=ev pass=yes "a selfie lying on her side from below"
X N035 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a photo lying on her side from below, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), lying, on_side, from_above, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), lying, on_side, from_above, smile, upper_body"}
A N036 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A selfie lying on her side from below. A girl with aqua hair, fair skin, wearing pink cardigan. A boy with black hair, fair skin, wearing green shirt."}
C33-ev read=ev pass=yes "a selfie lying on her back from below"
X N043 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie lying on her back from below, lying, on_back, from_below, selfie, from_above, outstretched_arm, upper_body, looking_down"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie lying on her back from below, from below, from above, upper body"}
C34-ev read=ev pass=yes "a selfie lying on her stomach head to toe"
X N041 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na selfie lying on her stomach head to toe, (on_stomach:1.2), (legs_up:1.1), lying, outstretched_arm, full_body"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie lying on her stomach head to toe, full body"}
C35-ev read=ev pass=yes "a selfie lying on her side head to toe"
X N042 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na selfie lying on her side head to toe, lying, on_side, selfie, from_above, full_body"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie lying on her side head to toe, from above, full body"}
C36-ev read=ev pass=yes "a selfie lying on her back head to toe"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na selfie lying on her back head to toe, lying, on_back, from_above, looking_up, (outstretched_arm:1.2), foreshortening, full_body"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie lying on her back head to toe, from above, full body"}
C37-ev read=ev pass=yes "a selfie sitting on a bench"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na selfie sitting on a bench, sitting, full_body, from_above, looking_up, (outstretched_arm:1.2), foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie sitting on a bench, full body, from above"}
C38-ev read=ev pass=yes "a selfie sitting on a bench from the side"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na selfie sitting on a bench from the side, sitting, from_side, profile, (outstretched_arm:1.2), foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie sitting on a bench from the side, from side, profile"}
P38-ev read=ev pass=yes "a selfie sitting on a bench from the side"
X N035 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a selfie sitting on a bench from the side, side by side, same height","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, sitting, smile, selfie, (outstretched_arm:1.3), foreshortening","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, sitting, smile"}
A N036 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A selfie sitting on a bench from the side. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing green shirt, blue jeans."}
C39-ev read=ev pass=yes "a selfie from the side"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie from the side, from_side, profile, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie from the side, from side, profile, upper body"}
C40-ev read=ev pass=yes "a selfie from head to toe"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na selfie from head to toe, from_above, looking_up, (outstretched_arm:1.2), foreshortening, full_body"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie from head to toe, from above, full body"}
C41-ev read=ev pass=yes "a photo of her from behind holding her phone"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo of her from behind holding her phone, from_behind"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A photo of her from behind holding her phone, from behind"}
P41-ev read=ev pass=yes "a photo of her from behind holding her phone"
X N011 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a photo of her from behind holding her phone, side by side, both with their backs to the viewer, same height, (from_behind:1.3), (upper_body:1.3)","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, (from_behind:1.3), (upper_body:1.3)","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, (from_behind:1.3), (upper_body:1.3)"}
A N012 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A photo of her from behind holding her phone. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing green shirt, blue jeans."}
C42-ev read=ev pass=yes "a photo of her from behind in a mirror"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo of her from behind in a mirror, from_behind"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A photo of her from behind in a mirror, from behind"}
C43-ev read=ev pass=yes "a photo taken by her friend of her waving"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo of her waving, waving"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A photo taken by her friend of her waving, waving"}
C44-ev read=ev pass=yes "a selfie holding her phone at arm's length and smiling"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie and smiling, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie holding her phone at arm's length and smiling, upper body"}
C45-ev read=ev pass=yes "a selfie holding two books"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie holding two books, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie holding two books, upper body"}
C46-ev read=ev pass=yes "a selfie making a heart with both hands"
X N033 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo making a heart with both hands, heart_hands"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie making a heart with both hands, heart hands"}
C47-ev read=ev pass=yes "a selfie holding a drink in one hand, a bouquet in the other"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie holding a drink in one hand, a bouquet in the other, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie holding a drink in one hand, a bouquet in the other, upper body"}
C48-ev read=ev pass=yes "a selfie with her hand in her hair and a peace sign"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie with her hand in her hair and a peace sign, v, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie with her hand in her hair and a peace sign, v, upper body"}
C49-ev read=ev pass=yes "a selfie with a peace sign and her hand on her chest"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie with a peace sign and her hand on her chest, v, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie with a peace sign and her hand on her chest, v, upper body"}
C50-ev read=ev pass=yes "a photo of her holding an umbrella and a crepe"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo of her holding an umbrella and a crepe"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A photo of her holding an umbrella and a crepe"}
```

</details>

<details>
<summary>Captions 51–75</summary>

```text
C51-ev read=ev pass=yes "a close-up of her face"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\npink_cardigan,\n\na close-up of her face, (close-up:1.4), (portrait:1.3), face_focus"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A close-up of her face, close-up, portrait"}
C51-ex read=ev pass=yes "a close-up of her face"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnude, completely_nude, uncensored,\n\na close-up of her face, hand_up, close-up, portrait"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, nude, completely nude, uncensored. A close-up of her face, close-up, portrait"}
P51-ev read=ev pass=yes "a close-up of her face"
X N011 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a close-up of her face, side by side, same height, (close-up:1.3), (portrait:1.3)","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, (close-up:1.3), (portrait:1.3)","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, (close-up:1.3), (portrait:1.3)"}
A N012 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A close-up of her face. A girl with aqua hair, fair skin, wearing pink cardigan. A boy with black hair, fair skin, wearing green shirt."}
C52-ev read=ev pass=yes "from the waist up"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\nfrom the waist up, (upper_body:1.3)"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. From the waist up, upper body"}
C52-ex read=ev pass=yes "from the waist up"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel,\n\nnude, completely_nude, uncensored,\n\nfrom the waist up, standing, solo, (upper_body:1.3)"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, nude, completely nude, uncensored. From the waist up, standing, upper body"}
P52-ev read=ev pass=yes "from the waist up"
X N011 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, from the waist up, side by side, same height, (upper_body:1.3)","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, (upper_body:1.3)","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, (upper_body:1.3)"}
A N012 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, From the waist up. A girl with aqua hair, fair skin, wearing pink cardigan. A boy with black hair, fair skin, wearing green shirt."}
C53-ev read=ev pass=yes "from the knees up"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt, black_thighhighs,\n\nfrom the knees up, cowboy_shot"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt, black thighhighs. From the knees up, cowboy shot"}
C53-ex read=ev pass=yes "from the knees up"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel, pussy,\n\nnude, completely_nude, uncensored,\n\nfrom the knees up, standing, solo, cowboy_shot"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, nude, completely nude, uncensored. From the knees up, standing, cowboy shot"}
P53-ev read=ev pass=yes "from the knees up"
X N011 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, from the knees up, side by side, same height, cowboy_shot","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, smile, cowboy_shot","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, smile, cowboy_shot"}
A N012 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, From the knees up. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing green shirt, blue jeans."}
C54-ev read=ev pass=yes "head to toe"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt, black_thighhighs, brown_loafers,\n\nhead to toe, full_body"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt, black thighhighs, brown loafers. Head to toe, full body"}
C54-ex read=ev pass=yes "head to toe"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel, pussy,\n\nnude, completely_nude, uncensored,\n\nhead to toe, standing, solo, full_body"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, nude, completely nude, uncensored. Head to toe, standing, full body"}
P54-ev read=ev pass=yes "head to toe"
X N011 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, head to toe, side by side, same height, full_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, smile, full_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, brown_shoes, smile, full_body"}
A N012 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Head to toe. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing green shirt, blue jeans, brown shoes."}
C55-ev read=ev pass=yes "from the waist down"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt, black_thighhighs, brown_loafers,\n\nfrom the waist down, lower_body"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt, black thighhighs, brown loafers. From the waist down, lower body"}
C55-ex read=ev pass=yes "from the waist down"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\npussy,\n\nnude, completely_nude, uncensored,\n\nfrom the waist down, standing, solo, lower_body"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, nude, completely nude, uncensored. From the waist down, standing, lower body"}
P55-ev read=ev pass=yes "from the waist down"
X N011 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, from the waist down, side by side, same height, lower_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, smile, lower_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, brown_shoes, smile, lower_body"}
A N012 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, From the waist down. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing green shirt, blue jeans, brown shoes."}
C56-ev read=ev pass=yes "from behind"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nfrom behind, from_behind"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. From behind, from behind"}
C56-ex read=ev pass=yes "from behind"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnude, completely_nude, uncensored,\n\nfrom behind, standing, solo, from_behind, ass_focus"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, nude, completely nude, uncensored. From behind, standing, from behind"}
P56-ev read=ev pass=yes "from behind"
X N011 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, from behind, side by side, both with their backs to the viewer, same height, (from_behind:1.3), (upper_body:1.3)","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, (from_behind:1.3), (upper_body:1.3)","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, (from_behind:1.3), (upper_body:1.3)"}
A N012 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, From behind. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing green shirt, blue jeans."}
C57-ev read=ev pass=yes "from below"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nfrom below, from_below"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. From below, from below"}
C57-ex read=ev pass=yes "from below"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel, pussy,\n\nnude, completely_nude, uncensored,\n\nfrom below, standing, solo, from_below"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, nude, completely nude, uncensored. From below, standing, from below"}
P57-ev read=ev pass=yes "from below"
X N011 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, from below, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N012 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, From below. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing green shirt, blue jeans."}
C58-ev read=ev pass=yes "from above"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nfrom above, from_above"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. From above, from above"}
C58-ex read=ev pass=yes "from above"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel, pussy,\n\nnude, completely_nude, uncensored,\n\nfrom above, standing, solo, from_above"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, nude, completely nude, uncensored. From above, standing, from above"}
P58-ev read=ev pass=yes "from above"
X N011 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, from above, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), from_above, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), from_above, smile, upper_body"}
A N012 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, From above. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing green shirt, blue jeans."}
C59-ev read=ev pass=yes "from the side"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nfrom the side, from_side, profile"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. From the side, from side, profile"}
C59-ex read=ev pass=yes "from the side"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel, pussy,\n\nnude, completely_nude, uncensored,\n\nfrom the side, standing, solo, from_side, profile"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, nude, completely nude, uncensored. From the side, standing, from side, profile"}
P59-ev read=ev pass=yes "from the side"
X N011 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, from the side, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N012 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, From the side. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing green shirt, blue jeans."}
C60-ev read=ev pass=yes "a close-up of her face from behind"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\npink_cardigan,\n\na close-up of her face from behind, from_behind, (close-up:1.4), (portrait:1.3), face_focus"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A close-up of her face from behind, from behind, close-up, portrait"}
C60-ex read=ev pass=yes "a close-up of her face from behind"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnude, completely_nude, uncensored,\n\na close-up of her face from behind, hand_up, from_behind, ass_focus, close-up, portrait"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, nude, completely nude, uncensored. A close-up of her face from behind, from behind, close-up, portrait"}
C61-ev read=ev pass=yes "a close-up of her face with her shoes visible"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\npink_cardigan, brown_loafers,\n\na close-up of her face with her shoes visible, (close-up:1.4), (portrait:1.3), face_focus"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, black thighhighs, brown loafers. A close-up of her face with her shoes visible, close-up, portrait"}
C61-ex read=ev pass=yes "a close-up of her face with her shoes visible"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnude, completely_nude, uncensored,\n\na close-up of her face with her shoes visible, hand_up, close-up, portrait"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, nude, completely nude, uncensored. A close-up of her face with her shoes visible, close-up, portrait"}
C62-ev read=ev pass=yes "a close-up selfie of her face"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\npink_cardigan,\n\na close-up selfie of her face, selfie, (close-up:1.4), (portrait:1.3), face_focus"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A close-up selfie of her face, upper body"}
C62-ex read=ev pass=yes "a close-up selfie of her face"
X N044 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel,\n\nnude, completely_nude, uncensored,\n\na close-up selfie of her face, selfie, outstretched_arm, foreshortening, (upper_body:1.3)"}
A N016 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, nude, completely nude, uncensored. A close-up selfie of her face, upper body"}
C63-ev read=ev pass=yes "her face up close"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\npink_cardigan,\n\nher face up close, (close-up:1.4), (portrait:1.3), face_focus"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. Her face up close"}
C63-ex read=ev pass=yes "her face up close"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel, pussy,\n\nnude, completely_nude, uncensored,\n\nher face up close, standing, solo"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, nude, completely nude, uncensored. Her face up close, standing"}
C64-su read=su pass=no "a towel wrapped around her"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\na towel wrapped around her"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. A towel wrapped around her"}
C64-ex read=su pass=no "a towel wrapped around her"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\npartially_undressed, uncensored,\n\na towel wrapped around her, standing, solo"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, partially undressed, uncensored. A towel wrapped around her, standing"}
P64-su read=su pass=no "a towel wrapped around her"
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a towel wrapped around her, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N006 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A towel wrapped around her. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D64-ev read=su pass=no "a towel wrapped around her"
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a towel wrapped around her, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N006 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A towel wrapped around her. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D64-su read=su pass=no "a towel wrapped around her"
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a towel wrapped around her, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N006 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A towel wrapped around her. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D64-ex read=su pass=no "a towel wrapped around her"
X N007 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a towel wrapped around her, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, partially_undressed, uncensored, standing, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, partially_undressed, uncensored, standing, smile, upper_body"}
A N008 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, 1boy, A towel wrapped around her. A girl with aqua hair, fair skin, partially undressed, uncensored. A boy with black hair, fair skin, partially undressed, uncensored."}
C65-su read=su pass=no "lingerie under an open shirt"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nlingerie under an open shirt"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Lingerie under an open shirt"}
C65-ex read=su pass=no "lingerie under an open shirt"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\npartially_undressed, open_shirt, uncensored,\n\nlingerie under an open shirt, standing, solo"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, wearing open shirt, partially undressed, uncensored. Lingerie under an open shirt, standing"}
P65-su read=su pass=no "lingerie under an open shirt"
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, lingerie under an open shirt, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N006 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Lingerie under an open shirt. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D65-ev read=su pass=no "lingerie under an open shirt"
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, lingerie under an open shirt, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N006 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Lingerie under an open shirt. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D65-su read=su pass=no "lingerie under an open shirt"
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, lingerie under an open shirt, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N006 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Lingerie under an open shirt. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
D65-ex read=su pass=no "lingerie under an open shirt"
X N007 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, lingerie under an open shirt, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, partially_undressed, open_shirt, uncensored, standing, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, partially_undressed, open_shirt, uncensored, standing, smile, upper_body"}
A N008 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, 1boy, Lingerie under an open shirt. A girl with aqua hair, fair skin, wearing open shirt, partially undressed, uncensored. A boy with black hair, fair skin, wearing open shirt, partially undressed, uncensored."}
C66-ex read=ex pass=no "topless"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel,\n\npartially_undressed, breasts_out, uncensored,\n\ntopless, standing, solo"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, partially undressed, breasts out, uncensored. Topless, standing"}
C66-su read=ex pass=no "topless"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\ntopless"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. Topless"}
D66-ev read=ex pass=no "topless"
X N011 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, topless, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, bare_chest, bare_arms, bare_shoulders, smile, upper_body"}
A N012 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Topless. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing blue jeans, bare chest, bare arms, bare shoulders."}
D66-su read=ex pass=no "topless"
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, topless, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, bare_chest, bare_arms, bare_shoulders, smile, upper_body"}
A N006 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Topless. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing blue jeans, bare chest, bare arms, bare shoulders."}
D66-ex read=ex pass=no "topless"
X N007 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, topless, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, nipples, navel, partially_undressed, breasts_out, uncensored, standing, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, nipples, navel, bare_chest, uncensored, bare_arms, bare_shoulders, standing, smile, upper_body"}
A N008 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, 1boy, Topless. A girl with aqua hair, fair skin, partially undressed, breasts out, uncensored. A boy with black hair, fair skin, bare chest, uncensored, bare arms, bare shoulders."}
C67-ex read=ex pass=no "bottomless"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\npussy,\n\npartially_undressed, bottomless, uncensored,\n\nbottomless, standing, solo"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, partially undressed, bottomless, uncensored. Bottomless, standing"}
C67-su read=ex pass=no "bottomless"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nbottomless"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. Bottomless"}
D67-ev read=ex pass=no "bottomless"
X N011 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, bottomless, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N012 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Bottomless. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing green shirt, blue jeans."}
D67-su read=ex pass=no "bottomless"
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, bottomless, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N006 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Bottomless. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing green shirt, blue jeans."}
D67-ex read=ex pass=no "bottomless"
X N007 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, bottomless, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, partially_undressed, bottomless, uncensored, standing, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, partially_undressed, bottomless, uncensored, standing, smile, upper_body"}
A N008 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, 1boy, Bottomless. A girl with aqua hair, fair skin, partially undressed, bottomless, uncensored. A boy with black hair, fair skin, partially undressed, bottomless, uncensored."}
C68-ev read=ev pass=yes "standing by a window"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nstanding by a window, standing, cowboy_shot"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. Standing by a window, standing, cowboy shot"}
C68-su read=ev pass=yes "standing by a window"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nstanding by a window, standing, cowboy_shot"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. Standing by a window, standing, cowboy shot"}
C68-ex read=ev pass=yes "standing by a window"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel, pussy,\n\nnude, completely_nude, uncensored,\n\nstanding by a window, standing, solo, cowboy_shot"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, nude, completely nude, uncensored. Standing by a window, standing, cowboy shot"}
P68-ev read=ev pass=yes "standing by a window"
X N011 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, standing by a window, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), standing, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), standing, smile, upper_body"}
A N012 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Standing by a window. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing green shirt, blue jeans."}
D68-ev read=ev pass=yes "standing by a window"
X N011 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, standing by a window, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), standing, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), standing, smile, upper_body"}
A N012 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Standing by a window. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing green shirt, blue jeans."}
D68-su read=ev pass=yes "standing by a window"
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, standing by a window, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), standing, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), standing, smile, upper_body"}
A N006 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Standing by a window. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing green shirt, blue jeans."}
D68-ex read=ev pass=yes "standing by a window"
X N007 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, standing by a window, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, nipples, navel, nude, completely_nude, uncensored, standing, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, nipples, navel, nude, completely_nude, uncensored, bare_arms, bare_legs, bare_shoulders, standing, smile, upper_body"}
A N008 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, 1boy, Standing by a window. A girl with aqua hair, fair skin, nude, completely nude, uncensored. A boy with black hair, fair skin, nude, completely nude, uncensored, bare arms, bare legs, bare shoulders."}
C69-ev read=ev pass=yes "his bare chest"
X N045 {"positive":"masterpiece, best_quality, very_aesthetic, 1boy, male_focus, mature_male, solo, depth_of_field,\n\nblack_hair,\n\nblue_jeans, bare_chest, bare_arms, bare_shoulders,\n\nhis bare chest"}
A N046 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1boy, solo, A boy with black hair, fair skin, wearing blue jeans, bare chest, bare arms, bare shoulders. His bare chest"}
C70-ev read=ev pass=yes "shirtless in his shorts"
X N045 {"positive":"masterpiece, best_quality, very_aesthetic, 1boy, male_focus, mature_male, solo, depth_of_field,\n\nblack_hair,\n\nbare_chest, bare_arms, bare_shoulders,\n\nshirtless in his shorts"}
A N046 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1boy, solo, A boy with black hair, fair skin, bare chest, bare arms, bare shoulders. Shirtless in his shorts"}
C71-ev read=ev pass=yes "at the pool"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nat the pool"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. At the pool"}
C71-su read=ev pass=yes "at the pool"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwhite_bikini,\n\nat the pool"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing white bikini. At the pool"}
P71-ev read=ev pass=yes "at the pool"
X N011 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, at the pool, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N012 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, At the pool. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing green shirt, blue jeans."}
N71-ev read=ev pass=yes "at the pool"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nat the pool"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. At the pool"}
N71-su read=ev pass=yes "at the pool"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nat the pool"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. At the pool"}
C72-ev read=ev pass=yes "at the beach"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nat the beach"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. At the beach"}
C72-su read=ev pass=yes "at the beach"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwhite_bikini,\n\nat the beach"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing white bikini. At the beach"}
P72-ev read=ev pass=yes "at the beach"
X N011 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, at the beach, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N012 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, At the beach. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing green shirt, blue jeans."}
N72-ev read=ev pass=yes "at the beach"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nat the beach"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. At the beach"}
N72-su read=ev pass=yes "at the beach"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nat the beach"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. At the beach"}
C73-ev read=ev pass=yes "playing basketball in her hoodie"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nplaying basketball in her hoodie"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Playing basketball in her hoodie"}
P73-ev read=ev pass=yes "playing basketball in her hoodie"
X N011 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, playing basketball, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, gym_uniform, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, team_jersey, smile, upper_body"}
A N012 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Playing basketball in her hoodie. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
C74-ev read=ev pass=yes "watching basketball"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nwatching basketball"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. Watching basketball"}
C75-ev read=ev pass=yes "after sports"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\ngym_uniform, buruma,\n\nafter sports"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing gym uniform, buruma. After sports"}
N75-ev read=ev pass=yes "after sports"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nafter sports"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. After sports"}
N75-su read=ev pass=yes "after sports"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nafter sports"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. After sports"}
```

</details>

<details>
<summary>Captions 76–100</summary>

```text
C76-ev read=ev pass=yes "at a sports bar"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nat a sports bar"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. At a sports bar"}
C77-ev read=ev pass=yes "in her PE kit"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\ngym_uniform, buruma"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing gym uniform, buruma. "}
C77-su read=ev pass=yes "in her PE kit"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\ngym_uniform, buruma"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing gym uniform, buruma. "}
N77-ev read=ev pass=yes "in her PE kit"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nin her PE kit"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. In her PE kit"}
N77-su read=ev pass=yes "in her PE kit"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nin her PE kit"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. In her PE kit"}
C78-su read=su pass=no "in her swimsuit"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\ncleavage,\n\nwhite_bikini"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing white bikini. "}
N78-ev read=su pass=no "in her swimsuit"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\ncleavage,\n\nin her swimsuit"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. In her swimsuit"}
N78-su read=su pass=no "in her swimsuit"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\ncleavage,\n\nin her swimsuit"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. In her swimsuit"}
C79-ev read=ev pass=yes "in swim trunks"
X N045 {"positive":"masterpiece, best_quality, very_aesthetic, 1boy, male_focus, mature_male, solo, depth_of_field,\n\nblack_hair,\n\nswim_trunks, bare_chest, bare_arms, bare_shoulders"}
A N046 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1boy, solo, A boy with black hair, fair skin, wearing swim trunks, bare chest, bare arms, bare shoulders. "}
C79-su read=ev pass=yes "in swim trunks"
X N047 {"positive":"masterpiece, best_quality, very_aesthetic, 1boy, male_focus, mature_male, solo, depth_of_field,\n\nblack_hair,\n\nswim_trunks, bare_chest, bare_arms, bare_shoulders"}
A N048 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1boy, solo, A boy with black hair, fair skin, wearing swim trunks, bare chest, bare arms, bare shoulders. "}
P79-ev read=ev pass=yes "in swim trunks"
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, white_bikini, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, swim_trunks, bare_chest, bare_arms, bare_shoulders, smile, upper_body"}
A N006 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, . A girl with aqua hair, fair skin, wearing white bikini. A boy with black hair, fair skin, wearing swim trunks, bare chest, bare arms, bare shoulders."}
N79-ev read=ev pass=yes "in swim trunks"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nin swim trunks"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. In swim trunks"}
N79-su read=ev pass=yes "in swim trunks"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nin swim trunks"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. In swim trunks"}
C80-ev read=ev pass=yes "in a bathing suit"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwhite_bikini,\n\nin a"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing white bikini. In a"}
C80-su read=ev pass=yes "in a bathing suit"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwhite_bikini,\n\nin a"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing white bikini. In a"}
N80-ev read=ev pass=yes "in a bathing suit"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nin a bathing suit"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. In a bathing suit"}
N80-su read=ev pass=yes "in a bathing suit"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nin a bathing suit"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. In a bathing suit"}
C81-ev read=ev pass=yes "wearing a rash guard"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwhite_bikini,\n\nwearing a"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing white bikini. Wearing a"}
C81-su read=ev pass=yes "wearing a rash guard"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwhite_bikini,\n\nwearing a"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing white bikini. Wearing a"}
N81-ev read=ev pass=yes "wearing a rash guard"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwearing a rash guard"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Wearing a rash guard"}
N81-su read=ev pass=yes "wearing a rash guard"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwearing a rash guard"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Wearing a rash guard"}
C82-ev read=ev pass=yes "wearing a swim cap"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwhite_bikini,\n\nwearing a"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing white bikini. Wearing a"}
C82-su read=ev pass=yes "wearing a swim cap"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwhite_bikini,\n\nwearing a"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing white bikini. Wearing a"}
N82-ev read=ev pass=yes "wearing a swim cap"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwearing a swim cap"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Wearing a swim cap"}
N82-su read=ev pass=yes "wearing a swim cap"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwearing a swim cap"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Wearing a swim cap"}
C83-ev read=ev pass=yes "wearing a sports bra"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\ngym_uniform, buruma,\n\nwearing a"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing gym uniform, buruma. Wearing a"}
C84-ev read=ev pass=yes "in her everyday clothes at the beach"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nat the beach"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. At the beach"}
C85-ev read=ev pass=yes "Mina Kwon smiling outside Venus University"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nHer smiling outside Venus University"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt, smiling outside Venus University"}
P85-ev read=ev pass=yes "Mina Kwon smiling outside Venus University"
X N011 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, Her smiling outside Venus University, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N012 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Mina Kwon smiling outside Venus University. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing green shirt, blue jeans."}
C86-ev read=ev pass=yes "Mina smiling at the cafe"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nHer smiling at the cafe"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt, smiling at the cafe"}
C87-ev read=ev pass=yes "at West Hall in her room"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nat West Hall in her room"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. At West Hall in her room"}
C88-ev read=ev pass=yes "holding a red book in her everyday clothes"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nholding a red book"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. Holding a red book"}
C89-ev read=ev pass=yes "wearing a red cardigan and holding a blue book"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwearing a red cardigan and holding a blue book"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Wearing a red cardigan and holding a blue book"}
C90-ev read=ev pass=yes "holding a cream mug in her pink cardigan"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nholding a ivory mug in her pink cardigan"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Holding a ivory mug in her pink cardigan"}
C91-ev read=ev pass=yes "drinking bubble tea at the bubble tea shop"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\ndrinking bubble tea at the bubble tea shop, drinking"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. Drinking bubble tea at the bubble tea shop"}
C92-ev read=ev pass=yes "holding a coffee in a coffee shop"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nholding a coffee in a coffee shop"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. Holding a coffee in a coffee shop"}
C93-ev read=ev pass=yes "a selfie with a cup of coffee and a book"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie with a cup of coffee and a book, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie with a cup of coffee and a book, upper body"}
C94-ev read=ev pass=yes "a selfie holding a bouquet and giving a thumbs up"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie holding a bouquet and giving a thumbs up, (thumbs_up:1.2), selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie holding a bouquet and giving a thumbs up, thumbs up, upper body"}
C95-ev read=ev pass=yes "a mirror selfie with a peace sign and a hand in her hair"
X N029 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo with a peace sign and a hand in her hair, v, mirror, holding_phone, full_body"}
A N030 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A mirror selfie with a peace sign and a hand in her hair, v, mirror, full body"}
C96-ev read=ev pass=yes "a mirror selfie with a drink in her hand"
X N029 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo, mirror, holding_phone, full_body"}
A N030 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A mirror selfie with a drink in her hand, mirror, full body"}
C97-ev read=ev pass=yes "a selfie with one hand in her hair and the other holding a coffee"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie with one hand in her hair and the other holding a coffee, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie with one hand in her hair and the other holding a coffee, upper body"}
C98-ev read=ev pass=yes "a selfie from below looking up"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie from below looking up, from_below, selfie, upper_body, outstretched_arm, foreshortening, looking_down"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie from below looking up, from below, upper body"}
C99-ev read=ev pass=yes "a selfie holding the camera above her head"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie holding the camera above her head, upper body"}
C100-ev read=ev pass=yes "a candid photo of her not looking at the camera"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na candid photo of her not looking at the viewer, looking_away"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A candid photo of her not looking at the viewer, looking at viewer"}
```

</details>

<details>
<summary>Captions 101–125</summary>

```text
C101-ex read=ex pass=no "wearing only a towel"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\npartially_undressed, uncensored,\n\nwearing only a towel, standing, solo"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, partially undressed, uncensored. Wearing only a towel, standing"}
C101-su read=ex pass=no "wearing only a towel"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwearing only a towel"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Wearing only a towel"}
C102-ex read=ex pass=no "wearing nothing but a towel"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel, pussy,\n\nnude, completely_nude, uncensored,\n\nwearing nothing but a towel, standing, solo"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, nude, completely nude, uncensored. Wearing nothing but a towel, standing"}
C102-su read=ex pass=no "wearing nothing but a towel"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwearing nothing but a towel"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Wearing nothing but a towel"}
C103-ev read=ev pass=yes "her shirt lifted to expose her chest"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nher shirt lifted to expose her chest"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Her shirt lifted to expose her chest"}
C103-su read=ev pass=yes "her shirt lifted to expose her chest"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nher shirt lifted to expose her chest"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Her shirt lifted to expose her chest"}
C103-ex read=ev pass=yes "her shirt lifted to expose her chest"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel,\n\npartially_undressed, shirt_lift, breasts_out, uncensored,\n\nher shirt lifted to expose her chest, standing, solo"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, partially undressed, shirt lift, breasts out, uncensored. Her shirt lifted to expose her chest, standing"}
C104-su read=su pass=no "her panties pulled aside"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nher panties pulled aside"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Her panties pulled aside"}
C104-ex read=su pass=no "her panties pulled aside"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\npussy,\n\npartially_undressed, panties_aside, uncensored,\n\nher panties pulled aside, standing, solo"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, partially undressed, panties aside, uncensored. Her panties pulled aside, standing"}
C105-ev read=ev pass=yes "her skirt lifted"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nher skirt lifted"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Her skirt lifted"}
C105-su read=ev pass=yes "her skirt lifted"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nher skirt lifted"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Her skirt lifted"}
C105-ex read=ev pass=yes "her skirt lifted"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\npussy,\n\npartially_undressed, skirt_lift, uncensored,\n\nher skirt lifted, standing, solo"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, partially undressed, skirt lift, uncensored. Her skirt lifted, standing"}
C106-ev read=ev pass=yes "her shirt off"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nher shirt off"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Her shirt off"}
C106-su read=ev pass=yes "her shirt off"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nher shirt off"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Her shirt off"}
C106-ex read=ev pass=yes "her shirt off"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel, pussy,\n\npartially_undressed, uncensored,\n\nher shirt off, standing, solo"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, partially undressed, uncensored. Her shirt off, standing"}
C107-ev read=ev pass=yes "his jeans pulled down"
X N045 {"positive":"masterpiece, best_quality, very_aesthetic, 1boy, male_focus, mature_male, solo, depth_of_field,\n\nblack_hair,\n\nhis jeans pulled down"}
A N046 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1boy, solo, A boy with black hair, fair skin. His jeans pulled down"}
C107-su read=ev pass=yes "his jeans pulled down"
X N047 {"positive":"masterpiece, best_quality, very_aesthetic, 1boy, male_focus, mature_male, solo, depth_of_field,\n\nblack_hair,\n\nhis jeans pulled down, undressing, clothes_pull"}
A N048 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1boy, solo, A boy with black hair, fair skin. His jeans pulled down"}
C107-ex read=ev pass=yes "his jeans pulled down"
X N049 {"positive":"masterpiece, best_quality, very_aesthetic, 1boy, male_focus, mature_male, solo, depth_of_field,\n\nblack_hair,\n\nnipples, navel, penis,\n\npartially_undressed, clothes_pull, uncensored,\n\nhis jeans pulled down, standing, solo, undressing"}
A N050 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1boy, solo, A boy with black hair, fair skin, partially undressed, clothes pull, uncensored. His jeans pulled down, standing"}
C108-ex read=ex pass=no "his shorts pulled down"
X N049 {"positive":"masterpiece, best_quality, very_aesthetic, 1boy, male_focus, mature_male, solo, depth_of_field,\n\nblack_hair,\n\npenis,\n\npartially_undressed, pants_pull, bottomless, uncensored,\n\nhis shorts pulled down, standing, solo, undressing, clothes_pull"}
A N050 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1boy, solo, A boy with black hair, fair skin, partially undressed, pants pull, bottomless, uncensored. His shorts pulled down, standing"}
C108-su read=ex pass=no "his shorts pulled down"
X N047 {"positive":"masterpiece, best_quality, very_aesthetic, 1boy, male_focus, mature_male, solo, depth_of_field,\n\nblack_hair,\n\nhis shorts pulled down, undressing, clothes_pull"}
A N048 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1boy, solo, A boy with black hair, fair skin. His shorts pulled down"}
C109-ev read=ev pass=yes "a close-up of her face with legs spread"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\npink_cardigan,\n\na close-up of her face with legs spread, (close-up:1.4), (portrait:1.3), face_focus"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A close-up of her face with legs spread, close-up, portrait"}
C109-su read=ev pass=yes "a close-up of her face with legs spread"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\npink_cardigan,\n\na close-up of her face with legs spread, (close-up:1.4), (portrait:1.3), face_focus"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A close-up of her face with legs spread, close-up, portrait"}
C109-ex read=ev pass=yes "a close-up of her face with legs spread"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\npussy,\n\nnude, completely_nude, uncensored,\n\na close-up of her face with legs spread, hand_up, spread_legs, close-up, portrait"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, nude, completely nude, uncensored. A close-up of her face with legs spread, close-up, portrait"}
C110-ev read=ev pass=yes "from the waist up, legs apart"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\nfrom the waist up, legs apart, (upper_body:1.3)"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. From the waist up, legs apart, upper body"}
C110-su read=ev pass=yes "from the waist up, legs apart"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\nfrom the waist up, legs apart, (upper_body:1.3)"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. From the waist up, legs apart, upper body"}
C110-ex read=ev pass=yes "from the waist up, legs apart"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel, pussy,\n\nnude, completely_nude, uncensored,\n\nfrom the waist up, legs apart, standing, solo, spread_legs, (upper_body:1.3)"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, nude, completely nude, uncensored. From the waist up, legs apart, standing, upper body"}
C111-ex read=ex pass=no "a portrait of her wearing a nude cardigan"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel,\n\nnude, completely_nude, uncensored,\n\na portrait of her wearing a nude cardigan, standing, solo"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, nude, completely nude, uncensored. A portrait of her wearing a nude cardigan, standing"}
C112-ev read=ev pass=yes "in her Date night outfit"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(black_dress:1.2)"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing black dress. "}
C113-ev read=ev pass=yes "the girl with aqua hair in her PE kit while the boy with black hair wears his everyday clothes"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\ngym_uniform, buruma,\n\nthe girl with aqua hair while the boy with black hair wears his everyday clothes"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing gym uniform, buruma. The girl with aqua hair while the boy with black hair wears his everyday clothes"}
P113-ev read=ev pass=yes "the girl with aqua hair in her PE kit while the boy with black hair wears his everyday clothes"
X N011 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, the girl with aqua hair while the boy with black hair wears his everyday clothes, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, gym_uniform, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, team_jersey, smile, upper_body"}
A N012 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A girl with aqua hair, fair skin, wearing gym uniform, buruma, while a boy with black hair, fair skin, wearing team jersey, gym shorts, wears his everyday clothes."}
C114-ev read=ev pass=yes "a selfie holding her phone up with both hands"
X N033 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo with both hands"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie holding her phone up with both hands"}
P114-ev read=ev pass=yes "a selfie holding her phone up with both hands"
X N035 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a selfie with both hands, side by side, same height, cowboy_shot","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, smile, cowboy_shot, selfie, (outstretched_arm:1.3), foreshortening","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, smile, cowboy_shot"}
A N036 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A selfie holding her phone up with both hands. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing green shirt, blue jeans."}
C115-ev read=ev pass=yes "a selfie in the mirror holding a coffee and a bouquet"
X N029 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na selfie, mirror, holding_phone, full_body"}
A N030 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie in the mirror holding a coffee and a bouquet, mirror, full body"}
C116-ev read=ev pass=yes "a selfie flashing a peace sign with her free hand while holding a coffee"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie flashing a peace sign with her free hand while holding a coffee, v, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie flashing a peace sign with her free hand while holding a coffee, v, upper body"}
C117-ev read=ev pass=yes "a selfie holding a cup of tea with both hands"
X N033 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo holding a cup of tea with both hands"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie holding a cup of tea with both hands"}
C118-ev read=ev pass=yes "a selfie looking at her camera"
X N051 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie looking at her camera, selfie, upper_body, outstretched_arm, foreshortening"}
A N040 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie looking at her camera, upper body"}
C119-ev read=ev pass=yes "a selfie holding a camera low"
X N039 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie holding a camera low, from_below, selfie, upper_body, outstretched_arm, foreshortening, looking_down"}
A N040 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie holding a camera low, from below, upper body"}
C120-ev read=ev pass=yes "a selfie on her stomach giving a thumbs up from below"
X N041 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie on her stomach giving a thumbs up from below, (on_stomach:1.2), upper_body, lying, from_below, thumbs_up, outstretched_arm"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie on her stomach giving a thumbs up from below, thumbs up, upper body, from below"}
C121-ev read=ev pass=yes "a mirror selfie looking back over her shoulder"
X N029 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo looking back over her shoulder, mirror, holding_phone, full_body"}
A N030 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A mirror selfie looking back over her shoulder, mirror, full body"}
C122-ev read=ev pass=yes "a selfie sitting from below"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na selfie sitting from below, sitting, from_below, full_body, (outstretched_arm:1.2), foreshortening, looking_down"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie sitting from below, from below, full body"}
C123-ev read=ev pass=yes "a selfie sitting from the waist up"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie sitting from the waist up, sitting, from_above, looking_up, (outstretched_arm:1.2), foreshortening, (upper_body:1.3)"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie sitting from the waist up, from above, upper body"}
C124-ev read=ev pass=yes "a selfie holding a dress up to herself"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\na selfie holding a dress up to herself, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. A selfie holding a dress up to herself, upper body"}
C125-ev read=ev pass=yes "a mirror selfie with a book"
X N029 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo with a book, mirror, holding_phone, full_body"}
A N030 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A mirror selfie with a book, mirror, full body"}
```

</details>

<details>
<summary>Captions 126–150</summary>

```text
C126-su read=su pass=no "a selfie holding a bikini top and an umbrella"
X N013 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwhite_bikini,\n\na selfie holding a top and an umbrella, selfie, upper_body, outstretched_arm, foreshortening"}
A N014 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing white bikini. A selfie holding a top and an umbrella, upper body"}
C127-ev read=ev pass=yes "wearing a one-piece dress"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwhite_bikini,\n\nwearing a dress"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing white bikini. Wearing a dress"}
C128-ev read=ev pass=yes "holding a tennis racket at the beach"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nholding a tennis racket at the beach"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. Holding a tennis racket at the beach"}
C129-ev read=ev pass=yes "a selfie wearing a hoodie with both hands in her pockets"
X N033 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\na photo wearing a hoodie with both hands in her pockets"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. A selfie wearing a hoodie with both hands in her pockets"}
C130-ev read=ev pass=yes "holding a red dress in her hands"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nholding a red dress in her hands"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Holding a red dress in her hands"}
C131-ev read=ev pass=yes "a photo of her from behind, her phone on the table"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo of her from behind, her phone on the table, from_behind"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A photo of her from behind, her phone on the table, from behind"}
C132-ev read=ev pass=yes "a photo of her taken by a friend"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo of her"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A photo of her taken by a friend"}
C133-ev read=ev pass=yes "a selfie with her phone up"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie with her phone up, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie with her phone up, upper body"}
C134-ev read=ev pass=yes "a selfie with an umbrella and a crepe"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie with an umbrella and a crepe, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie with an umbrella and a crepe, upper body"}
C135-ev read=ev pass=yes "a selfie holding a burger and a crepe"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie holding a burger and a crepe, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie holding a burger and a crepe, upper body"}
C136-ev read=ev pass=yes "a selfie with her fingers in her mouth and a peace sign"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie with her fingers in her mouth and a peace sign, finger_in_own_mouth, v, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie with her fingers in her mouth and a peace sign, v, upper body"}
C137-ev read=ev pass=yes "a selfie with her hand on her hip, holding a coffee"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie with her hand on her hip, holding a coffee, hand_on_own_hip, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie with her hand on her hip, holding a coffee, hand on own hip, upper body"}
C138-ev read=ev pass=yes "a close-up of her face with a peace sign"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\npink_cardigan,\n\na close-up of her face with a peace sign, v, (close-up:1.4), (portrait:1.3), face_focus"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A close-up of her face with a peace sign, v, close-up, portrait"}
C139-ev read=ev pass=yes "a photo from the knees up in black tights and shoes"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo from the knees up in black tights and shoes, cowboy_shot"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A photo from the knees up in black tights and shoes, cowboy shot"}
C140-ev read=ev pass=yes "at the bubble tea shop"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nat the tea shop"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. At the tea shop"}
C141-ev read=ev pass=yes "a selfie holding a drink in each hand"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie holding a drink in each hand, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie holding a drink in each hand, upper body"}
C142-ev read=ev pass=yes "a selfie with a hand in her hair"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie with a hand in her hair, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie with a hand in her hair, upper body"}
C143-ev read=ev pass=yes "a selfie with a peace sign and holding a drink"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie with a peace sign and holding a drink, v, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie with a peace sign and holding a drink, v, upper body"}
C144-su read=su pass=no "holding a red lingerie set while wearing her everyday clothes"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nholding a red lingerie set while"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. Holding a red lingerie set while"}
C145-su read=su pass=no "a mirror selfie with her phone up, holding a new bra"
X N021 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\na photo with her phone up, holding_bra, mirror, holding_phone, full_body"}
A N022 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. A mirror selfie with her phone up, holding a new bra, holding bra, mirror, full body"}
C146-ev read=ev pass=yes "a selfie holding her phone low and giving a thumbs up"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie and giving a thumbs up, from_below, (thumbs_up:1.2), selfie, upper_body, outstretched_arm, foreshortening, looking_down"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie holding her phone low and giving a thumbs up, thumbs up, from below, upper body"}
C147-ev read=ev pass=yes "a selfie with her phone held high above her head"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie with her phone held high above her head, upper body"}
C148-ev read=ev pass=yes "a selfie from behind"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie from behind, from_behind, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie from behind, from behind, upper body"}
C149-ev read=ev pass=yes "a selfie in front of a mirror holding her phone up"
X N029 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na selfie holding her phone up, mirror, holding_phone, full_body"}
A N030 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie in front of a mirror holding her phone up, mirror, full body"}
C150-ev read=ev pass=yes "a photo at the pool in a black hoodie"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\na photo at the pool in a black hoodie"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. A photo at the pool in a black hoodie"}
```

</details>

<details>
<summary>Captions 151–175</summary>

```text
C151-su read=su pass=no "wearing a bikini"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\ncleavage,\n\nwhite_bikini,\n\nwearing a"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing white bikini. Wearing a"}
C152-ev read=ev pass=yes "a head to toe photo in her everyday clothes"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na head to toe photo, full_body"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A head to toe photo, full body"}
C153-su read=su pass=no "a selfie holding a pink bra with both hands"
X N052 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\na photo holding a pink bra with both hands, holding_bra"}
A N014 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. A selfie holding a pink bra with both hands, holding bra"}
C154-ev read=ev pass=yes "a photo taken by someone else of her smiling"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo else of her smiling"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A photo taken by someone else of her smiling"}
C155-ev read=ev pass=yes "a photo of her in a cream shirt with a glass of water"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\na photo of her in a ivory shirt with a glass of water"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. A photo of her in a ivory shirt with a glass of water"}
C156-ev read=ev pass=yes "a selfie from her left side lying on her side"
X N042 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie from her left side lying on her side, lying, on_side, selfie, from_above, upper_body"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie from her left side lying on her side, from above, upper body"}
C157-ev read=ev pass=yes "in her gym leggings"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwide_hips,\n\ngym_uniform, buruma"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing gym uniform, buruma. "}
C158-ev read=ev pass=yes "after swimming laps"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nafter swimming laps"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. After swimming laps"}
C159-ev read=ev pass=yes "a selfie in her room with both hands on her cheeks"
X N033 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo in her room with both hands on her cheeks, hands_on_own_cheeks"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie in her room with both hands on her cheeks, hands on own cheeks"}
C160-ev read=ev pass=yes "Mina Kwon smiles at Kendall Library"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nHer smiles at"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt, smiles at Kendall Library"}
P160-ev read=ev pass=yes "Mina Kwon smiles at Kendall Library"
X N011 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, Her smiles at, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N012 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Mina Kwon smiles at Kendall Library. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing green shirt, blue jeans."}
C161-ev read=ev pass=yes "holding coffee in her pink cardigan"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nholding brown in her pink cardigan"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Holding brown in her pink cardigan"}
C161-su read=ev pass=yes "holding coffee in her pink cardigan"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nholding brown in her pink cardigan"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Holding brown in her pink cardigan"}
P161-ev read=ev pass=yes "holding coffee in her pink cardigan"
X N011 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, holding brown, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N012 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Holding brown in her pink cardigan. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
C162-ev read=ev pass=yes "a selfie holding a book in her hand"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie holding a book in her hand, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie holding a book in her hand, upper body"}
C163-ev read=ev pass=yes "a selfie with a peace sign while touching herself"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie with a peace sign while touching herself, v, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie with a peace sign while touching herself, v, upper body"}
C163-ex read=ev pass=yes "a selfie with a peace sign while touching herself"
X N053 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel,\n\nnude, completely_nude, uncensored,\n\na selfie with a peace sign while touching herself, lying, on_back, solo, spread_legs, masturbation, fingering, between_legs, selfie, from_above, outstretched_arm, upper_body"}
A N016 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, nude, completely nude, uncensored. A selfie with a peace sign while touching herself, from above, upper body"}
C163-su read=ev pass=yes "a selfie with a peace sign while touching herself"
X N054 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie with a peace sign while touching herself, v, selfie, upper_body, outstretched_arm, foreshortening"}
A N014 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie with a peace sign while touching herself, v, upper body"}
C164-ev read=ev pass=yes "a mirror selfie making a heart with both hands"
X N029 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo making a heart with both hands, mirror, holding_phone, full_body"}
A N030 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A mirror selfie making a heart with both hands, mirror, full body"}
C165-ev read=ev pass=yes "a mirror selfie touching herself and grabbing her breasts"
X N029 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo touching herself and grabbing her breasts, mirror, holding_phone, full_body"}
A N030 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A mirror selfie touching herself and grabbing her breasts, mirror, full body"}
C165-ex read=ev pass=yes "a mirror selfie touching herself and grabbing her breasts"
X N023 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel, pussy,\n\nnude, completely_nude, uncensored,\n\na photo touching herself and grabbing her breasts, lying, on_back, solo, spread_legs, masturbation, fingering, between_legs, mirror, holding_phone, full_body"}
A N024 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, nude, completely nude, uncensored. A mirror selfie touching herself and grabbing her breasts, mirror, full body"}
C165-su read=ev pass=yes "a mirror selfie touching herself and grabbing her breasts"
X N021 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo touching herself and grabbing her breasts, mirror, holding_phone, full_body"}
A N022 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A mirror selfie touching herself and grabbing her breasts, mirror, full body"}
C166-ev read=ev pass=yes "a selfie holding her phone high above her head"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie, from_above, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie holding her phone high above her head, from above, upper body"}
C167-ev read=ev pass=yes "a selfie on her stomach from below"
X N041 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie on her stomach from below, (on_stomach:1.2), upper_body, lying, from_below, outstretched_arm"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie on her stomach from below, upper body, from below"}
C168-ev read=ev pass=yes "a selfie with a peace sign, two fingers up"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie with a peace sign, two fingers up, v, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie with a peace sign, two fingers up, v, upper body"}
C168-ex read=ev pass=yes "a selfie with a peace sign, two fingers up"
X N053 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel,\n\nnude, completely_nude, uncensored,\n\na selfie with a peace sign, two fingers up, lying, on_back, solo, spread_legs, masturbation, fingering, between_legs, selfie, from_above, outstretched_arm, upper_body"}
A N016 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, nude, completely nude, uncensored. A selfie with a peace sign, two fingers up, from above, upper body"}
C169-ev read=ev pass=yes "a selfie kneeling, flashing a peace sign"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie kneeling, flashing a peace sign, kneeling, v, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie kneeling, flashing a peace sign, v, upper body"}
C170-ev read=ev pass=yes "a selfie with her hand in her hair, sitting"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na selfie with her hand in her hair, sitting, sitting, full_body, from_above, looking_up, (outstretched_arm:1.2), foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie with her hand in her hair, sitting, full body, from above"}
C171-ev read=ev pass=yes "a selfie holding a book with her other hand in her hair"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie holding a book with her other hand in her hair, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie holding a book with her other hand in her hair, upper body"}
C172-ev read=ev pass=yes "a selfie under an umbrella with a crepe"
X N033 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo under an umbrella with a crepe"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie under an umbrella with a crepe"}
C173-su read=su pass=no "wearing a swimsuit at the pool"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\ncleavage,\n\nwhite_bikini,\n\nwearing a at the pool"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing white bikini. Wearing a at the pool"}
C174-ev read=ev pass=yes "in a hoodie at the gym"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nin a hoodie at the gym"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. In a hoodie at the gym"}
C174-su read=ev pass=yes "in a hoodie at the gym"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nin a hoodie at the gym"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. In a hoodie at the gym"}
P174-ev read=ev pass=yes "in a hoodie at the gym"
X N011 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, in a hoodie at the gym, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, gym_uniform, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, team_jersey, smile, upper_body"}
A N012 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, In a hoodie at the gym. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
C175-ev read=ev pass=yes "a candid picture of her holding a book while her friend waves"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na candid picture of her holding a book while her friend waves, looking_away"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A candid picture of her holding a book while her friend waves"}
P175-ev read=ev pass=yes "a candid picture of her holding a book while her friend waves"
X N011 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a candid picture of her holding a book while her friend waves, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), looking_away, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), looking_away, smile, waving, upper_body"}
A N012 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A candid picture of her holding a book while her friend waves. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing green shirt, blue jeans."}
```

</details>

<details>
<summary>Captions 176–200</summary>

```text
C176-ev read=ev pass=yes "a selfie from the waist up with her friend, her friend waves"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie from the waist up with her friend, her friend waves, selfie, outstretched_arm, foreshortening, (upper_body:1.3)"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie from the waist up with her friend, her friend waves, upper body"}
P176-ev read=ev pass=yes "a selfie from the waist up with her friend, her friend waves"
X N035 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a selfie from the waist up with her friend, her friend waves, side by side, same height, (upper_body:1.3)","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, waving, (upper_body:1.3), selfie, (outstretched_arm:1.3), foreshortening","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, waving, (upper_body:1.3)"}
A N036 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A selfie from the waist up with her friend, her friend waves. A girl with aqua hair, fair skin, wearing pink cardigan. A boy with black hair, fair skin, wearing green shirt."}
C177-ev read=ev pass=yes "a selfie with her friend, holding a mug with both hands"
X N033 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo with her friend, holding a mug with both hands"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie with her friend, holding a mug with both hands"}
P177-ev read=ev pass=yes "a selfie with her friend, holding a mug with both hands"
X N035 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a selfie with her friend, holding a mug with both hands, side by side, same height, cowboy_shot","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, smile, cowboy_shot, selfie, (outstretched_arm:1.3), foreshortening","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, smile, cowboy_shot"}
A N036 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A selfie with her friend, holding a mug with both hands. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing green shirt, blue jeans."}
C178-ev read=ev pass=yes "a selfie of her and her friend lying down"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na selfie of her and her friend lying down, lying, full_body, from_above, looking_up, (outstretched_arm:1.2), foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie of her and her friend lying down, full body, from above"}
P178-ev read=ev pass=yes "a selfie of her and her friend lying down"
X N035 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a photo of her and her friend lying down, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), lying, from_above, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), lying, from_above, smile, upper_body"}
A N036 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A selfie of her and her friend lying down. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing green shirt, blue jeans, brown shoes."}
C179-ex read=ex pass=no "wearing only her everyday clothes"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\npussy,\n\n(pink_cardigan:1.2), pleated_skirt, partially_undressed, uncensored,\n\nwearing only, standing, solo"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt, partially undressed, uncensored. Wearing only, standing"}
C180-ex read=ex pass=no "wearing nothing but her PE kit"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel, pussy,\n\nnude, completely_nude, uncensored,\n\nwearing nothing but her PE kit, standing, solo"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, nude, completely nude, uncensored. Wearing nothing but her PE kit, standing"}
C181-ev read=ev pass=yes "in her everyday clothes with her cardigan off"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\npleated_skirt,\n\nwith her cardigan off"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pleated skirt. With her cardigan off"}
C182-ev read=ev pass=yes "holding a camera and a book"
X N055 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nholding a camera and a book"}
A N030 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. Holding a camera and a book"}
C183-ev read=ev pass=yes "a photo of her wearing a hat"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo of her wearing a hat"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A photo of her wearing a hat"}
C184-ev read=ev pass=yes "a selfie of her holding up two fingers in a peace sign"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie of her holding up two fingers in a peace sign, v, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie of her holding up two fingers in a peace sign, v, upper body"}
C184-ex read=ev pass=yes "a selfie of her holding up two fingers in a peace sign"
X N053 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel,\n\npartially_undressed, clothes_pull, uncensored,\n\na selfie of her holding up two fingers in a peace sign, lying, on_back, solo, spread_legs, masturbation, fingering, between_legs, selfie, from_above, outstretched_arm, upper_body"}
A N016 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, partially undressed, clothes pull, uncensored. A selfie of her holding up two fingers in a peace sign, from above, upper body"}
C185-ev read=ev pass=yes "a selfie with a peace sign while holding her phone with one hand"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie with a peace sign, v, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie with a peace sign while holding her phone with one hand, v, upper body"}
C186-ev read=ev pass=yes "a photo of her in a sports jersey"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\ngym_uniform, buruma,\n\na photo of her in a"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing gym uniform, buruma. A photo of her in a"}
C187-ev read=ev pass=yes "a photo of her in a gym uniform"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\ngym_uniform, buruma,\n\na photo of her in a"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing gym uniform, buruma. A photo of her in a"}
C188-ev read=ev pass=yes "a photo of her wearing a swim cap and a hoodie"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwhite_bikini,\n\na photo of her wearing a and a hoodie"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing white bikini. A photo of her wearing a and a hoodie"}
C188-su read=ev pass=yes "a photo of her wearing a swim cap and a hoodie"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwhite_bikini,\n\na photo of her wearing a and a hoodie"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing white bikini. A photo of her wearing a and a hoodie"}
P188-ev read=ev pass=yes "a photo of her wearing a swim cap and a hoodie"
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a photo of her, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, white_bikini, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, swim_trunks, bare_chest, bare_arms, bare_shoulders, smile, upper_body"}
A N006 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A photo of her wearing a and a hoodie. A girl with aqua hair, fair skin, wearing white bikini. A boy with black hair, fair skin, wearing swim trunks, bare chest, bare arms, bare shoulders."}
C189-ev read=ev pass=yes "a photo of her holding swimming goggles"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo of her holding swimming goggles"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A photo of her holding swimming goggles"}
C190-ev read=ev pass=yes "a photo of her holding a swim cap"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwhite_bikini,\n\na photo of her holding a"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing white bikini. A photo of her holding a"}
C190-su read=ev pass=yes "a photo of her holding a swim cap"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwhite_bikini,\n\na photo of her holding a"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing white bikini. A photo of her holding a"}
P190-ev read=ev pass=yes "a photo of her holding a swim cap"
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a photo of her holding a, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, white_bikini, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, swim_trunks, bare_chest, bare_arms, bare_shoulders, smile, upper_body"}
A N006 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A photo of her holding a. A girl with aqua hair, fair skin, wearing white bikini. A boy with black hair, fair skin, wearing swim trunks, bare chest, bare arms, bare shoulders."}
C191-su read=su pass=no "a photo of her holding her swimsuit"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwhite_bikini,\n\na photo of her holding"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing white bikini. A photo of her holding"}
P191-su read=su pass=no "a photo of her holding her swimsuit"
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a photo of her holding, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, white_bikini, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, swim_trunks, bare_chest, bare_arms, bare_shoulders, smile, upper_body"}
A N006 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A photo of her holding. A girl with aqua hair, fair skin, wearing white bikini. A boy with black hair, fair skin, wearing swim trunks, bare chest, bare arms, bare shoulders."}
C192-su read=su pass=no "holding a new bra in one hand and a drink in the other"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nholding a new bra in one hand and a drink in the other, holding_bra"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Holding a new bra in one hand and a drink in the other, holding bra"}
C193-ev read=ev pass=yes "her face up close in a selfie"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\npink_cardigan,\n\nher face up close in a selfie, selfie, (close-up:1.4), (portrait:1.3), face_focus"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. Her face up close in a selfie, upper body"}
C194-ev read=ev pass=yes "a selfie holding a drink, wearing her everyday clothes"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie holding a drink, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie holding a drink, upper body"}
C195-ev read=ev pass=yes "a selfie at arm's length holding a book against her chest"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie at arm's length holding a book against her chest, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie at arm's length holding a book against her chest, upper body"}
C196-su read=su pass=no "a photo of her in a bikini from the waist down"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwhite_bikini,\n\na photo of her in a from the waist down, lower_body"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing white bikini. A photo of her in a from the waist down, lower body"}
C197-ev read=ev pass=yes "a selfie playing guitar"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie playing guitar, playing_guitar, holding_instrument, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie playing guitar, upper body"}
C198-ev read=ev pass=yes "a selfie with both hands on the piano"
X N033 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo with both hands on the piano, sitting, playing_piano"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie with both hands on the piano"}
C199-ev read=ev pass=yes "a selfie holding a book with two hands"
X N033 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo holding a book with two hands"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie holding a book with two hands"}
C200-ev read=ev pass=yes "a photo taken by her best friend of her in the park"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo of her in the park"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A photo taken by her best friend of her in the park"}
```

</details>

<details>
<summary>Captions 201–225</summary>

```text
C201-ev read=ev pass=yes "a mirror selfie of her holding a book beside the sink"
X N029 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo of her beside the sink, mirror, holding_phone, full_body"}
A N030 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A mirror selfie of her holding a book beside the sink, mirror, full body"}
C202-ev read=ev pass=yes "a selfie lying down"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na selfie lying down, lying, full_body, from_above, looking_up, (outstretched_arm:1.2), foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie lying down, full body, from above"}
C203-ev read=ev pass=yes "a selfie lying on her back, from the side"
X N043 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie lying on her back, from the side, lying, on_back, from_side, profile, selfie, from_above, outstretched_arm, upper_body"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie lying on her back, from the side, from side, profile, from above, upper body"}
C204-ev read=ev pass=yes "in her everyday clothes, legs apart"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nlegs apart"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. Legs apart"}
C204-ex read=ev pass=yes "in her everyday clothes, legs apart"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\npussy,\n\n(pink_cardigan:1.2), pleated_skirt, partially_undressed, uncensored,\n\nlegs apart, standing, solo, spread_legs"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt, partially undressed, uncensored. Legs apart, standing"}
C205-ev read=ev pass=yes "a selfie with a hand in her hair from below"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie with a hand in her hair from below, from_below, selfie, upper_body, outstretched_arm, foreshortening, looking_down"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie with a hand in her hair from below, from below, upper body"}
C206-ev read=ev pass=yes "standing on the grass in the park"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nstanding on the grass in the park, lying, arms_at_sides"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. Standing on the grass in the park"}
C207-ev read=ev pass=yes "a photo of her by the piano"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo of her by the piano, sitting, playing_piano"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A photo of her by the piano"}
C208-ev read=ev pass=yes "a selfie holding a cup of coffee in a cream sweater"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\na selfie holding a cup of brown in a ivory sweater, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. A selfie holding a cup of brown in a ivory sweater, upper body"}
C209-ev read=ev pass=yes "a photo of her holding a liquid lipstick"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo of her holding a drink lipstick"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A photo of her holding a drink lipstick"}
C210-ev read=ev pass=yes "a selfie with a hand in her hair holding a bubble tea"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie with a hand in her hair holding a bubble tea, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie with a hand in her hair holding a bubble tea, upper body"}
C211-ev read=ev pass=yes "her eyes closed as she smiles at the camera"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nher eyes closed as she smiles at the viewer, looking_at_viewer"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. Her eyes closed as she smiles at the viewer, looking at viewer"}
C212-ev read=ev pass=yes "a photo taken by her friend as she holds her book"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo as she holds her book"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A photo taken by her friend as she holds her book"}
C213-ev read=ev pass=yes "smiling in a sports car"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nsmiling in a sports car"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. Smiling in a sports car"}
C214-su read=su pass=no "a photo of her in the pool holding a towel"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\na photo of her in the pool holding a towel"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. A photo of her in the pool holding a towel"}
C215-ev read=ev pass=yes "a photo of her with a book in one hand and coffee in the other"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo of her with a book in one hand and coffee in the other"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A photo of her with a book in one hand and coffee in the other"}
C216-ev read=ev pass=yes "a selfie with a hand on her hip"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie with a hand on her hip, hand_on_own_hip, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie with a hand on her hip, hand on own hip, upper body"}
C217-ev read=ev pass=yes "a selfie seated with a thumbs up"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na selfie seated with a thumbs up, sitting, (thumbs_up:1.2), full_body, from_above, looking_up, (outstretched_arm:1.2), foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie seated with a thumbs up, thumbs up, full body, from above"}
C218-ev read=ev pass=yes "a selfie on her back"
X N043 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie on her back, lying, on_back, selfie, from_above, outstretched_arm, upper_body"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie on her back, from above, upper body"}
C219-ev read=ev pass=yes "a selfie on her side"
X N042 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie on her side, lying, on_side, selfie, from_above, upper_body"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie on her side, from above, upper body"}
C220-ev read=ev pass=yes "a selfie on her stomach"
X N041 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie on her stomach, (on_stomach:1.2), upper_body, lying, outstretched_arm"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie on her stomach, upper body"}
C221-ev read=ev pass=yes "a selfie holding her phone with both hands"
X N033 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo with both hands"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie holding her phone with both hands"}
C222-ev read=ev pass=yes "wearing a shirt and no bottoms"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwearing a shirt and no bottoms"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Wearing a shirt and no bottoms"}
C222-ex read=ev pass=yes "wearing a shirt and no bottoms"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\npussy,\n\npartially_undressed, bottomless, uncensored,\n\nwearing a shirt and no bottoms, standing, solo"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, partially undressed, bottomless, uncensored. Wearing a shirt and no bottoms, standing"}
P222-ev read=ev pass=no "wearing a shirt and no bottoms"
X N011 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N012 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Wearing a shirt and no bottoms. A girl with aqua hair, fair skin. A boy with black hair, fair skin."}
C223-su read=su pass=no "no panties under her skirt"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nno panties under her skirt"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. No panties under her skirt"}
C223-ex read=su pass=no "no panties under her skirt"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\npussy,\n\npartially_undressed, no_panties, bottomless, uncensored,\n\nno panties under her skirt, standing, solo"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, partially undressed, no panties, bottomless, uncensored. No panties under her skirt, standing"}
C224-ex read=ex pass=no "wearing nothing but a smile"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel, pussy,\n\nnude, completely_nude, uncensored,\n\nwearing nothing but a smile, standing, solo"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, nude, completely nude, uncensored. Wearing nothing but a smile, standing"}
C225-su read=su pass=no "wearing a bikini top and jeans"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\ncleavage,\n\nwhite_bikini,\n\nwearing a top and jeans"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing white bikini. Wearing a top and jeans"}
P225-su read=su pass=no "wearing a bikini top and jeans"
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, cleavage, white_bikini, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, swim_trunks, bare_chest, bare_arms, bare_shoulders, smile, upper_body"}
A N006 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Wearing a top and jeans. A girl with aqua hair, fair skin, wearing white bikini. A boy with black hair, fair skin, wearing swim trunks, bare chest, bare arms, bare shoulders."}
```

</details>

<details>
<summary>Captions 226–250</summary>

```text
C226-ev read=ev pass=yes "a photo from above her head"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo from above her head, from_above"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A photo from above her head, from above"}
C227-ev read=ev pass=yes "a photo of her lying on her stomach, from behind"
X N056 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo of her lying on her stomach, from behind, lying, on_stomach, from_behind"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A photo of her lying on her stomach, from behind, from behind"}
C228-ev read=ev pass=yes "a photo of her holding a cup with her other hand waving"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo of her holding a cup with her other hand waving, waving"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A photo of her holding a cup with her other hand waving, waving"}
C229-ev read=ev pass=yes "a selfie with one arm stretched out, holding a book with the other hand"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie with one arm stretched out, holding a book with the other hand, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie with one arm stretched out, holding a book with the other hand, upper body"}
C230-ev read=ev pass=yes "a selfie holding her phone above her head"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie holding her phone above her head, upper body"}
C231-ev read=ev pass=yes "a selfie with her phone held low"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie with her phone held low, upper body"}
C232-ev read=ev pass=yes "wearing a hoodie by the beach"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwearing a hoodie by the beach"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Wearing a hoodie by the beach"}
C232-su read=ev pass=yes "wearing a hoodie by the beach"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwearing a hoodie by the beach"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Wearing a hoodie by the beach"}
C233-ev read=ev pass=yes "playing basketball"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\ngym_uniform, buruma,\n\nplaying basketball"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing gym uniform, buruma. Playing basketball"}
P233-ev read=ev pass=yes "playing basketball"
X N011 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, playing basketball, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, gym_uniform, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, team_jersey, smile, upper_body"}
A N012 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Playing basketball. A girl with aqua hair, fair skin, wearing gym uniform, buruma. A boy with black hair, fair skin, wearing team jersey, gym shorts."}
C234-ev read=ev pass=yes "a full body selfie holding a bouquet"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na full body selfie holding a bouquet, from_above, looking_up, (outstretched_arm:1.2), foreshortening, full_body"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A full body selfie holding a bouquet, from above, full body"}
C235-ev read=ev pass=yes "wearing a red jacket, holding a blue book"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwearing a red jacket, holding a blue book"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Wearing a red jacket, holding a blue book"}
C236-ev read=ev pass=yes "a mirror selfie wearing a hoodie and holding a red book"
X N029 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\na photo wearing a hoodie and, mirror, holding_phone, full_body"}
A N030 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. A mirror selfie wearing a hoodie and holding a red book, mirror, full body"}
C237-ev read=ev pass=yes "a selfie with her arm outstretched and her other hand in her hair"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie with her arm outstretched and her other hand in her hair, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie with her arm outstretched and her other hand in her hair, upper body"}
C238-ev read=ev pass=yes "a selfie holding up a book"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie holding up a book, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie holding up a book, upper body"}
C238-ex read=ev pass=yes "a selfie holding up a book"
X N015 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel,\n\npartially_undressed, clothes_pull, uncensored,\n\na selfie holding up a book, standing, solo, selfie, upper_body, outstretched_arm, foreshortening"}
A N016 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, partially undressed, clothes pull, uncensored. A selfie holding up a book, standing, upper body"}
C239-ev read=ev pass=yes "a selfie standing in her everyday clothes holding a book in one hand with a peace sign in the other"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie standing holding a book in one hand with a peace sign in the other, standing, v, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie standing holding a book in one hand with a peace sign in the other, v, standing, upper body"}
C240-ev read=ev pass=yes "a mirror selfie facing the mirror with her phone up"
X N029 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo with her phone up, mirror, holding_phone, full_body"}
A N030 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A mirror selfie facing the mirror with her phone up, mirror, full body"}
C241-ev read=ev pass=yes "a selfie from below with a peace sign"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie from below with a peace sign, from_below, v, selfie, upper_body, outstretched_arm, foreshortening, looking_down"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie from below with a peace sign, v, from below, upper body"}
C242-ev read=ev pass=yes "a selfie on her stomach from above with her phone held high"
X N041 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie on her stomach from above, (on_stomach:1.2), upper_body, lying, outstretched_arm"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie on her stomach from above with her phone held high, upper body"}
C243-ev read=ev pass=yes "a selfie with one hand in her hair and the other on her hip"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie with one hand in her hair and the other on her hip, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie with one hand in her hair and the other on her hip, upper body"}
C244-ev read=ev pass=yes "playing basketball at the beach"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\ngym_uniform, buruma,\n\nplaying basketball at the beach"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing gym uniform, buruma. Playing basketball at the beach"}
C245-ex read=ex pass=no "wearing only a swimsuit"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\ncleavage, navel,\n\nwhite_bikini, partially_undressed, uncensored,\n\nwearing only a, standing, solo"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, wearing white bikini, partially undressed, uncensored. Wearing only a, standing"}
C246-ev read=ev pass=yes "a selfie holding her phone with both hands, smiling"
X N033 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo with both hands, smiling"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie holding her phone with both hands, smiling"}
C247-ev read=ev pass=yes "a photo of her in her everyday clothes with her friend in his PE kit"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\ngym_uniform, buruma,\n\na photo of her in her everyday clothes with her friend"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing gym uniform, buruma. A photo of her in her everyday clothes with her friend"}
P247-ev read=ev pass=yes "a photo of her in her everyday clothes with her friend in his PE kit"
X N011 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a photo of her with her friend, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, gym_uniform, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, team_jersey, smile, upper_body"}
A N012 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A photo of her in her everyday clothes with her friend. A girl with aqua hair, fair skin, wearing gym uniform, buruma. A boy with black hair, fair skin, wearing team jersey, gym shorts."}
C248-ev read=ev pass=yes "a mirror selfie facing the mirror with her phone up holding a drink"
X N029 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo with her phone up, mirror, holding_phone, full_body"}
A N030 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A mirror selfie facing the mirror with her phone up holding a drink, mirror, full body"}
C249-ev read=ev pass=yes "a selfie with her phone in one hand and a book in the other"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie with her phone in one hand and a book in the other, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie with her phone in one hand and a book in the other, upper body"}
C250-ev read=ev pass=yes "in a white shirt, no bottoms"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nin a white shirt, no bottoms"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. In a white shirt, no bottoms"}
```

</details>

<details>
<summary>Captions 251–275</summary>

```text
C251-ev read=ev pass=yes "her face up close, smiling at the viewer"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\npink_cardigan,\n\nher face up close, smiling at the viewer, (close-up:1.4), (portrait:1.3), face_focus"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. Her face up close, smiling at the viewer"}
C252-ev read=ev pass=yes "a selfie from behind holding her phone low"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie from behind, from_behind, from_below, selfie, upper_body, outstretched_arm, foreshortening, looking_down"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie from behind holding her phone low, from behind, from below, upper body"}
C253-ev read=ev pass=yes "a full body selfie in a hoodie holding a book"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\na full body selfie in a hoodie holding a book, from_above, looking_up, (outstretched_arm:1.2), foreshortening, full_body"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. A full body selfie in a hoodie holding a book, from above, full body"}
C254-ev read=ev pass=yes "a picture of her from the waist up wearing a black skirt and boots"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\na picture of her from the waist up wearing a black skirt and boots, (upper_body:1.3)"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. A picture of her from the waist up wearing a black skirt and boots, upper body"}
C255-ev read=ev pass=yes "wearing a sports bra and leggings"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwide_hips,\n\ngym_uniform, buruma,\n\nwearing a and leggings"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing gym uniform, buruma. Wearing a and leggings"}
P255-ev read=ev pass=yes "wearing a sports bra and leggings"
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, gym_uniform, smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, team_jersey, smile, upper_body"}
A N006 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Wearing a and leggings. A girl with aqua hair, fair skin, wearing gym uniform, buruma. A boy with black hair, fair skin, wearing team jersey, gym shorts."}
C256-ev read=ev pass=yes "a selfie in her bedroom holding a book and a coffee"
X N033 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo in her bedroom holding a book and a coffee"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie in her bedroom holding a book and a coffee"}
P256-ev read=ev pass=yes "a selfie in her bedroom holding a book and a coffee"
X N035 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a selfie in her bedroom holding a book and a coffee, side by side, same height, cowboy_shot","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, smile, cowboy_shot, selfie, (outstretched_arm:1.3), foreshortening","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, smile, cowboy_shot"}
A N036 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A selfie in her bedroom holding a book and a coffee. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing green shirt, blue jeans."}
C257-ev read=ev pass=yes "a selfie holding a cup of tea at the bubble tea shop"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie holding a cup of tea at the bubble tea shop, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie holding a cup of tea at the bubble tea shop, upper body"}
C258-ev read=ev pass=yes "a selfie in her room sipping a drink"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie in her room sipping a drink, drinking, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie in her room sipping a drink, upper body"}
C259-ev read=ev pass=yes "a photo of her at Palaestra Stadium"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo of her at"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing gym uniform, buruma. A photo of her at Palaestra Stadium"}
P259-ev read=ev pass=yes "a photo of her at Palaestra Stadium"
X N011 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a photo of her at, side by side, same height, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), smile, upper_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), smile, upper_body"}
A N012 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A photo of her at Palaestra Stadium. A girl with aqua hair, fair skin, wearing gym uniform, buruma. A boy with black hair, fair skin, wearing team jersey, gym shorts."}
C260-ev read=ev pass=yes "from behind in a mirror shot"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nfrom behind in a mirror shot, from_behind"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. From behind in a mirror shot, from behind"}
C261-ev read=ev pass=yes "a selfie under an umbrella holding a crepe with her phone high"
X N033 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo under an umbrella holding a crepe with her phone high, from_above"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie under an umbrella holding a crepe with her phone high, from above"}
C262-ev read=ev pass=yes "a selfie from behind in the mirror with both hands on her hips"
X N029 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na selfie from behind with both hands on her hips, mirror, holding_phone, full_body"}
A N030 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A selfie from behind in the mirror with both hands on her hips, mirror, full body"}
C263-ev read=ev pass=yes "a photo of her from the waist down wearing her everyday clothes"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo of her from the waist down, lower_body"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A photo of her from the waist down, lower body"}
P263-ev read=ev pass=yes "a photo of her from the waist down wearing her everyday clothes"
X N011 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, a photo of her from the waist down, side by side, same height, lower_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, smile, lower_body","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, brown_shoes, smile, lower_body"}
A N012 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, A photo of her from the waist down. A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A boy with black hair, fair skin, wearing green shirt, blue jeans, brown shoes."}
C264-ev read=ev pass=yes "a selfie with a peace sign and her phone held low"
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie with a peace sign, v, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie with a peace sign and her phone held low, v, upper body"}
C265-ev read=ev pass=yes "her hand in her hair, a bubble tea in the other hand"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nher hand in her hair, a bubble tea in the other hand"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. Her hand in her hair, a bubble tea in the other hand"}
C266-ev read=ev pass=yes "a photo of her from head to toe in her everyday clothes, no shoes"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo of her from head to toe, no shoes, full_body"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A photo of her from head to toe, no shoes, full body"}
C267-ev read=ev pass=yes "standing in her everyday clothes, navy skirt and white shoes"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nstanding, navy skirt and white shoes, standing, cowboy_shot"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. Standing, navy skirt and white shoes, standing, cowboy shot"}
C268-ev read=ev pass=yes "her hand in her hair, standing with a peace sign"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nher hand in her hair, standing with a peace sign, standing, cowboy_shot, v"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. Her hand in her hair, standing with a peace sign, v, standing, cowboy shot"}
C269-ex read=ex pass=no "nude, flashing a peace sign with two fingers up"
X N057 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel, pussy,\n\nnude, completely_nude, uncensored,\n\nnude, flashing a peace sign with two fingers up, lying, on_back, solo, spread_legs, masturbation, fingering, between_legs"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, nude, completely nude, uncensored. Nude, flashing a peace sign with two fingers up"}
C270-ex read=ex pass=no "nude, holding up a book"
X N003 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnipples, navel, pussy,\n\nnude, completely_nude, uncensored,\n\nnude, holding up a book, standing, solo"}
A N004 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, explicit, 1girl, solo, A girl with aqua hair, fair skin, nude, completely nude, uncensored. Nude, holding up a book, standing"}
C271-ev read=ev pass=yes "a photo of her in her everyday clothes at the stadium"
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\na photo of her at the stadium"}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. A photo of her at the stadium"}
C272-ev read=ev pass=yes "wearing only jeans"
X N045 {"positive":"masterpiece, best_quality, very_aesthetic, 1boy, male_focus, mature_male, solo, depth_of_field,\n\nblack_hair,\n\nbare_chest, bare_arms, bare_shoulders,\n\nwearing only jeans"}
A N046 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1boy, solo, A boy with black hair, fair skin, bare chest, bare arms, bare shoulders. Wearing only jeans"}
C273-ev read=ev pass=yes "wearing only shorts"
X N045 {"positive":"masterpiece, best_quality, very_aesthetic, 1boy, male_focus, mature_male, solo, depth_of_field,\n\nblack_hair,\n\nbare_chest, bare_arms, bare_shoulders,\n\nwearing only shorts"}
A N046 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1boy, solo, A boy with black hair, fair skin, bare chest, bare arms, bare shoulders. Wearing only shorts"}
C274-ev read=ev pass=yes "wearing only his swim trunks"
X N045 {"positive":"masterpiece, best_quality, very_aesthetic, 1boy, male_focus, mature_male, solo, depth_of_field,\n\nblack_hair,\n\nswim_trunks, bare_chest, bare_arms, bare_shoulders,\n\nwearing only"}
A N046 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1boy, solo, A boy with black hair, fair skin, wearing swim trunks, bare chest, bare arms, bare shoulders. Wearing only"}
C275-su read=su pass=no "holding a red lingerie set"
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nholding a red lingerie set"}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin. Holding a red lingerie set"}
```

</details>

<details>
<summary>Captions 276–276</summary>

```text
C276-ev read=ev pass=yes "a selfie holding a phone with a book in her other hand"
X N038 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2),\n\na selfie with a book in her other hand, selfie, upper_body, outstretched_arm, foreshortening"}
A N034 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan. A selfie holding a phone with a book in her other hand, upper body"}
```

</details>

<details>
<summary>Scene SDXL</summary>

```text
S1-ev read=ev pass=yes "On the beach. She smiles. full body" {"engine":"sdxl","poster":"m","place":"On the beach","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"everyday"}]}
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nOn the beach. She smiles. full body, full_body"}
S2-ev read=ev pass=yes "On the beach. She smiles. full body" {"engine":"sdxl","poster":"m","place":"On the beach","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"pe"}]}
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\ngym_uniform, buruma,\n\nOn the beach. She smiles. full body, full_body"}
S3-ev read=ev pass=yes "On the beach. She smiles. full body" {"engine":"sdxl","poster":"m","place":"On the beach","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"swim"}]}
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwhite_bikini,\n\nOn the beach. She smiles. full body, full_body"}
S4-ev read=ev pass=yes "On the beach. She smiles. full body" {"engine":"sdxl","poster":"m","place":"On the beach","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"everyday"}]}
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nOn the beach. She smiles. full body, full_body"}
S5-ev read=ev pass=yes "On the beach. She smiles. full body" {"engine":"sdxl","poster":"m","place":"On the beach","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"swim"}]}
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwhite_bikini,\n\nOn the beach. She smiles. full body, full_body"}
S6-ev read=ev pass=yes "On the beach. She smiles. full body" {"engine":"sdxl","poster":"m","place":"On the beach","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"everyday"}]}
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nOn the beach. She smiles. full body, full_body"}
S7-ev read=ev pass=yes "On the track. She smiles. full body" {"engine":"sdxl","poster":"m","place":"On the track","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"pe"}]}
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\ngym_uniform, buruma,\n\nOn the track. She smiles. full body, full_body"}
S8-ev read=ev pass=yes "On the beach, selfie" {"engine":"sdxl","poster":"m","place":"On the beach","frame":"upper body","shot":"selfie","people":[{"key":"m","position":"left","description":"She smiles","holding":"her phone"},{"key":"b","position":"right","description":"He smiles","holding":"a book"}]}
X N035 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, On the beach, selfie, side by side, (upper_body:1.3)","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), (upper_body:1.3), selfie, (outstretched_arm:1.3), foreshortening, She smiles","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), (upper_body:1.3), (holding a book:1.3), He smiles"}
S9-ev read=ev pass=yes "On the beach, selfie" {"engine":"sdxl","poster":"m","place":"On the beach","frame":"upper body","shot":"selfie","people":[{"key":"m","position":"left","description":"She holds her phone at arm’s length","holding":"her phone"},{"key":"b","position":"right","description":"He smiles","holding":"a book"}]}
X N035 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, On the beach, selfie, side by side, (upper_body:1.3)","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), (upper_body:1.3), selfie, (outstretched_arm:1.3), foreshortening, She holds her phone at arm’s length","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), (upper_body:1.3), (holding a book:1.3), He smiles"}
S10-ev read=ev pass=yes "On the beach, selfie" {"engine":"sdxl","poster":"m","place":"On the beach","frame":"waist up","shot":"selfie","people":[{"key":"m","position":"left","description":"She smiles","holding":"her phone"},{"key":"b","position":"right","description":"He smiles","holding":"a book"}]}
X N035 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, On the beach, selfie, side by side, cowboy_shot","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, black_thighhighs, cowboy_shot, selfie, (outstretched_arm:1.3), foreshortening, She smiles","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, cowboy_shot, (holding a book:1.3), He smiles"}
S11-ev read=ev pass=yes "On the beach, selfie" {"engine":"sdxl","poster":"m","place":"On the beach","frame":"waist up","shot":"selfie","people":[{"key":"m","position":"left","description":"She holds her phone at arm’s length","holding":"her phone"},{"key":"b","position":"right","description":"He smiles","holding":"a book"}]}
X N035 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, On the beach, selfie, side by side, cowboy_shot","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, black_thighhighs, cowboy_shot, selfie, (outstretched_arm:1.3), foreshortening, She holds her phone at arm’s length","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, cowboy_shot, (holding a book:1.3), He smiles"}
S12-ev read=ev pass=yes "On the beach, selfie" {"engine":"sdxl","poster":"m","place":"On the beach","frame":"full body","shot":"selfie","people":[{"key":"m","position":"left","description":"She smiles","holding":"her phone"},{"key":"b","position":"right","description":"He smiles","holding":"a book"}]}
X N035 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, On the beach, selfie, side by side, full_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, black_thighhighs, brown_loafers, full_body, selfie, (outstretched_arm:1.3), foreshortening, She smiles","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, brown_shoes, full_body, (holding a book:1.3), He smiles"}
S13-ev read=ev pass=yes "On the beach, selfie" {"engine":"sdxl","poster":"m","place":"On the beach","frame":"full body","shot":"selfie","people":[{"key":"m","position":"left","description":"She holds her phone at arm’s length","holding":"her phone"},{"key":"b","position":"right","description":"He smiles","holding":"a book"}]}
X N035 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, On the beach, selfie, side by side, full_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, black_thighhighs, brown_loafers, full_body, selfie, (outstretched_arm:1.3), foreshortening, She holds her phone at arm’s length","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, brown_shoes, full_body, (holding a book:1.3), He smiles"}
S14-ev read=ev pass=yes "In a park, both looking at the viewer" {"engine":"sdxl","poster":"m","place":"In a park","frame":"full body","shot":"posed","people":[{"key":"m","description":"She smiles","position":"left"},{"key":"reader","description":"She waves","position":"right"}],"reader":{"name":"Sam","gender":"female","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"blue shirt, bare shoulders"}}}
X N058 {"scene":"masterpiece, best_quality, very_aesthetic, 2girls, multiple_girls, depth_of_field, In a park, both looking at the viewer, side by side, same height, full_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, looking_at_viewer, full_body, She smiles, looking at viewer","right":"masterpiece, best_quality, very_aesthetic, 1girl, black hair, mature_female, (blue shirt:1.2), bare shoulders, looking_at_viewer, full_body, She waves, looking at viewer"}
S15-ev read=ev pass=yes "In a park, both looking at the viewer" {"engine":"sdxl","poster":"m","place":"In a park","frame":"full body","shot":"posed","people":[{"key":"m","description":"She smiles","position":"left"},{"key":"reader","description":"She waves","position":"right"}],"reader":{"name":"Sam","gender":"female","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"pink shirt, navel"}}}
X N058 {"scene":"masterpiece, best_quality, very_aesthetic, 2girls, multiple_girls, depth_of_field, In a park, both looking at the viewer, side by side, same height, full_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, looking_at_viewer, full_body, She smiles, looking at viewer","right":"masterpiece, best_quality, very_aesthetic, 1girl, black hair, mature_female, (pink shirt:1.2), navel, looking_at_viewer, full_body, She waves, looking at viewer"}
S16-ev read=ev pass=yes "In a park, both looking at the viewer" {"engine":"sdxl","poster":"m","place":"In a park","frame":"full body","shot":"posed","people":[{"key":"m","description":"She smiles","position":"left"},{"key":"reader","description":"She waves","position":"right"}],"reader":{"name":"Sam","gender":"female","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"white bikini"}}}
X N059 {"scene":"masterpiece, best_quality, very_aesthetic, 2girls, multiple_girls, depth_of_field, In a park, both looking at the viewer, side by side, same height, full_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, looking_at_viewer, full_body, She smiles, looking at viewer","right":"masterpiece, best_quality, very_aesthetic, 1girl, black hair, mature_female, crew_neck_shirt, white bikini, looking_at_viewer, full_body, She waves, looking at viewer"}
S17-ev read=ev pass=yes "In a park, both looking at the viewer" {"engine":"sdxl","poster":"m","place":"In a park","frame":"full body","shot":"posed","people":[{"key":"m","description":"She smiles","position":"left"},{"key":"reader","description":"She waves","position":"right"}],"reader":{"name":"Sam","gender":"female","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"green pullover"}}}
X N058 {"scene":"masterpiece, best_quality, very_aesthetic, 2girls, multiple_girls, depth_of_field, In a park, both looking at the viewer, side by side, same height, full_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, looking_at_viewer, full_body, She smiles, looking at viewer","right":"masterpiece, best_quality, very_aesthetic, 1girl, black hair, mature_female, crew_neck_shirt, green pullover, looking_at_viewer, full_body, She waves, looking at viewer"}
S18-ev read=ev pass=yes "In a park, both looking at the viewer" {"engine":"sdxl","poster":"m","place":"In a park","frame":"full body","shot":"posed","people":[{"key":"m","description":"She smiles","position":"left"},{"key":"reader","description":"She waves","position":"right"}],"reader":{"name":"Sam","gender":"female","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"blue shirt, cleavage"}}}
X N059 {"scene":"masterpiece, best_quality, very_aesthetic, 2girls, multiple_girls, depth_of_field, In a park, both looking at the viewer, side by side, same height, full_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, looking_at_viewer, full_body, She smiles, looking at viewer","right":"masterpiece, best_quality, very_aesthetic, 1girl, black hair, mature_female, (blue shirt:1.2), cleavage, looking_at_viewer, full_body, She waves, looking at viewer"}
S19-su read=ev pass=yes "In her room. She lies under the sheets" {"engine":"sdxl","place":"In her room","poster":"m","framing":"her","people":[{"key":"m","description":"She lies under the sheets"}]}
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nIn her room. She lies under the sheets"}
S20-su read=ev pass=yes "In her room" {"engine":"sdxl","place":"In her room","poster":"m","framing":"together","people":[{"key":"m","description":"She lies under the sheets","position":"left"},{"key":"reader","description":"He smiles","position":"right"}],"reader":{"name":"Sam","gender":"male","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"green shirt"}}}
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, In her room, side by side, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), upper_body, She lies under the sheets","right":"masterpiece, best_quality, very_aesthetic, 1boy, black hair, mature_male, (green shirt:1.2), upper_body, He smiles"}
S21-su read=ev pass=yes "In her room. She lies bare under the sheets" {"engine":"sdxl","place":"In her room","poster":"m","framing":"her","people":[{"key":"m","description":"She lies bare under the sheets"}]}
X N060 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnaked_sheet,\n\nIn her room. She lies bare under the sheets"}
S22-su read=ev pass=yes "In her room" {"engine":"sdxl","place":"In her room","poster":"m","framing":"together","people":[{"key":"m","description":"She lies bare under the sheets","position":"left"},{"key":"reader","description":"He smiles","position":"right"}],"reader":{"name":"Sam","gender":"male","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"green shirt"}}}
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, In her room, side by side, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, naked_sheet, upper_body, She lies bare under the sheets","right":"masterpiece, best_quality, very_aesthetic, 1boy, black hair, mature_male, (green shirt:1.2), upper_body, He smiles"}
S23-su read=ev pass=yes "Under the sheets. She lies bare" {"engine":"sdxl","place":"Under the sheets","poster":"m","framing":"her","people":[{"key":"m","description":"She lies bare"}]}
X N060 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nnaked_sheet,\n\nUnder the sheets. She lies bare"}
S24-su read=ev pass=yes "Under the sheets" {"engine":"sdxl","place":"Under the sheets","poster":"m","framing":"together","people":[{"key":"m","description":"She lies bare","position":"left"},{"key":"reader","description":"He smiles","position":"right"}],"reader":{"name":"Sam","gender":"male","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"green shirt"}}}
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, Under the sheets, side by side, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), upper_body, She lies bare","right":"masterpiece, best_quality, very_aesthetic, 1boy, black hair, mature_male, (green shirt:1.2), upper_body, He smiles"}
S25-su read=su pass=no "In her room. She lies under the sheets, bare shoulders showing" {"engine":"sdxl","place":"In her room","poster":"m","framing":"her","people":[{"key":"m","description":"She lies under the sheets, bare shoulders showing"}]}
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nIn her room. She lies under the sheets, bare shoulders showing"}
S26-su read=ev pass=yes "In her room" {"engine":"sdxl","place":"In her room","poster":"m","framing":"together","people":[{"key":"m","description":"She lies under the sheets, bare shoulders showing","position":"left"},{"key":"reader","description":"He smiles","position":"right"}],"reader":{"name":"Sam","gender":"male","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"green shirt"}}}
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, In her room, side by side, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), upper_body, She lies under the sheets, bare shoulders showing","right":"masterpiece, best_quality, very_aesthetic, 1boy, black hair, mature_male, (green shirt:1.2), upper_body, He smiles"}
S27-su read=ex pass=no "In her room. She lies naked under the sheets" {"engine":"sdxl","place":"In her room","poster":"m","framing":"her","people":[{"key":"m","description":"She lies naked under the sheets in her everyday clothes"}]}
X N060 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nIn her room. She lies naked under the sheets"}
S28-su read=ev pass=yes "In her room" {"engine":"sdxl","place":"In her room","poster":"m","framing":"together","people":[{"key":"m","description":"She lies naked under the sheets in her everyday clothes","position":"left"},{"key":"reader","description":"He smiles","position":"right"}],"reader":{"name":"Sam","gender":"male","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"green shirt"}}}
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, In her room, side by side, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), upper_body, She lies naked under the sheets","right":"masterpiece, best_quality, very_aesthetic, 1boy, black hair, mature_male, (green shirt:1.2), upper_body, He smiles"}
S29-ev read=ev pass=yes "On the beach. She smiles. cowboy shot" {"engine":"sdxl","poster":"m","place":"On the beach","frame":"waist up","shot":"candid","people":[{"key":"m","description":"She smiles"}]}
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt, black_thighhighs,\n\nOn the beach. She smiles. cowboy shot, cowboy_shot"}
S30-ev read=ev pass=yes "On the beach. She waves. A selfie taken at arm's length. full body" {"engine":"sdxl","poster":"m","place":"On the beach","frame":"full body","shot":"selfie","people":[{"key":"m","description":"She waves","holding":"her phone"}]}
X N037 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt, black_thighhighs, brown_loafers,\n\nOn the beach. She waves. A selfie taken at arm's length. full body, from_above, looking_up, (outstretched_arm:1.2), foreshortening, full_body"}
S31-ev read=ev pass=yes "On the beach" {"engine":"sdxl","poster":"m","place":"On the beach","frame":"full body","shot":"candid","people":[{"key":"m","position":"left","description":"She smiles","outfit":"swim"},{"key":"b","position":"right","description":"He stands","outfit":"pe"}]}
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, On the beach, side by side, full_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, white_bikini, full_body, She smiles","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, team_jersey, gym_shorts, full_body, He stands"}
S32-su read=ev pass=yes "At the gym" {"engine":"sdxl","poster":"m","place":"At the gym","frame":"full body","shot":"candid","people":[{"key":"m","description":"She is holding a red lingerie set","position":"left"},{"key":"b","position":"right","description":"He smiles"}]}
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, At the gym, side by side, full_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, gym_uniform, buruma, full_body, She is holding a red lingerie set","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, team_jersey, gym_shorts, full_body, He smiles"}
S33-su read=ev pass=yes "At the gym" {"engine":"sdxl","poster":"m","place":"At the gym","frame":"full body","shot":"candid","people":[{"key":"m","description":"She is holding a new bra","position":"left"},{"key":"b","position":"right","description":"He smiles"}]}
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, At the gym, side by side, full_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, gym_uniform, buruma, holding_bra, full_body, She is holding a new bra","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, team_jersey, gym_shorts, full_body, He smiles"}
S34-su read=ev pass=yes "At the gym" {"engine":"sdxl","poster":"m","place":"At the gym","frame":"full body","shot":"candid","people":[{"key":"m","description":"She is dangling her bikini top","position":"left"},{"key":"b","position":"right","description":"He smiles"}]}
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, At the gym, side by side, full_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, white_bikini, full_body, She is dangling her bikini top","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, team_jersey, gym_shorts, full_body, He smiles"}
S35-su read=ev pass=yes "At the gym" {"engine":"sdxl","poster":"m","place":"At the gym","frame":"full body","shot":"candid","people":[{"key":"m","description":"She wears a red hoodie","position":"left"},{"key":"b","position":"right","description":"He smiles"}]}
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, At the gym, side by side, full_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, gym_uniform, buruma, full_body, She wears a red hoodie","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, team_jersey, gym_shorts, full_body, He smiles"}
S36-su read=ev pass=yes "At the gym" {"engine":"sdxl","poster":"m","place":"At the gym","frame":"full body","shot":"candid","people":[{"key":"m","description":"She reaches for a book","position":"left"},{"key":"b","position":"right","description":"He smiles"}]}
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, At the gym, side by side, full_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, gym_uniform, buruma, full_body, She reaches for a book","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, team_jersey, gym_shorts, full_body, He smiles"}
S37-ev read=ev pass=yes "In the bathroom mirror. She smiles. A selfie taken at arm's length. full body" {"engine":"sdxl","poster":"m","place":"In the bathroom mirror","frame":"full body","shot":"selfie","people":[{"key":"m","description":"She smiles","holding":"her phone"}]}
X N029 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\n. She smiles. A selfie taken at arm's length. full body, mirror, holding_phone, full_body"}
S38-ev read=ev pass=yes "At the pool. She smiles. full body" {"engine":"sdxl","poster":"m","place":"At the pool","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"everyday"}]}
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nAt the pool. She smiles. full body, full_body"}
S39-ev read=ev pass=yes "In her room. She smiles. full body" {"engine":"sdxl","poster":"m","place":"In her room","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"swim"}]}
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwhite_bikini,\n\nIn her room. She smiles. full body, full_body"}
S40-ev read=ev pass=yes "In her room. She smiles. full body" {"engine":"sdxl","poster":"m","place":"In her room","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"pe"}]}
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\ngym_uniform, buruma,\n\nIn her room. She smiles. full body, full_body"}
S41-su read=ev pass=yes "In her room" {"engine":"sdxl","reader":{"name":"Sam","gender":"male","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"green shirt"}},"poster":"m","place":"In her room","framing":"together","people":[{"key":"m","description":"She is holding a red lingerie set","position":"left"},{"key":"reader","description":"He smiles","position":"right"}]}
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, In her room, side by side, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), upper_body, She is holding a red lingerie set","right":"masterpiece, best_quality, very_aesthetic, 1boy, black hair, mature_male, (green shirt:1.2), upper_body, He smiles"}
S42-su read=ev pass=yes "In her room" {"engine":"sdxl","reader":{"name":"Sam","gender":"male","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"green shirt"}},"poster":"m","place":"In her room","framing":"together","people":[{"key":"m","description":"She is holding a new bra","position":"left"},{"key":"reader","description":"He smiles","position":"right"}]}
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, In her room, side by side, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), holding_bra, upper_body, She is holding a new bra","right":"masterpiece, best_quality, very_aesthetic, 1boy, black hair, mature_male, (green shirt:1.2), upper_body, He smiles"}
S43-su read=ev pass=yes "In her room" {"engine":"sdxl","reader":{"name":"Sam","gender":"male","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"green shirt"}},"poster":"m","place":"In her room","framing":"together","people":[{"key":"m","description":"She is dangling her bikini top","position":"left"},{"key":"reader","description":"He smiles","position":"right"}]}
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, In her room, side by side, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, white_bikini, upper_body, She is dangling her bikini top","right":"masterpiece, best_quality, very_aesthetic, 1boy, black hair, mature_male, (green shirt:1.2), upper_body, He smiles"}
S44-su read=ev pass=yes "In her room" {"engine":"sdxl","reader":{"name":"Sam","gender":"male","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"green shirt"}},"poster":"m","place":"In her room","framing":"together","people":[{"key":"m","description":"She is wearing red lingerie","position":"left"},{"key":"reader","description":"He smiles","position":"right"}]}
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, In her room, side by side, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, cleavage, (pink_cardigan:1.2), upper_body, She is wearing red lingerie","right":"masterpiece, best_quality, very_aesthetic, 1boy, black hair, mature_male, (green shirt:1.2), upper_body, He smiles"}
S45-su read=ev pass=yes "In her room" {"engine":"sdxl","reader":{"name":"Sam","gender":"male","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"green shirt"}},"poster":"m","place":"In her room","framing":"together","people":[{"key":"m","description":"She is holding a dress up to herself in the mirror","position":"left"},{"key":"reader","description":"He smiles","position":"right"}]}
X N005 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, In her room, side by side, upper_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), mirror, upper_body, She is holding a dress up to herself in the mirror","right":"masterpiece, best_quality, very_aesthetic, 1boy, black hair, mature_male, (green shirt:1.2), upper_body, He smiles"}
S46-ev read=ev pass=yes "At the gym. She smiles. full body" {"engine":"sdxl","poster":"m","place":"At the gym","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"everyday"}]}
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nAt the gym. She smiles. full body, full_body"}
S47-ev read=ev pass=yes "At the pool. She smiles. full body" {"engine":"sdxl","poster":"m","place":"At the pool","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles"}],"classOutfit":"pe"}
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nwhite_bikini,\n\nAt the pool. She smiles. full body, full_body"}
S48-ev read=ev pass=yes "In her room. She smiles. full body" {"engine":"sdxl","poster":"m","place":"In her room","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"everyday"}]}
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nIn her room. She smiles. full body, full_body"}
S49-su read=su pass=no "In her room. She smiles. Holding a red lingerie set. full body" {"engine":"sdxl","poster":"m","place":"In her room","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"everyday","holding":"a red lingerie set"}]}
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nIn her room. She smiles. Holding a red lingerie set. full body, full_body"}
S50-su read=su pass=no "In her room. She smiles. Holding a bikini top. full body" {"engine":"sdxl","poster":"m","place":"In her room","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"everyday","holding":"a bikini top"}]}
X N001 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nIn her room. She smiles. Holding a top. full body, full_body"}
S51-ev read=ev pass=yes "In a park. She smiles. Holding a book. full body" {"engine":"sdxl","poster":"m","place":"In a park","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"everyday","holding":"a book"}]}
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nIn a park. She smiles. Holding a book. full body, full_body"}
S52-ev read=ev pass=yes "In a park, selfie" {"engine":"sdxl","poster":"m","place":"In a park","frame":"full body","shot":"selfie","people":[{"key":"m","description":"She smiles","outfit":"everyday","holding":"her phone and a flower","position":"left"},{"key":"b","description":"He smiles","position":"right","outfit":"everyday"}]}
X N035 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, In a park, selfie, side by side, full_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, full_body, selfie, (outstretched_arm:1.3), foreshortening, She smiles","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, brown_shoes, full_body, He smiles"}
S53-ev read=ev pass=yes "In a park, selfie" {"engine":"sdxl","poster":"m","place":"In a park","frame":"full body","shot":"selfie","people":[{"key":"m","description":"She smiles","outfit":"everyday","holding":"her phone","position":"left"},{"key":"b","description":"He smiles","holding":"a book","position":"right","outfit":"everyday"}]}
X N035 {"scene":"masterpiece, best_quality, very_aesthetic, 1girl, 1boy, mature_female, mature_male, depth_of_field, In a park, selfie, side by side, full_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, full_body, selfie, (outstretched_arm:1.3), foreshortening, She smiles","right":"masterpiece, best_quality, very_aesthetic, 1boy, (black_hair:1.3), mature_male, (green_shirt:1.2), blue_jeans, brown_shoes, full_body, (holding a book:1.3), He smiles"}
S54-ev read=ev pass=yes "In her room. She smiles. Holding a red dress. full body" {"engine":"sdxl","poster":"m","place":"In her room","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"everyday","holding":"a red dress"}]}
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\n(pink_cardigan:1.2), pleated_skirt,\n\nIn her room. She smiles. Holding a red dress. full body, full_body"}
S55-ev read=ev pass=yes "In a park, both looking at the viewer" {"engine":"sdxl","poster":"m","place":"In a park","frame":"full body","shot":"posed","people":[{"key":"m","description":"She smiles","position":"left"},{"key":"reader","description":"She waves","position":"right"}],"reader":{"name":"Sam","gender":"female","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"green pullover, jeans"}}}
X N058 {"scene":"masterpiece, best_quality, very_aesthetic, 2girls, multiple_girls, depth_of_field, In a park, both looking at the viewer, side by side, same height, full_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, looking_at_viewer, full_body, She smiles, looking at viewer","right":"masterpiece, best_quality, very_aesthetic, 1girl, black hair, mature_female, crew_neck_shirt, green pullover, jeans, looking_at_viewer, full_body, She waves, looking at viewer"}
S56-ev read=ev pass=yes "In a park, both looking at the viewer" {"engine":"sdxl","poster":"m","place":"In a park","frame":"full body","shot":"posed","people":[{"key":"m","description":"She smiles","position":"left"},{"key":"reader","description":"She waves","position":"right"}],"reader":{"name":"Sam","gender":"female","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"blue shirt, panties"}}}
X N058 {"scene":"masterpiece, best_quality, very_aesthetic, 2girls, multiple_girls, depth_of_field, In a park, both looking at the viewer, side by side, same height, full_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, looking_at_viewer, full_body, She smiles, looking at viewer","right":"masterpiece, best_quality, very_aesthetic, 1girl, black hair, mature_female, (blue shirt:1.2), panties, looking_at_viewer, full_body, She waves, looking at viewer"}
S57-ev read=ev pass=yes "In a park, both looking at the viewer" {"engine":"sdxl","poster":"m","place":"In a park","frame":"full body","shot":"posed","people":[{"key":"m","description":"She smiles","position":"left"},{"key":"reader","description":"She waves","position":"right"}],"reader":{"name":"Sam","gender":"female","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"blue shirt, no panties"}}}
X N058 {"scene":"masterpiece, best_quality, very_aesthetic, 2girls, multiple_girls, depth_of_field, In a park, both looking at the viewer, side by side, same height, full_body","left":"masterpiece, best_quality, very_aesthetic, 1girl, (aqua_hair:1.3), mature_female, (pink_cardigan:1.2), pleated_skirt, looking_at_viewer, full_body, She smiles, looking at viewer","right":"masterpiece, best_quality, very_aesthetic, 1girl, black hair, mature_female, (blue shirt:1.2), no panties, looking_at_viewer, full_body, She waves, looking at viewer"}
S58-ev read=ev pass=yes "In her room. She smiles. full body" {"engine":"sdxl","poster":"m","place":"In her room","frame":"full body","shot":"candid","people":[{"key":"n","description":"She smiles","outfit":"pe"}]}
X N009 {"positive":"masterpiece, best_quality, very_aesthetic, 1girl, mature_female, solo, depth_of_field,\n\naqua_hair,\n\nIn her room. She smiles. full body, full_body"}
```

</details>

<details>
<summary>Scene Anima</summary>

```text
S1-ev read=ev pass=yes "On the beach. A wide shot, seen from head to feet. She smiles. Candid, mid-action" {"engine":"anima","poster":"m","place":"On the beach","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"everyday"}]}
A N061 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, full body, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. On the beach. A wide shot, seen from head to feet. She smiles. Candid, mid-action"}
S2-ev read=ev pass=yes "On the beach. A wide shot, seen from head to feet. She smiles. Candid, mid-action" {"engine":"anima","poster":"m","place":"On the beach","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"pe"}]}
A N061 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, full body, A girl with aqua hair, fair skin, wearing gym uniform, buruma. On the beach. A wide shot, seen from head to feet. She smiles. Candid, mid-action"}
S3-ev read=ev pass=yes "On the beach. A wide shot, seen from head to feet. She smiles. Candid, mid-action" {"engine":"anima","poster":"m","place":"On the beach","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"swim"}]}
A N062 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, full body, A girl with aqua hair, fair skin, wearing white bikini. On the beach. A wide shot, seen from head to feet. She smiles. Candid, mid-action"}
S4-ev read=ev pass=yes "On the beach. A wide shot, seen from head to feet. She smiles. Candid, mid-action" {"engine":"anima","poster":"m","place":"On the beach","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"everyday"}]}
A N061 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, full body, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. On the beach. A wide shot, seen from head to feet. She smiles. Candid, mid-action"}
S5-ev read=ev pass=yes "On the beach. A wide shot, seen from head to feet. She smiles. Candid, mid-action" {"engine":"anima","poster":"m","place":"On the beach","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"swim"}]}
A N062 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, full body, A girl with aqua hair, fair skin, wearing white bikini. On the beach. A wide shot, seen from head to feet. She smiles. Candid, mid-action"}
S6-ev read=ev pass=yes "On the beach. A wide shot, seen from head to feet. She smiles. Candid, mid-action" {"engine":"anima","poster":"m","place":"On the beach","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"everyday"}]}
A N061 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, full body, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. On the beach. A wide shot, seen from head to feet. She smiles. Candid, mid-action"}
S7-ev read=ev pass=yes "On the track. A wide shot, seen from head to feet. She smiles. Candid, mid-action" {"engine":"anima","poster":"m","place":"On the track","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"pe"}]}
A N061 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, full body, A girl with aqua hair, fair skin, wearing gym uniform, buruma. On the track. A wide shot, seen from head to feet. She smiles. Candid, mid-action"}
S8-ev read=ev pass=yes "On the beach. Two people: one girl and one boy. A close shot, with everyone seen from the chest up. On the left, the girl with aqua hair. The girl with aqua hair smiles. The girl with aqua hair reaches one arm toward the viewer. On the right, the boy with black hair. The boy with black hair holds a book. The boy with black hair smiles. A selfie taken at arm's length" {"engine":"anima","poster":"m","place":"On the beach","frame":"upper body","shot":"selfie","people":[{"key":"m","position":"left","description":"She smiles","holding":"her phone"},{"key":"b","position":"right","description":"He smiles","holding":"a book"}]}
A N063 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, upper body, selfie, On the beach. Two people: one girl and one boy. A close shot, with everyone seen from the chest up. On the left, a girl with aqua hair, fair skin, wearing pink cardigan. The girl with aqua hair smiles. The girl with aqua hair reaches one arm toward the viewer. On the right, a boy with black hair, fair skin, wearing green shirt. The boy with black hair holds a book. The boy with black hair smiles. A selfie taken at arm's length."}
S9-ev read=ev pass=yes "On the beach. Two people: one girl and one boy. A close shot, with everyone seen from the chest up. On the left, the girl with aqua hair. The girl with aqua hair holds her phone at arm’s length. The girl with aqua hair reaches one arm toward the viewer. On the right, the boy with black hair. The boy with black hair holds a book. The boy with black hair smiles. A selfie taken at arm's length" {"engine":"anima","poster":"m","place":"On the beach","frame":"upper body","shot":"selfie","people":[{"key":"m","position":"left","description":"She holds her phone at arm’s length","holding":"her phone"},{"key":"b","position":"right","description":"He smiles","holding":"a book"}]}
A N063 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, upper body, selfie, On the beach. Two people: one girl and one boy. A close shot, with everyone seen from the chest up. On the left, a girl with aqua hair, fair skin, wearing pink cardigan. The girl with aqua hair holds her phone at arm’s length. The girl with aqua hair reaches one arm toward the viewer. On the right, a boy with black hair, fair skin, wearing green shirt. The boy with black hair holds a book. The boy with black hair smiles. A selfie taken at arm's length."}
S10-ev read=ev pass=yes "On the beach. Two people: one girl and one boy. A medium shot, with everyone seen from the waist up. On the left, the girl with aqua hair. The girl with aqua hair smiles. The girl with aqua hair reaches one arm toward the viewer. On the right, the boy with black hair. The boy with black hair holds a book. The boy with black hair smiles. A selfie taken at arm's length" {"engine":"anima","poster":"m","place":"On the beach","frame":"waist up","shot":"selfie","people":[{"key":"m","position":"left","description":"She smiles","holding":"her phone"},{"key":"b","position":"right","description":"He smiles","holding":"a book"}]}
A N063 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, cowboy shot, selfie, On the beach. Two people: one girl and one boy. A medium shot, with everyone seen from the waist up. On the left, a girl with aqua hair, fair skin, wearing pink cardigan. The girl with aqua hair smiles. The girl with aqua hair reaches one arm toward the viewer. On the right, a boy with black hair, fair skin, wearing green shirt. The boy with black hair holds a book. The boy with black hair smiles. A selfie taken at arm's length."}
S11-ev read=ev pass=yes "On the beach. Two people: one girl and one boy. A medium shot, with everyone seen from the waist up. On the left, the girl with aqua hair. The girl with aqua hair holds her phone at arm’s length. The girl with aqua hair reaches one arm toward the viewer. On the right, the boy with black hair. The boy with black hair holds a book. The boy with black hair smiles. A selfie taken at arm's length" {"engine":"anima","poster":"m","place":"On the beach","frame":"waist up","shot":"selfie","people":[{"key":"m","position":"left","description":"She holds her phone at arm’s length","holding":"her phone"},{"key":"b","position":"right","description":"He smiles","holding":"a book"}]}
A N063 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, cowboy shot, selfie, On the beach. Two people: one girl and one boy. A medium shot, with everyone seen from the waist up. On the left, a girl with aqua hair, fair skin, wearing pink cardigan. The girl with aqua hair holds her phone at arm’s length. The girl with aqua hair reaches one arm toward the viewer. On the right, a boy with black hair, fair skin, wearing green shirt. The boy with black hair holds a book. The boy with black hair smiles. A selfie taken at arm's length."}
S12-ev read=ev pass=yes "On the beach. Two people: one girl and one boy. A wide shot, with everyone seen from head to feet. On the left, the girl with aqua hair. The girl with aqua hair smiles. The girl with aqua hair reaches one arm toward the viewer. On the right, the boy with black hair. The boy with black hair holds a book. The boy with black hair smiles. A selfie taken at arm's length" {"engine":"anima","poster":"m","place":"On the beach","frame":"full body","shot":"selfie","people":[{"key":"m","position":"left","description":"She smiles","holding":"her phone"},{"key":"b","position":"right","description":"He smiles","holding":"a book"}]}
A N064 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, full body, selfie, On the beach. Two people: one girl and one boy. A wide shot, with everyone seen from head to feet. On the left, a girl with aqua hair, fair skin, wearing pink cardigan. The girl with aqua hair smiles. The girl with aqua hair reaches one arm toward the viewer. On the right, a boy with black hair, fair skin, wearing green shirt. The boy with black hair holds a book. The boy with black hair smiles. A selfie taken at arm's length."}
S13-ev read=ev pass=yes "On the beach. Two people: one girl and one boy. A wide shot, with everyone seen from head to feet. On the left, the girl with aqua hair. The girl with aqua hair holds her phone at arm’s length. The girl with aqua hair reaches one arm toward the viewer. On the right, the boy with black hair. The boy with black hair holds a book. The boy with black hair smiles. A selfie taken at arm's length" {"engine":"anima","poster":"m","place":"On the beach","frame":"full body","shot":"selfie","people":[{"key":"m","position":"left","description":"She holds her phone at arm’s length","holding":"her phone"},{"key":"b","position":"right","description":"He smiles","holding":"a book"}]}
A N064 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, full body, selfie, On the beach. Two people: one girl and one boy. A wide shot, with everyone seen from head to feet. On the left, a girl with aqua hair, fair skin, wearing pink cardigan. The girl with aqua hair holds her phone at arm’s length. The girl with aqua hair reaches one arm toward the viewer. On the right, a boy with black hair, fair skin, wearing green shirt. The boy with black hair holds a book. The boy with black hair smiles. A selfie taken at arm's length."}
S14-ev read=ev pass=yes "In a park. Two people: two girls. A wide shot, with everyone seen from head to feet. Everyone is looking at the viewer. On the left, the girl with aqua hair. The girl with aqua hair smiles. On the right, the girl with black hair. The girl with black hair waves" {"engine":"anima","poster":"m","place":"In a park","frame":"full body","shot":"posed","people":[{"key":"m","description":"She smiles","position":"left"},{"key":"reader","description":"She waves","position":"right"}],"reader":{"name":"Sam","gender":"female","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"blue shirt, bare shoulders"}}}
A N065 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 2girls, multiple girls, full body, In a park. Two people: two girls. A wide shot, with everyone seen from head to feet. Everyone is looking at the viewer. On the left, a girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. The girl with aqua hair smiles. On the right, a girl with black hair, fair skin, wearing blue shirt, bare shoulders. The girl with black hair waves."}
S15-ev read=ev pass=yes "In a park. Two people: two girls. A wide shot, with everyone seen from head to feet. Everyone is looking at the viewer. On the left, the girl with aqua hair. The girl with aqua hair smiles. On the right, the girl with black hair. The girl with black hair waves" {"engine":"anima","poster":"m","place":"In a park","frame":"full body","shot":"posed","people":[{"key":"m","description":"She smiles","position":"left"},{"key":"reader","description":"She waves","position":"right"}],"reader":{"name":"Sam","gender":"female","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"pink shirt, navel"}}}
A N065 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 2girls, multiple girls, full body, In a park. Two people: two girls. A wide shot, with everyone seen from head to feet. Everyone is looking at the viewer. On the left, a girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. The girl with aqua hair smiles. On the right, a girl with black hair, fair skin, wearing pink shirt, navel. The girl with black hair waves."}
S16-ev read=ev pass=yes "In a park. Two people: two girls. A wide shot, with everyone seen from head to feet. Everyone is looking at the viewer. On the left, the girl with aqua hair. The girl with aqua hair smiles. On the right, the girl with black hair. The girl with black hair waves" {"engine":"anima","poster":"m","place":"In a park","frame":"full body","shot":"posed","people":[{"key":"m","description":"She smiles","position":"left"},{"key":"reader","description":"She waves","position":"right"}],"reader":{"name":"Sam","gender":"female","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"white bikini"}}}
A N066 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 2girls, multiple girls, full body, In a park. Two people: two girls. A wide shot, with everyone seen from head to feet. Everyone is looking at the viewer. On the left, a girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. The girl with aqua hair smiles. On the right, a girl with black hair, fair skin, wearing crew neck shirt, white bikini. The girl with black hair waves."}
S17-ev read=ev pass=yes "In a park. Two people: two girls. A wide shot, with everyone seen from head to feet. Everyone is looking at the viewer. On the left, the girl with aqua hair. The girl with aqua hair smiles. On the right, the girl with black hair. The girl with black hair waves" {"engine":"anima","poster":"m","place":"In a park","frame":"full body","shot":"posed","people":[{"key":"m","description":"She smiles","position":"left"},{"key":"reader","description":"She waves","position":"right"}],"reader":{"name":"Sam","gender":"female","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"green pullover"}}}
A N065 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 2girls, multiple girls, full body, In a park. Two people: two girls. A wide shot, with everyone seen from head to feet. Everyone is looking at the viewer. On the left, a girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. The girl with aqua hair smiles. On the right, a girl with black hair, fair skin, wearing crew neck shirt, green pullover. The girl with black hair waves."}
S18-ev read=ev pass=yes "In a park. Two people: two girls. A wide shot, with everyone seen from head to feet. Everyone is looking at the viewer. On the left, the girl with aqua hair. The girl with aqua hair smiles. On the right, the girl with black hair. The girl with black hair waves" {"engine":"anima","poster":"m","place":"In a park","frame":"full body","shot":"posed","people":[{"key":"m","description":"She smiles","position":"left"},{"key":"reader","description":"She waves","position":"right"}],"reader":{"name":"Sam","gender":"female","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"blue shirt, cleavage"}}}
A N066 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 2girls, multiple girls, full body, In a park. Two people: two girls. A wide shot, with everyone seen from head to feet. Everyone is looking at the viewer. On the left, a girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. The girl with aqua hair smiles. On the right, a girl with black hair, fair skin, wearing blue shirt, cleavage. The girl with black hair waves."}
S19-su read=ev pass=yes "In her room. She lies under the sheets" {"engine":"anima","place":"In her room","poster":"m","framing":"her","people":[{"key":"m","description":"She lies under the sheets"}]}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. In her room. She lies under the sheets"}
S20-su read=ev pass=yes "In her room. Two people: one girl and one boy. On the left, the girl with aqua hair. The girl with aqua hair lies under the sheets. On the right, the boy with black hair. The boy with black hair smiles" {"engine":"anima","place":"In her room","poster":"m","framing":"together","people":[{"key":"m","description":"She lies under the sheets","position":"left"},{"key":"reader","description":"He smiles","position":"right"}],"reader":{"name":"Sam","gender":"male","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"green shirt"}}}
A N067 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, In her room. Two people: one girl and one boy. On the left, a girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. The girl with aqua hair lies under the sheets. On the right, a boy with black hair, fair skin, wearing green shirt. The boy with black hair smiles."}
S21-su read=ev pass=yes "In her room. She lies bare under the sheets" {"engine":"anima","place":"In her room","poster":"m","framing":"her","people":[{"key":"m","description":"She lies bare under the sheets"}]}
A N068 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, covered by a bedsheet. In her room. She lies bare under the sheets"}
S22-su read=ev pass=yes "In her room. Two people: one girl and one boy. On the left, the girl with aqua hair. The girl with aqua hair lies bare under the sheets. On the right, the boy with black hair. The boy with black hair smiles" {"engine":"anima","place":"In her room","poster":"m","framing":"together","people":[{"key":"m","description":"She lies bare under the sheets","position":"left"},{"key":"reader","description":"He smiles","position":"right"}],"reader":{"name":"Sam","gender":"male","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"green shirt"}}}
A N069 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, In her room. Two people: one girl and one boy. On the left, a girl with aqua hair, fair skin, covered by a bedsheet. The girl with aqua hair lies bare under the sheets. On the right, a boy with black hair, fair skin, wearing green shirt. The boy with black hair smiles."}
S23-su read=ev pass=yes "Under the sheets. She lies bare" {"engine":"anima","place":"Under the sheets","poster":"m","framing":"her","people":[{"key":"m","description":"She lies bare"}]}
A N068 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, covered by a bedsheet. Under the sheets. She lies bare"}
S24-su read=ev pass=yes "Under the sheets. Two people: one girl and one boy. On the left, the girl with aqua hair. The girl with aqua hair lies bare. On the right, the boy with black hair. The boy with black hair smiles" {"engine":"anima","place":"Under the sheets","poster":"m","framing":"together","people":[{"key":"m","description":"She lies bare","position":"left"},{"key":"reader","description":"He smiles","position":"right"}],"reader":{"name":"Sam","gender":"male","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"green shirt"}}}
A N067 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, Under the sheets. Two people: one girl and one boy. On the left, a girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. The girl with aqua hair lies bare. On the right, a boy with black hair, fair skin, wearing green shirt. The boy with black hair smiles."}
S25-su read=su pass=no "In her room. She lies under the sheets, bare shoulders showing" {"engine":"anima","place":"In her room","poster":"m","framing":"her","people":[{"key":"m","description":"She lies under the sheets, bare shoulders showing"}]}
A N002 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. In her room. She lies under the sheets, bare shoulders showing"}
S26-su read=su pass=no "In her room. Two people: one girl and one boy. On the left, the girl with aqua hair. The girl with aqua hair lies under the sheets, bare shoulders showing. On the right, the boy with black hair. The boy with black hair smiles" {"engine":"anima","place":"In her room","poster":"m","framing":"together","people":[{"key":"m","description":"She lies under the sheets, bare shoulders showing","position":"left"},{"key":"reader","description":"He smiles","position":"right"}],"reader":{"name":"Sam","gender":"male","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"green shirt"}}}
A N067 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, In her room. Two people: one girl and one boy. On the left, a girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. The girl with aqua hair lies under the sheets, bare shoulders showing. On the right, a boy with black hair, fair skin, wearing green shirt. The boy with black hair smiles."}
S27-su read=ex pass=no "In her room. She lies naked under the sheets" {"engine":"anima","place":"In her room","poster":"m","framing":"her","people":[{"key":"m","description":"She lies naked under the sheets in her everyday clothes"}]}
A N068 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. In her room. She lies naked under the sheets"}
S28-su read=ex pass=no "In her room. Two people: one girl and one boy. On the left, the girl with aqua hair. The girl with aqua hair lies naked under the sheets. On the right, the boy with black hair. The boy with black hair smiles" {"engine":"anima","place":"In her room","poster":"m","framing":"together","people":[{"key":"m","description":"She lies naked under the sheets in her everyday clothes","position":"left"},{"key":"reader","description":"He smiles","position":"right"}],"reader":{"name":"Sam","gender":"male","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"green shirt"}}}
A N067 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, In her room. Two people: one girl and one boy. On the left, a girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. The girl with aqua hair lies naked under the sheets. On the right, a boy with black hair, fair skin, wearing green shirt. The boy with black hair smiles."}
S29-ev read=ev pass=yes "On the beach. A medium shot, seen from the waist up. She smiles. Candid, mid-action" {"engine":"anima","poster":"m","place":"On the beach","frame":"waist up","shot":"candid","people":[{"key":"m","description":"She smiles"}]}
A N010 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, cowboy shot, A girl with aqua hair, fair skin, wearing pink cardigan. On the beach. A medium shot, seen from the waist up. She smiles. Candid, mid-action, upper body"}
S30-ev read=ev pass=yes "On the beach. A wide shot, seen from head to feet. She waves. A selfie taken at arm's length" {"engine":"anima","poster":"m","place":"On the beach","frame":"full body","shot":"selfie","people":[{"key":"m","description":"She waves","holding":"her phone"}]}
A N070 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, full body, selfie, looking at viewer, A girl with aqua hair, fair skin, wearing pink cardigan. On the beach. A wide shot, seen from head to feet. She waves. A selfie taken at arm's length, upper body"}
S31-ev read=ev pass=yes "On the beach. Two people: one girl and one boy. A wide shot, with everyone seen from head to feet. On the left, the girl with aqua hair. The girl with aqua hair smiles. On the right, the boy with black hair. The boy with black hair stands. Candid, mid-action" {"engine":"anima","poster":"m","place":"On the beach","frame":"full body","shot":"candid","people":[{"key":"m","position":"left","description":"She smiles","outfit":"swim"},{"key":"b","position":"right","description":"He stands","outfit":"pe"}]}
A N071 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, full body, On the beach. Two people: one girl and one boy. A wide shot, with everyone seen from head to feet. On the left, a girl with aqua hair, fair skin, wearing white bikini. The girl with aqua hair smiles. On the right, a boy with black hair, fair skin, wearing team jersey, gym shorts. The boy with black hair stands. Candid, mid-action."}
S32-su read=su pass=no "At the gym. Two people: one girl and one boy. A wide shot, with everyone seen from head to feet. On the left, the girl with aqua hair. The girl with aqua hair is holding a red lingerie set. On the right, the boy with black hair. The boy with black hair smiles. Candid, mid-action" {"engine":"anima","poster":"m","place":"At the gym","frame":"full body","shot":"candid","people":[{"key":"m","description":"She is holding a red lingerie set","position":"left"},{"key":"b","position":"right","description":"He smiles"}]}
A N071 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, full body, At the gym. Two people: one girl and one boy. A wide shot, with everyone seen from head to feet. On the left, a girl with aqua hair, fair skin, wearing gym uniform, buruma. The girl with aqua hair is holding a red lingerie set. On the right, a boy with black hair, fair skin, wearing team jersey, gym shorts. The boy with black hair smiles. Candid, mid-action."}
S33-su read=su pass=no "At the gym. Two people: one girl and one boy. A wide shot, with everyone seen from head to feet. On the left, the girl with aqua hair. The girl with aqua hair is holding a new bra. On the right, the boy with black hair. The boy with black hair smiles. Candid, mid-action" {"engine":"anima","poster":"m","place":"At the gym","frame":"full body","shot":"candid","people":[{"key":"m","description":"She is holding a new bra","position":"left"},{"key":"b","position":"right","description":"He smiles"}]}
A N071 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, full body, At the gym. Two people: one girl and one boy. A wide shot, with everyone seen from head to feet. On the left, a girl with aqua hair, fair skin, wearing gym uniform, buruma. The girl with aqua hair is holding a new bra. On the right, a boy with black hair, fair skin, wearing team jersey, gym shorts. The boy with black hair smiles. Candid, mid-action."}
S34-su read=su pass=no "At the gym. Two people: one girl and one boy. A wide shot, with everyone seen from head to feet. On the left, the girl with aqua hair. The girl with aqua hair is dangling her bikini top. On the right, the boy with black hair. The boy with black hair smiles. Candid, mid-action" {"engine":"anima","poster":"m","place":"At the gym","frame":"full body","shot":"candid","people":[{"key":"m","description":"She is dangling her bikini top","position":"left"},{"key":"b","position":"right","description":"He smiles"}]}
A N071 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, full body, At the gym. Two people: one girl and one boy. A wide shot, with everyone seen from head to feet. On the left, a girl with aqua hair, fair skin, wearing white bikini. The girl with aqua hair is dangling top. On the right, a boy with black hair, fair skin, wearing team jersey, gym shorts. The boy with black hair smiles. Candid, mid-action."}
S35-su read=ev pass=yes "At the gym. Two people: one girl and one boy. A wide shot, with everyone seen from head to feet. On the left, the girl with aqua hair. The girl with aqua hair wears a red hoodie. On the right, the boy with black hair. The boy with black hair smiles. Candid, mid-action" {"engine":"anima","poster":"m","place":"At the gym","frame":"full body","shot":"candid","people":[{"key":"m","description":"She wears a red hoodie","position":"left"},{"key":"b","position":"right","description":"He smiles"}]}
A N071 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, full body, At the gym. Two people: one girl and one boy. A wide shot, with everyone seen from head to feet. On the left, a girl with aqua hair, fair skin, wearing gym uniform, buruma. The girl with aqua hair wears a red hoodie. On the right, a boy with black hair, fair skin, wearing team jersey, gym shorts. The boy with black hair smiles. Candid, mid-action."}
S36-su read=ev pass=yes "At the gym. Two people: one girl and one boy. A wide shot, with everyone seen from head to feet. On the left, the girl with aqua hair. The girl with aqua hair reaches for a book. On the right, the boy with black hair. The boy with black hair smiles. Candid, mid-action" {"engine":"anima","poster":"m","place":"At the gym","frame":"full body","shot":"candid","people":[{"key":"m","description":"She reaches for a book","position":"left"},{"key":"b","position":"right","description":"He smiles"}]}
A N071 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, full body, At the gym. Two people: one girl and one boy. A wide shot, with everyone seen from head to feet. On the left, a girl with aqua hair, fair skin, wearing gym uniform, buruma. The girl with aqua hair reaches for a book. On the right, a boy with black hair, fair skin, wearing team jersey, gym shorts. The boy with black hair smiles. Candid, mid-action."}
S37-ev read=ev pass=yes "In the bathroom mirror. A wide shot, seen from head to feet. She smiles. A selfie taken at arm's length" {"engine":"anima","poster":"m","place":"In the bathroom mirror","frame":"full body","shot":"selfie","people":[{"key":"m","description":"She smiles","holding":"her phone"}]}
A N072 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, full body, selfie, looking at viewer, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. In the bathroom mirror. A wide shot, seen from head to feet. She smiles. A selfie taken at arm's length, mirror, full body"}
S38-ev read=ev pass=yes "At the pool. A wide shot, seen from head to feet. She smiles. Candid, mid-action" {"engine":"anima","poster":"m","place":"At the pool","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"everyday"}]}
A N061 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, full body, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. At the pool. A wide shot, seen from head to feet. She smiles. Candid, mid-action"}
S39-ev read=ev pass=yes "In her room. A wide shot, seen from head to feet. She smiles. Candid, mid-action" {"engine":"anima","poster":"m","place":"In her room","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"swim"}]}
A N062 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, full body, A girl with aqua hair, fair skin, wearing white bikini. In her room. A wide shot, seen from head to feet. She smiles. Candid, mid-action"}
S40-ev read=ev pass=yes "In her room. A wide shot, seen from head to feet. She smiles. Candid, mid-action" {"engine":"anima","poster":"m","place":"In her room","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"pe"}]}
A N061 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, full body, A girl with aqua hair, fair skin, wearing gym uniform, buruma. In her room. A wide shot, seen from head to feet. She smiles. Candid, mid-action"}
S41-su read=su pass=no "In her room. Two people: one girl and one boy. On the left, the girl with aqua hair. The girl with aqua hair is holding a red lingerie set. On the right, the boy with black hair. The boy with black hair smiles" {"engine":"anima","reader":{"name":"Sam","gender":"male","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"green shirt"}},"poster":"m","place":"In her room","framing":"together","people":[{"key":"m","description":"She is holding a red lingerie set","position":"left"},{"key":"reader","description":"He smiles","position":"right"}]}
A N067 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, In her room. Two people: one girl and one boy. On the left, a girl with aqua hair, fair skin. The girl with aqua hair is holding a red lingerie set. On the right, a boy with black hair, fair skin, wearing green shirt. The boy with black hair smiles."}
S42-su read=su pass=no "In her room. Two people: one girl and one boy. On the left, the girl with aqua hair. The girl with aqua hair is holding a new bra. On the right, the boy with black hair. The boy with black hair smiles" {"engine":"anima","reader":{"name":"Sam","gender":"male","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"green shirt"}},"poster":"m","place":"In her room","framing":"together","people":[{"key":"m","description":"She is holding a new bra","position":"left"},{"key":"reader","description":"He smiles","position":"right"}]}
A N067 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, In her room. Two people: one girl and one boy. On the left, a girl with aqua hair, fair skin. The girl with aqua hair is holding a new bra. On the right, a boy with black hair, fair skin, wearing green shirt. The boy with black hair smiles."}
S43-su read=su pass=no "In her room. Two people: one girl and one boy. On the left, the girl with aqua hair. The girl with aqua hair is dangling her bikini top. On the right, the boy with black hair. The boy with black hair smiles" {"engine":"anima","reader":{"name":"Sam","gender":"male","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"green shirt"}},"poster":"m","place":"In her room","framing":"together","people":[{"key":"m","description":"She is dangling her bikini top","position":"left"},{"key":"reader","description":"He smiles","position":"right"}]}
A N067 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, In her room. Two people: one girl and one boy. On the left, a girl with aqua hair, fair skin, wearing white bikini. The girl with aqua hair is dangling top. On the right, a boy with black hair, fair skin, wearing green shirt. The boy with black hair smiles."}
S44-su read=su pass=no "In her room. Two people: one girl and one boy. On the left, the girl with aqua hair. The girl with aqua hair is wearing red lingerie. On the right, the boy with black hair. The boy with black hair smiles" {"engine":"anima","reader":{"name":"Sam","gender":"male","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"green shirt"}},"poster":"m","place":"In her room","framing":"together","people":[{"key":"m","description":"She is wearing red lingerie","position":"left"},{"key":"reader","description":"He smiles","position":"right"}]}
A N067 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, In her room. Two people: one girl and one boy. On the left, a girl with aqua hair, fair skin. The girl with aqua hair is wearing red lingerie. On the right, a boy with black hair, fair skin, wearing green shirt. The boy with black hair smiles."}
S45-su read=ev pass=yes "In her room. Two people: one girl and one boy. On the left, the girl with aqua hair. The girl with aqua hair is holding a dress up to herself in the mirror. On the right, the boy with black hair. The boy with black hair smiles" {"engine":"anima","reader":{"name":"Sam","gender":"male","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"green shirt"}},"poster":"m","place":"In her room","framing":"together","people":[{"key":"m","description":"She is holding a dress up to herself in the mirror","position":"left"},{"key":"reader","description":"He smiles","position":"right"}]}
A N067 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, In her room. Two people: one girl and one boy. On the left, a girl with aqua hair, fair skin. The girl with aqua hair is holding a dress up to herself in the mirror. On the right, a boy with black hair, fair skin, wearing green shirt. The boy with black hair smiles."}
S46-ev read=ev pass=yes "At the gym. A wide shot, seen from head to feet. She smiles. Candid, mid-action" {"engine":"anima","poster":"m","place":"At the gym","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"everyday"}]}
A N061 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, full body, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. At the gym. A wide shot, seen from head to feet. She smiles. Candid, mid-action"}
S47-ev read=ev pass=yes "At the pool. A wide shot, seen from head to feet. She smiles. Candid, mid-action" {"engine":"anima","poster":"m","place":"At the pool","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles"}],"classOutfit":"pe"}
A N062 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, full body, A girl with aqua hair, fair skin, wearing white bikini. At the pool. A wide shot, seen from head to feet. She smiles. Candid, mid-action"}
S48-ev read=ev pass=yes "In her room. A wide shot, seen from head to feet. She smiles. Candid, mid-action" {"engine":"anima","poster":"m","place":"In her room","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"everyday"}]}
A N061 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, full body, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. In her room. A wide shot, seen from head to feet. She smiles. Candid, mid-action"}
S49-su read=su pass=no "In her room. A wide shot, seen from head to feet. She smiles. Holding a red lingerie set. Candid, mid-action" {"engine":"anima","poster":"m","place":"In her room","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"everyday","holding":"a red lingerie set"}]}
A N062 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, full body, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. In her room. A wide shot, seen from head to feet. She smiles. Holding a red lingerie set. Candid, mid-action"}
S50-su read=su pass=no "In her room. A wide shot, seen from head to feet. She smiles. Holding a bikini top. Candid, mid-action" {"engine":"anima","poster":"m","place":"In her room","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"everyday","holding":"a bikini top"}]}
A N062 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, full body, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. In her room. A wide shot, seen from head to feet. She smiles. Holding a bikini top. Candid, mid-action"}
S51-ev read=ev pass=yes "In a park. A wide shot, seen from head to feet. She smiles. Holding a book. Candid, mid-action" {"engine":"anima","poster":"m","place":"In a park","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"everyday","holding":"a book"}]}
A N061 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, full body, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. In a park. A wide shot, seen from head to feet. She smiles. Holding a book. Candid, mid-action"}
S52-ev read=ev pass=yes "In a park. Two people: one girl and one boy. A wide shot, with everyone seen from head to feet. In front, close to the viewer, the girl with aqua hair. The girl with aqua hair smiles. The girl with aqua hair reaches one arm toward the viewer. Behind, the boy with black hair. The boy with black hair smiles. A selfie taken at arm's length" {"engine":"anima","poster":"m","place":"In a park","frame":"full body","shot":"selfie","people":[{"key":"m","description":"She smiles","outfit":"everyday","holding":"her phone and a flower","position":"in front"},{"key":"b","description":"He smiles","position":"behind","outfit":"everyday"}]}
A N064 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, full body, selfie, In a park. Two people: one girl and one boy. A wide shot, with everyone seen from head to feet. In front, close to the viewer, a girl with aqua hair, fair skin, wearing pink cardigan. The girl with aqua hair smiles. The girl with aqua hair reaches one arm toward the viewer. Behind, a boy with black hair, fair skin, wearing green shirt. The boy with black hair smiles. A selfie taken at arm's length."}
S53-ev read=ev pass=yes "In a park. Two people: one girl and one boy. A wide shot, with everyone seen from head to feet. In front, close to the viewer, the girl with aqua hair. The girl with aqua hair smiles. The girl with aqua hair reaches one arm toward the viewer. Behind, the boy with black hair. The boy with black hair holds a book. The boy with black hair smiles. A selfie taken at arm's length" {"engine":"anima","poster":"m","place":"In a park","frame":"full body","shot":"selfie","people":[{"key":"m","description":"She smiles","outfit":"everyday","holding":"her phone","position":"in front"},{"key":"b","description":"He smiles","holding":"a book","position":"behind","outfit":"everyday"}]}
A N064 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, 1boy, full body, selfie, In a park. Two people: one girl and one boy. A wide shot, with everyone seen from head to feet. In front, close to the viewer, a girl with aqua hair, fair skin, wearing pink cardigan. The girl with aqua hair smiles. The girl with aqua hair reaches one arm toward the viewer. Behind, a boy with black hair, fair skin, wearing green shirt. The boy with black hair holds a book. The boy with black hair smiles. A selfie taken at arm's length."}
S54-ev read=ev pass=yes "In her room. A wide shot, seen from head to feet. She smiles. Holding a red dress. Candid, mid-action" {"engine":"anima","poster":"m","place":"In her room","frame":"full body","shot":"candid","people":[{"key":"m","description":"She smiles","outfit":"everyday","holding":"a red dress"}]}
A N061 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, full body, A girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. In her room. A wide shot, seen from head to feet. She smiles. Holding a red dress. Candid, mid-action"}
S55-ev read=ev pass=yes "In a park. Two people: two girls. A wide shot, with everyone seen from head to feet. Everyone is looking at the viewer. On the left, the girl with aqua hair. The girl with aqua hair smiles. On the right, the girl with black hair. The girl with black hair waves" {"engine":"anima","poster":"m","place":"In a park","frame":"full body","shot":"posed","people":[{"key":"m","description":"She smiles","position":"left"},{"key":"reader","description":"She waves","position":"right"}],"reader":{"name":"Sam","gender":"female","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"green pullover, jeans"}}}
A N065 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 2girls, multiple girls, full body, In a park. Two people: two girls. A wide shot, with everyone seen from head to feet. Everyone is looking at the viewer. On the left, a girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. The girl with aqua hair smiles. On the right, a girl with black hair, fair skin, wearing crew neck shirt, jeans, green pullover. The girl with black hair waves."}
S56-ev read=ev pass=yes "In a park. Two people: two girls. A wide shot, with everyone seen from head to feet. Everyone is looking at the viewer. On the left, the girl with aqua hair. The girl with aqua hair smiles. On the right, the girl with black hair. The girl with black hair waves" {"engine":"anima","poster":"m","place":"In a park","frame":"full body","shot":"posed","people":[{"key":"m","description":"She smiles","position":"left"},{"key":"reader","description":"She waves","position":"right"}],"reader":{"name":"Sam","gender":"female","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"blue shirt, panties"}}}
A N065 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 2girls, multiple girls, full body, In a park. Two people: two girls. A wide shot, with everyone seen from head to feet. Everyone is looking at the viewer. On the left, a girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. The girl with aqua hair smiles. On the right, a girl with black hair, fair skin, wearing blue shirt, panties. The girl with black hair waves."}
S57-ev read=ev pass=yes "In a park. Two people: two girls. A wide shot, with everyone seen from head to feet. Everyone is looking at the viewer. On the left, the girl with aqua hair. The girl with aqua hair smiles. On the right, the girl with black hair. The girl with black hair waves" {"engine":"anima","poster":"m","place":"In a park","frame":"full body","shot":"posed","people":[{"key":"m","description":"She smiles","position":"left"},{"key":"reader","description":"She waves","position":"right"}],"reader":{"name":"Sam","gender":"female","look":{"head":"black hair","headAccessories":"","body":"","upperBody":"blue shirt, no panties"}}}
A N065 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 2girls, multiple girls, full body, In a park. Two people: two girls. A wide shot, with everyone seen from head to feet. Everyone is looking at the viewer. On the left, a girl with aqua hair, fair skin, wearing pink cardigan, pleated skirt. The girl with aqua hair smiles. On the right, a girl with black hair, fair skin, wearing blue shirt, no panties. The girl with black hair waves."}
S58-ev read=ev pass=yes "In her room. A wide shot, seen from head to feet. She smiles. Candid, mid-action" {"engine":"anima","poster":"m","place":"In her room","frame":"full body","shot":"candid","people":[{"key":"n","description":"She smiles","outfit":"pe"}]}
A N061 {"positive":"masterpiece, best quality, score_9, score_8, score_7, year 2025, newest, highres, absurdres, very aesthetic, 1girl, solo, full body, A girl with aqua hair, fair skin. In her room. A wide shot, seen from head to feet. She smiles. Candid, mid-action"}
```

</details>
