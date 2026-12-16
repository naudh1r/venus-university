# Photo Feature 1.12.0 and Bunnyfeeds 1.3.0

Audited `mod/photo-feature-1.12.0` at `549ffee7` against the 1.11.0 audit at `ed36d617`. **Verified** means traced in source or run locally. **Suspected** identifies an unconfirmed consequence. Reproductions below are deterministic inputs or event orders to try. I did not play a live Gemini or ComfyUI session. Paths start at `src/`, with store names relative to `renderer/stores/` and prompt names relative to `renderer/prompts/`.

## 1. Bugs

### High · Verified · A stale automatic look can overwrite a newer edit

`photoPortrait.ts:27–41,51–65`, `photoScene.ts:127–130`, `photoAftermath.ts:114–117`. Delay the first empty-look read, reload the same playthrough and save a manual look before delivering the old empty result. The automatic fill queues its random write behind the manual one. The caller checks the run only after that write. The filling map is also shared by playthrough ID. Serialize the entire read and conditional fill with edits, check run and edit revision before writing, and share pending work only within the same run.

### High · Verified · Explicit DM generation can start after permission changes

`photoTurn.ts:26–42,158–160,191–201,219–244,251–282,360`, `localPhotoStore.ts:19–28`, `photoWebp.ts:33–48`. Accept an explicit reply or reach-out, pause name reservation, turn off Explicit photos and resume. The original tier survives. Both attachment paths recheck general generation, which does not include the explicit switch. A solo orientation lookup adds another wait before generation. The bubble locks the result (`components/PhotoBubble.tsx:115–116`), but the file can still be generated. Re-evaluate the verdict after reservation and gate the tier immediately before dispatch. Discard the early render or release an unused reservation. Preserve already saved pictures.

### High · Verified · Turning off the reader leaves two requests authorized to draw them

`photoScene.ts:127–133,220–247`, `photoAftermath.ts:114–150,166–201`, `shared/photoSwitches.ts:105–117`. Leave groups on, start either request with the reader enabled, then save Configure with only Your place in scene photos off. Return a picture containing the reader or a together DM. Both paths reuse the earlier look. A live group limit cannot detect this change. Recheck the effective engine and its reader flag after the answer and after reservation. Reject the affected shot intact and release its file. Switching engines also makes a new shot fail later at `main/services/localPhotoService.ts:395–402`. Keep the engine lock on existing shots.

### High · Verified · Changing comment ownership can lose the whole post

`renderer/modEntries/photo-feature.ts:202–215`, `photoComments.ts:20–27`, `bunnyfeedsPrompt.ts:45–55`. Bank an opening with Bunnyfeeds and at least one object comment. Disable Bunnyfeeds before filing with Photo still active. Photo now owns comments and casts the array to strings. Calling trim on the first object throws. The same mismatch can occur on a normal scene picture. Validate the array and its elements before rolling. Drop incompatible comments while retaining the post. Do not turn named replies into anonymous ones.

### Medium · Verified · A feed retry can stay failed after a successful render

`photoPost.ts:264–297,376–383`, `photoRecovery.ts:24–43,52–85`. Retry a failed post, save its pending state, reload while rendering, and let the file land after the disk check. Recovery marks it failed. The old completion correctly refuses the new run and later sweeps ignore failed posts. This is the feed counterpart of prior finding 4. The DM fix is present. Track the active post promise, join it on reload, and reconcile pending and failed files against the current run, post and filename. Keep release time and avoid a second notification.

### Medium · Verified · A late render erases the time a held post appeared

`photoPost.ts:234–249,267,286–315`. Let a held picture time out and then succeed. The timeout stamps outAt and clears held. The second settlement replaces the attachment with the snapshot from before release, so the timestamp disappears. Preserve the live outAt on subsequent updates, including a late failure. Verify sorting and unread state after a save round trip.

### Medium · Verified · The previous game's crowd can trim this game's replies

`bunnyfeedsReplies.ts:47–106,228–255`, `renderer/modEntries/bunnyfeeds.ts:364–370`. Ask for a late ordinary picture in A, leave before it files, then open B with the same character ID. The first opening retains the late claim because its age is one. waitingCrowd reuses A's counts even if B has different following. Separately, reloading a banked opening in a fresh process loses its caps and rolls again, potentially dropping written replies. Give late claims game lifetime and save opening counts by slot and poster alongside opening tags. Consume the correct source explicitly.

### Medium · Verified · A cancelled thread request can swallow the new game's first request

`bunnyfeedsThreads.ts:180–193,218–242,389–409`. Leave A with a reply outstanding. Before cancellation settles, trigger an owed thread in B. The module-wide out flag queues B behind A. A's stale finally clears out but skips the restart. B waits for another trigger. Scope busy and follow-up state to the pending game request and clear only the completing token. The run check already protects reply writes.

### Medium · Verified · Standalone posts can still consume another scene's plan

`bunnyfeedsAbout.ts:114–137,164,217–224,350–383`. Prior finding 6 persists on the standalone path only. With Photo off, hold A's answer for more than two slots, plan another scene B with the same poster and a different cast, then resolve A. A can take B's plan or delete it on decline. Rejections also bypass normal cleanup. Give standalone calls the same per-request identity as integrated calls, carry the scene stamp with it, and clean up in finally. The integrated abort listener at line 147 fixes the former declined-post leak.

### Medium · Verified · An unrelated account can admit a hidden stakeholder

`shared/bunnyfeedsAbout.ts:141–167,274–299`, `bunnyfeedsAbout.ts:280–306`. Plan a hidden commenter reachable only through one friend. Return a follower tagging that commenter and then the commenter's reply, with no tag from the friend. Any kept tag populates taggedSoFar. The reply survives and can create a jealous memory. Record tagger and target pairs and require the planned earlier author. Also restrict opening post tags to the planned eligible friend. At `bunnyfeedsTags.ts:98–104` a valid planned tag currently admits every other recognized tag alongside it.

### Medium · Verified · The Anima exception survives removal of the reader

`shared/photoScenePlan.ts:44–60,68–75`, `shared/photoScene.ts:420–450`. Give a friendly poster a known neutral castmate, enable Anima and the reader, and return a candid of only the poster and that castmate. The expanded pool is authorized before Gemini chooses the subset. No check ties the nonfriend exception to the reader actually appearing. A cooldown can even remove the reader during planning. Mark which candidates require the reader, tell Gemini the condition and validate the final subset. Preserve the summary's choice, the enemy exclusions and the ordinary friends-only path.

### Medium · Verified · Queued work ignores the photos switch

`photoPost.ts:260–285,324–332,346–367`. Queue two held posts and disable photo generation while the first renders. The second starts after the first settles because the switch is checked only when enqueuing. The closure also carries only character and post IDs, so reloading the same save lets old queued work resolve against the new run. Capture run and file at enqueue, recheck them and the switch after landed, and leave disabled jobs held for the next eligible action. I found no evidence of a completed old render directly writing a different run's post.

### Medium · Verified · The boundary still loses pending work

`renderer/modEntries/photo-feature.ts:172–190`, `photoAftermath.ts:74–104`, `photoScene.ts:110–125`, `bunnyfeedsAbout.ts:334–361`. Prior finding 2 remains. Save after settlement while the configuration refresh or model call is pending and reload. The slot is over and no durable job exists to resume. Store a minimal pending record synchronously at settlement using the kit save field, then reconcile on entry by scene and job identity. Persist the original roll and choices, expire overdue DMs and clear terminal declines. Check for an already filed result before retrying.

### Medium · Verified · DM history loses who was pictured

`photoAftermath.ts:215–222`, `photoBrief.ts:48–58`, `renderer/modEntries/photo-feature.ts:129–134`. Send a group aftermath DM with a name-free moment, then inspect the next text history. New attachments store companions. The stub reads only legacy with, so even the reader can disappear from the description. Resolve photoCompanionIds, map the reader explicitly and retain the actual pictured identities. This is separate from prior finding 12, fixed for feed posts in bunnyfeedsPicture.ts:34–46.

### Medium · Verified · Forbidden words can reach positive image prompts

`photoBrief.ts:171–176,188–191,228–235`, `photoGroup.ts:89`, `shared/photoPrompt.ts:1507–1511,1984–2005,2045–2049`. Ask for an Anima mirror selfie and follow the brief literally. A phrase about holding a phone passes through to the positive description. AT_CAMERA rewrites only certain prepositions. A negated action also survives this path. Describe the visible arm, gaze and framing directly, split mirror intent from rendered wording and validate generated positive text before dispatch on both engines. Reject or rewrite whole conflicting phrases so removing a negation cannot reverse its meaning. Keep device exclusions on the negative side.

### Low · Verified · Mod logs disclose selected answer fields

`photoScene.ts:190–191,235–237`, `bunnyfeedsAbout.ts:267`. Complete a picture and inspect the mod console. Photo prints the planned names and then the returned shot type and pictured names. Bunnyfeeds identifies the author. Replace content-bearing logs with fixed event names, elapsed time and success or rejection codes. Leave core logging alone.

### Low · Verified · Two prompt contracts disagree with the supported photo

- `shared/photoScene.ts:162–169,321–325,441–445`, `test/photoScene.test.ts:177–184` (repo root). With only the poster and reader available, choose by_poster. The validator accepts the reader alone, confirmed locally. Anima's “with at least one character” can imply another visible person. Clarify that the off-frame photographer counts as a scene participant. Preserve solo reader shots taken by the poster.
- `shared/photoAftermath.ts:150–155`, `shared/photoScene.ts:190–191`. Build an Anima group DM. Reusing ANIMA_PLACES imports a selfie instruction even though this request has no shot type. Split off the selfie sentence for feed pictures only. With explicit off, keep the coverage ceiling and distinguish visible nudity from permitted coverage under sheets at lines 182–185.

**Verified checks against 1.11.0.** Empty closing casts return before either scene call. No eligible poster or sender also exits. Saved opening picture choices, planned tags, ambiguous first-name exclusion, the two-picture allocation, group identities in later threads and the visible-post memory check are present. I found no confirmed return of those fixed bugs. The eight-day poster preference still falls back when nobody has rested. The seven-day cast wait is independent. The overnight ledger dependency from finding 5 remains an integration limit described in section 4.

## 2. Gemini context

**Verified measurements.** Counts are JavaScript string lengths, including newlines, plus compact JSON of schema.schema. They exclude transport, cache keys, responses and thinking. I executed the builders in isolation, using test fixtures and substituting small values for live game data. These are reproducible sample sizes, not play averages. Shared calls show only the mods' additions. Schema fragments count the serialized properties object and required array separately, before insertion separators. **Suspected** savings are estimates unless an exact removed fragment is given. They overlap. No model quality comparison was run.

The small case uses Amy Li (amy_li, female, personality “Witty.”), Sam (he), “Amy won.”, one follower for words and two for pictures, no stakeholder voices. Photo's roster uses @amy, red hair, top, friend, empty relationships, and reader aliases, @sam, black hair and an empty clothes array. Bunnyfeeds uses the repo's character and charInfo fixtures with name known and met, day 1 in fall, clean text, shipped SETTING (2,382) and reader block “Sam”. The thread has one morning post “Won!”, one required reply to “Nice”, no joiners or memories. A longer summary or reader block adds its extra characters once per appearance, including JSON escaping. Standalone calls below use low thinking except replies and memories, which retain scenes. Embedded blocks inherit their host.

### Scene picture · shared/photoScene.ts:299–375

| Verified component | Characters today | Cut or merge | Expected saving | Risk to answer |
|---|---:|---|---:|---|
| System with Bunnyfeeds about thread | Anima 5,564 / SDXL 5,513 | Keep the shot meanings, coverage, relationships and engine geometry. Remove example clauses in MOMENT, POSING, PEOPLE and garments. State caption tagging once. | 250–400 | Low if action syntax, hand limits and gaze stay |
| User JSON with summary, poster, roster, limit | 356 | Limit is already in system and schema. Remove handles, empty maps and redundant reader clothes. Retain names and identifying looks where the recap needs them. | 65–90 | Low. Preserve aliases and PE context |
| Schema with comments, words fallback, people and focus | 988 | For solo-only calls omit focus and position. They cannot survive validation as a group. Keep holding and gaze. | 0 here, about 120 solo | Low with matching rules |
| Total | **6,908 / 6,857** | A separate solo Photo-only case without reader or about thread measures 4,486 / 4,107 system, 217 JSON, 755 schema. Skip group-only placement and multi-person posing there. | 500–950 solo | Keep by_poster whenever another candidate exists |

**Verified.** Ordinary Bunnyfeeds pictures use the 1,515-character slot comments brief plus crowd and optional repliers instead of ABOUT THE READER. Photo's own 685-character comments brief returns strings, yet the no-CROWD suffix at lines 328–333 mentions a from field and asks for as many as appropriate despite the five-comment cap. Branch on the comments contract. Delete that suffix for strings (about 180 characters). Keep the cap. The words fallback still requires shot, place, frame and focus even though only caption and comments are read. Specify neutral unused values or relax only those properties with validation retained for real pictures. Risk is missing picture fields.

### Scene words · shared/photoScene.ts:207–253

| Verified component | Characters today | Cut or merge | Expected saving | Risk to answer |
|---|---:|---|---:|---|
| System with MOMENT, about and thread | 1,897 | Use a words-only variant. Omit picture follower count, picture exception, pool example and trailing cross-reference. Keep @reader and the decline rule. | 190–260 | Low |
| User JSON | 198 | Omit empty relationships and duplicate poster standing only when equivalent to the thread. Keep other people's ties. | 19–40 | Low if relationship labels match |
| Schema and total | 302 / **2,397** | Keep post, caption and typed comments. | 0 | None |

**Verified.** The engine plan in `shared/photoScenePlan.ts:36–75` is local, **0 characters and 0 calls**. The cooldown list travels through the adapter but is absent from Gemini JSON. Removing it there saves no model input. Preserve the 70% roll.

### Aftermath DM · shared/photoAftermath.ts:146–230

| Verified component | Characters today | Cut or merge | Expected saving | Risk to answer |
|---|---:|---|---:|---|
| System, recorded act, daytime, reader enabled | Anima 3,008 / SDXL 2,705. Explicit off 2,926 / 2,496 | Drop selfie directions, garment examples and repeated SDXL separation. Say once what goes in moment versus each action. Preserve angle, surroundings, timing, coverage and per-person clothing. | 150–300 | Low if wardrobe extraction still gets each person's clothing |
| User JSON, one sender, generated parting | 409 | Remove handle and empty relationship map. Share common timing across senders while retaining host, departures and location. | 35 here, roughly 80 more per additional identical parting | Low for identical facts only |
| Schema | 806 / 722. Explicit off 795 / 711 | A decline requires a sender, at least one text and one person. Allow empty lists on decline, retaining strict success checks. | Negligible input, avoids discarded output | Check incomplete successes |
| Total | **4,223 / 3,836**. Explicit off **4,130 / 3,616** | Omit together-only and pair instructions when the reader cannot appear on SDXL. | 220–400 in that variant | None for solo framing |

**Verified.** The request asks for the sender's own voice but sceneRoster supplies appearance and ties without personality. If voice is weak, trade some appearance text for a short existing voice description. **Suspected** quality benefit, no guaranteed saving. For larger casts, scene and aftermath rosters encode each symmetric relationship twice. One unordered pair table removes n(n−1)/2 duplicate values. Keep direction where facts differ.

### Standalone Bunnyfeeds post about you · bunnyfeedsPrompt.ts:318–373,597–630

| Verified component | Characters today | Cut or merge | Expected saving | Risk to answer |
|---|---:|---|---:|---|
| System persona, setting, reader | 3,876 | Remove the reader-comment grammar paragraph. Nobody is answering a player comment here. Merge repeated voice and typing rules. | 500–650 | Low. Keep clean mode, public tone, one-mean limit and punctuation |
| User prose including cast, recap, plan and instructions | 1,911 | Omit picture follower alternative and repeated ownership. Combine safe retrospective and privacy rules without dropping skip conditions. | 110–190 | Low. Retain tagger order, jealousy, voice and reply cap |
| Schema and total | 325 / **6,112** | Keep post, text and comments. | 0 | None |

### Bunnyfeeds replies and memories · bunnyfeedsPrompt.ts:221–250,361–570

| Verified component | Characters today | Cut or merge | Expected saving | Risk to answer |
|---|---:|---|---:|---|
| System | 3,876 | Merge the three voice reminders. State the narrow follower exception to the grammar rule once. Replace style examples with constraints. | 180–300 | Low if the exception remains |
| User prose, lorebook, refs, conversation, obligations, memory rules | 3,933 | Merge repeated reaction menus and follower definitions at lines 553–558. Distinguish must-answer from optional participation. Remove sample memory text. | 400–650 | Low if refs, silent readers, enemy behavior and private boundaries stay |
| Schema and total | 586 / **8,395** | Keep both memory perspectives and all routing keys. | 0 | Dropping youDesc risks pronoun errors in announcements |

**Verified.** The same person can be a poster in one thread and a tagged participant elsewhere. The named set at lines 376–425 skips the later taggedShareLines. Preserve that extra fact when deduplicating. Keep scene thinking and the last three memories. Removing SETTING blindly would lose campus context and could split a shared cached prefix.

### Slot opening, including posts and reach-outs · slotIntroPrompt.ts:396–464,616–713,926–985

| Verified mod contribution | Characters today | Cut or merge | Expected saving | Risk to answer |
|---|---:|---|---:|---|
| System | 0 | Leave the host persona alone. | 0 | None |
| Photo user rules and FEED PICTURES | 2,427 enabled, 64 off. One solo assignment block 146. SDXL duo sentence 729 or Anima group description 823 for Amy and Ben with simple labels, before wrappers | Say once that unassigned images stay empty. Scope one-sentence instructions to solo shots. Anima explicitly needs several. Remove pose, prop, location and lighting examples. | 600–900 plus 60–100 per group | Preserve exact person labels, frame, hand and outfit rules |
| Wardrobe per poster | 418 for top, tee, suit | Keep wardrobe data for the people drawn and state the shared naming convention once. | About 350 per extra poster, 418 for an omitted unused wardrobe | Preserve custom names. Requires knowing assignments before formatting |
| Bunnyfeeds comments and counts | 1,515 plus 82 for one CROWD entry. One Ben Lo friend adds 241 REPLIERS and 263 TAGS when planned. Photo alone uses 685 instead | Merge the first two lines (597) and keep one follower definition. Make mandatory tagged replies override optional friend replies. | 300–480 | Low with exact counts and author keys |
| Reach-out user block per eligible sender | Everyday 3,770, suggestive 3,745, explicit crush 4,173, ineligible 0 | Move shared caption, framing, tier and solo rules to one slot block, retaining individual permissions, reasons and wardrobe. | Roughly 2,700–3,000 per additional eligible sender | Highest payoff. Scope explicitly to private reach-outs so public rules stay separate |
| Post schema | 202 properties plus 20 required with both mods, 81 plus 20 with Photo alone | Keep typed comments and image. | 0 | Removing fields breaks filing |
| Reach-out schema per included record type | 145 properties plus 39 required | Keep the three fields and none outcome. Owed and folded paths also include them. | 0 | Keep streaming order |

**Verified.** A single solo assignment with one wardrobe, both mods, one CROWD row and no friends contributes 4,588 user characters before insertion separators and 222 schema fragment characters, plus any reach-outs. The group hook runs after poster formatting. Moving the shared wardrobe convention is easier than selectively pruning already rendered prose.

### Direct text reply · photoBrief.ts:66–212 and renderer/modEntries/bunnyfeeds.ts:111–151

| Verified mod contribution | Characters today | Cut or merge | Expected saving | Risk to answer |
|---|---:|---|---:|---|
| System | 0 | No change | 0 | None |
| Photo user brief for Amy with the same wardrobe | Everyday 3,819, suggestive 3,794, explicit crush 4,222, ineligible 0 | Merge mirror, solo and repetition rules. Remove sample caption, activity, garment, location and prop lists. Keep tier distinctions and requested shot priority. | 750–1,050 | Preserve consent, exact wardrobe names, prior image context and male coverage |
| Bunnyfeeds recent posts | 0 empty, 64 for a heading and one short dated post using a five-character date, plus visible exchanges and picture text | Shorten heading and answer labels, retain authors and dates. | 20–40 per populated block | Low |
| Photo history in user text | 21 + normalized scene length per attachment, plus 6 + name length for legacy with | Shorten the attachment label. | 10 per photo | Keep identity and what was sent |
| Schema | 145 properties plus 39 required | Keep lead order. When gated off give a compact empty-result rule if needed. | 0 | Prevent spurious offers |

### Cast scene opening, continuation and closing with recent feed context · renderer/modEntries/bunnyfeeds.ts:111–170,250

| Verified mod contribution | Characters today | Cut or merge | Expected saving | Risk to answer |
|---|---:|---|---:|---|
| System and schema additions | 0 / 0 | No change | 0 | None |
| User prose per cast member | Same 0 or 64 baseline, up to two own posts and two comments elsewhere, plus visible answered exchanges and photo descriptions | Shorten repeated attribution. Avoid repeating person lists when already unambiguous in the description. | 20–80 per active person | Do not remove identities for by_poster shots or expose unseen replies |

### Hangout classifier, immediate and held · hangoutClassifierPrompt.ts:52–73,113

| Verified mod contribution | Characters today | Cut or merge | Expected saving | Risk to answer |
|---|---:|---|---:|---|
| System and schema | 0 / 0 | No change | 0 | None |
| User history via textingPrompt.ts:217,237 | 0 absent, otherwise 21 + normalized scene length per contact photo, plus 6 + name length for legacy with | Shorten attachment label to “ [photo: …]”. | 10 each | Preserve context for references to a place or activity |

### Text ledger · bunnyfeedsPrompt.ts:636–639 and bunnyfeedsMemory.ts:112–120

| Verified mod contribution | Characters today | Cut or merge | Expected saving | Risk to answer |
|---|---:|---|---:|---|
| System and schema | 0 / 0 | No change | 0 | None |
| Photo history via schedulePrompt.ts:307–313 | Same 21 + scene and optional legacy name per photo | Shorten the wrapper once in photoStub. | 10 each | Keep facts needed for memories |
| User instruction | 345 plus trailing newline when applicable, otherwise 0 | Say once that only messages belong in this ledger and public comments are recorded separately. Keep the rule against attributing public events to texts. | 150–200 | Low |

### Character generation · bodyBrief.ts:27–60

| Verified mod contribution | Characters today | Cut or merge | Expected saving | Risk to answer |
|---|---:|---|---:|---|
| System | 0 | No change | 0 | None |
| User BODY and schema | 250 plus 236 properties and 8 required, all zero with body off | Replace “omit” with an empty build array for average. Shorten personality instruction. Keep gender pools because the schema contains their union. | 15–35 | Low. Removing pools loses gender mapping |

**Verified.** `photoTips.ts` supplies authored BunnyBot messages, zero direct Gemini calls. Rendering, orientation and redraw use local image tooling. No separate Gemini request for each opening picture, tag, commenter or memory.

## 3. Improvements ranked by value against effort

| Rank and status | Value / effort | Change |
|---|---|---|
| 1 · **Verified** | High / low | Guard empty or ineligible casts before the refresh pair in renderer/modEntries/photo-feature.ts:172–179 and before loadOrRollPlayerLook in photoScene.ts:127. Keep resumeAftermathPhotos independent. A held-night settlement has an empty cast at gameLoop.ts:3750. Avoid generating a permanent look just to discover no poster can use it. |
| 2 · **Verified** | High / low | In photoGroup.ts:64–79,117–123 build known-name counts and a single cooldown set for the opening using input.date. Today every poster scans all feeds and repeatedly scans known characters for collisions. Stop searching after finding a full group in shuffled order. |
| 3 · **Verified** | High / moderate | Separate common private-photo instructions from per-sender permissions and wardrobes at photoBrief.ts:104–202. Emit shared rules once for the entire opening through the existing request hook, including openings without posts. Preserve the ordinary DM path. |
| 4 · **Verified** | Medium / low | Use one local attachment reconciliation routine for posts and DMs in photoRecovery.ts:18–85. Keep distinct settlement effects and verify run, file and target identity after every disk read. |
| 5 · **Verified** | Medium / low | Replace string matching for ABOUT THE READER and CROWD in shared/photoScene.ts:327–333 and photoScene.ts:92–98,164 with an explicit local mode wherever known. At the kit boundary isolate the remaining heading check in one adapter. Changing prose should not change eligibility. |
| 6 · **Verified** | Medium / moderate | recentPostLines calls aboutCommentsBy once per cast member. Each call scans all feeds, filters and sorts at bunnyfeedsAbout.ts:395–405. Build one visible-comment index per prompt and keep the newest two per author. Preserve held-night visibility. |
| 7 · **Verified** | Medium / low | Keep the parallel eligibility predicates at photoScene.ts:74–80 and bunnyfeedsAbout.ts:100–106 aligned through common behavioral cases. Same for handle normalization at shared/photoScene.ts:602 and shared/bunnyfeedsAbout.ts:14. Neither mod should import the other. |
| 8 · **Verified** | Low / low | pickPhotoPeople and photoCompanions in shared/photoDuo.ts:13,78 and feedCompanionsFor in photoGroup.ts:174 have test callers but no production callers in this tree. Check external compatibility, then retire unused helpers and move meaningful coverage to the live planner. |
| 9 · **Verified** | Low / low | Reconcile docs/mods/photo-feature.md:150–181 with its later blanket friends-only and everyone-tagged statements. State the Anima reader exception, current friend or partner tags, and the reader's own notification separately. In docs/mods/bunnyfeeds.md:89–92 distinguish seven days per cast from eight for groups and poster preference. |

## 4. Anything that needs core

- **Verified · Medium · Held interlude durability, prior finding 3.** At renderer/stores/loop/saves.ts:972–985 an interlude defers saveChanges. Let a same-night DM or answer arrive during the hold and quit before the next durable write. A successful deferred result does not mean it was saved. Only core can make the held checkpoint durable immediately. Offer an atomic merge of eligible changes into that checkpoint or a durable completion signal. Keep the separate pending-job record in the mod.
- **Verified · Medium · Overnight timing, prior finding 5.** photoAftermath.ts:39–48,77–88 expects stayedOverWith, alsoStayedOver and stayedOverIn. This checkout has no producer in src. With an overnight recap alone the same-night branch still runs. If exact routing must work without a stay-over mod, expose settled stay data through the kit. Keep the recap authoritative for the moment. An installed provider could also supply it without core changes.
- **Verified · Optional.** The history hook receives the message but no consumer identity. Selectively giving only the classifier a shorter photo note would require a kit context parameter. The common shorter wrapper needs no core change.

No changes to core, mod code, tests, guides or TESTING_PLAN.md are part of this audit.
