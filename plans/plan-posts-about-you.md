# Posts about you: plan

After a scene, someone who was in it can post about the reader, as text or as a photo, tagging him. The people with a stake in it react underneath in their own voices: friends, jealous crushes, and a girlfriend tagged in by a friend who knows. The drama carries into memories, texts and scenes.

It answers the players' Discord thread: "characters never mention or hint at us in their posts", "even girlfriends don't mention us", "how my girlfriend talks about me to others".

This document is a plan for review. Nothing is built yet.

---

## 1. Where things stand today

- **Slot posts never mention the reader.** The base slot-opening prompt (`src/renderer/prompts/slotIntroPrompt.ts`) says each post is "to nobody in particular … They are NOT writing to the reader and must not address him, mention him, or refer to meeting anyone."
- **The scene-ending post exists, but only as a photo.** After a scene settles, Photo Feature (`requestScenePhoto` in `src/renderer/stores/photoScene.ts`, on `slotSettled`) makes one extra call. That call writes a post with a picture of the scene, plus its comments, and saves it with `fileLatePost`.
  - Only a lover, or a character friendly, trusted or devoted, may post a picture with the reader in it (`readerPosters`). An ex (`brokeUpOn`) may not.
  - It needs Photo Feature on and photos possible (`canSendPhotos()` = `photoGenerationOn() && canRenderImages()`).
- **Bunnyfeeds already writes the comments in that call.** Photo Feature borrows Bunnyfeeds' comment lines and fields (`sceneComments` → `promptLines('slot-posts')`, `promptFields('slot-posts')`). Bunnyfeeds keeps the planned comments when the post is saved (`fileFeedPost`).
- **Who comments today.** Code picks this before the call; Gemini only writes the words.
  - At most one roster character: a friend of the poster, with a 35% chance (`OPENING_FRIEND_CHANCE`), described by personality and "with friends" behavior (`replierBlock`).
  - Followers: 0 to 8 (`planCrowd`, `MAX_CROWD = 8`), scaled by the poster's followers.
- **When the reader comments** (the feed-threads call when the phone closes):
  - the poster answers every comment of his;
  - someone he answered directly answers back (about 70% for a character, 50% for a follower) or stays silent;
  - anyone he tags answers;
  - one more friend of the poster may join (about 60% if a mutual contact, otherwise 20%);
  - a follower may chime in.

  Memories go to the poster, everyone who answered him, and anyone he answered who stayed silent. They are held on the post (`heldMemories`), filed at the next slot boundary (`fileDueFeedMemories`) and announced as status lines when **Announce feed memories** is on (`feedStatusLines`).
- **Tags.**
  - Photo tags are labels on the picture, derived from who is in it (`PhotoPostPicture`).
  - The reader's comments tag contacts picked from an `@` list (`BunnyfeedsThread`).
- **Characters know their own posts.** Bunnyfeeds adds each character's latest posts, with picture, the reader's comments and their answers, to their DM and scene prompts (`recentPostLines`). It covers only their own posts.

## 2. What the player gets

- After a scene, sometimes, someone who was in it posts about it.
  - Text: "hey **@minato**, thanks for carrying me home 🙄❤️"
  - Or a photo, as today.
- The tag on the reader is real:
  - it shows inline, highlighted in Bunnyfeeds' post view;
  - a notification says "Lina tagged you in a post".
- Underneath, the characters with a stake come first and followers last:
  - a friend of the poster with a crush on the reader is jealous, in her own voice;
  - a friend who knows the reader is dating someone else tags that girlfriend in: "hey @lisa, i thought u and minato were together??";
  - the girlfriend answers;
  - the poster answers;
  - one or two followers grab popcorn.
- Next slot, the ones who were hurt remember it, announced as status lines.
- Their texts and scenes know about it.
- If the reader comments under it to explain himself, the people with a stake react to that too.

## 3. Scope: what this doesn't touch

- **Slot-opening posts are untouched.** The prompt, the base "never mention the reader" rule, who posts, their comments and the reply flow all stay as they are. The slot-opening call gains nothing.
- **Everything new applies only to posts marked "about the reader".** Bunnyfeeds saves that mark on the post when it files one (§4):
  - the thread planning (§7);
  - `@key` tags (§8);
  - stake-holders reacting to the reader's comments (§9);
  - the spillover lines (§10).

  Any other post, including one with a photo, behaves exactly as today.
- **Core is unchanged.**

## 4. Which mod does what (the switch matrix)

Both mods stay behind their own switches. Exactly one call is made per scene, whatever the combination.

| Photo Feature | Photos possible (`canSendPhotos`) | Bunnyfeeds "posts about you" option | Scene-ending post | Who makes the call |
|---|---|---|---|---|
| off | n/a | off | none | none |
| off | n/a | **on** | **text only** | Bunnyfeeds (new call) |
| on | yes | off | **photo only** (as today) | Photo Feature |
| on | yes | **on** | **text or photo, 50/50** | Photo Feature |
| on | no | off | none (as today) | none |
| on | no | **on** | **text only** | Photo Feature |

- Photo Feature owns the call whenever the Photo mod is on, because only it knows its own gates. Bunnyfeeds only asks whether the Photo mod is on (`modIsOn(PHOTO_FEATURE)`, already used). If it is, Bunnyfeeds makes no call of its own.
- Photo Feature allows the text format only when Bunnyfeeds is on with its option on.
- With the Bunnyfeeds option off, everything behaves exactly as today.
- In every row where Bunnyfeeds is on, the thread (§7) is the same, because the comments always come from Bunnyfeeds.

## 5. Who posts, and when

- **When.** At the scene's settle (`slotSettled`), in the background, the same moment as today's scene photo. Nothing waits on it.
- **How often.** Today's scene-photo chance and cooldown, reused and shared by text and photo. The scene-ending post doesn't become more frequent; the format is the new variety.
- **Who may post.** Someone from the scene that just ended (`closingCast`) who passes today's reader-photo gate: a lover, or friendly, trusted or devoted, never an ex.
- **Taking turns.** Nobody posts about the reader in two scene-ending posts in a row while someone else from the scene could.
  - With Lina, Ana and Rosalie in a scene and Lina having posted last time, Ana or Rosalie posts, whoever has gone longest without posting about the reader.
  - In a solo scene, the same character may post again.
  - Bunnyfeeds saves when each character last posted about the reader, so the order survives a save and load. Old saves start with nobody, so anyone may go first.
- **About.** The scene that just ended, from its recap, as the photo post is today.

## 6. Text or photo

- A code roll picks the format before the call: **50% text, 50% photo**. Gemini is told which to write.
- This applies when both mods are on and photos are possible, a solo scene included.
- A text post's call has no photo fields; a photo post's call is as today.

## 7. The thread under a post about the reader

Code picks who comments before the call. Gemini writes the words.

### 7.1 Stake: how much the post matters to each character

Each roster character, other than the poster, gets a score from what the game already tracks:

| Reason | Stake |
|---|---|
| **Cheated on:** dating the reader, not sharing him (`harem` false and `isOpen` false), and the poster isn't her | +5 |
| A lover who shares him, or `devoted` | +3 |
| A crush on the reader (`hasCrush`) | +2 |
| `trusted` or `friendly` | +1 |
| `annoyed` or `hostile` toward him (the reader's enemy) | +1 |
| **Jealous** (§7.3) | +1 |
| `neutral`, nothing else | 0 |

The numbers are starting values, tuned by testing.

### 7.2 Visibility: how someone gets into the thread

- **Direct.** She is the **poster's friend** (`npcFriendsOf`). She sees the post and comments on her own. That covers everyone from the reader's lover to his enemy, as long as she's the poster's friend.
- **Tagged in.** She isn't the poster's friend, but a direct commenter tags her in. That happens only on a **potential cheat**, never by chance. All of these must hold:
  - she is **cheated on** (the +5 row);
  - the direct commenter is **her friend**;
  - the commenter **knows** she's dating the reader. Her friends know from the day it started, and anyone knows once it's been public on the feed (she posted about or tagged the reader before). This is worked out from existing data each time; nothing new is saved.
- **Neither:** she can't appear in the thread.

### 7.3 Jealousy

Computed in code from the base game's flags, never guessed by Gemini. A character is jealous of the poster when all of these hold:

- she is the reader's lover, has a crush on him, or has benefits with him;
- she hasn't agreed to share him (`harem` false; set and cleared by the `agreed_to_harem` / `agreed_to_closed` scene events);
- she isn't open (`isOpen` false).

Otherwise she isn't jealous: she cheers or teases.

### 7.4 The pick

- **Up to 3 characters** besides the poster: the top scores among everyone visible.
  - At least one must be direct, since someone has to start the thread.
  - On a tie, the one closer to the poster comes first (higher friendship affinity).
  - There is no extra roll. As many as qualify, up to 3.
- **At most one tagged-in character per thread.** With several cheated-on lovers, she's the one the tagging commenter is closest to.
- **The poster** answers in the thread and doesn't count toward the 3.
- **Followers:** 1 or 2 when characters comment, instead of up to 8. If no character qualifies, followers take the thread at their usual size, as today.
- **Today's 35% single-friend chance** stays for every post not about the reader.

Examples:

| Situation | Result |
|---|---|
| Ami posts about the reader. Ana is Ami's friend with a crush on him. | Ana is direct, stake 2 + 1 (jealous). |
| Rosalie is Ami's friend and hostile to the reader. | Rosalie is direct, stake 1: "ugh, him? 🙄" |
| Lisa dates the reader, doesn't share him, is Ami's enemy and Ana's friend. Ana knows. | Lisa is tagged in by Ana, stake 5. |
| The reader's girlfriend isn't Ami's friend and nobody who knows is her friend. | She doesn't appear. |
| All the reader's lovers share him. | Nobody is cheated on and nobody is tagged in. |

### 7.5 Each commenter's voice

So no comment is lazy, each of the 3 gets:

| Piece | Source | About |
|---|---|---|
| Personality | `character.personality` (as `replierBlock` today) | ~50 tokens |
| The 1–2 behavior lines that fit why she's there | `behavior.withFriends` (toward the poster), `withCrush` / `withLover` (about the reader), `withEnemy` (toward the poster, for a tagged-in enemy) | ~40 |
| Tie line | her standing with the poster and the reader, and whether she's jealous | ~20 |
| Latest memory with the reader | `readerTieLines` in `bunnyfeedsPrompt.ts`, reused | ~25 |

Example lines:

```
ana_reyes — Ami's friend; has a crush on the reader and hasn't agreed to share him; Lisa's friend, knows Lisa is dating the reader
Only if tagged by ana_reyes: lisa_park — the reader's girlfriend; Ami's enemy
```

The rule line says each comments in their own voice, by their personality and how they act with the people involved, and no two sound alike. That echoes the existing "so a reader could tell who wrote a comment with the name covered".

A commenter who is also in the call's lorebook gets "described under LOREBOOK" instead of her personality again, as `replierBlock` already does. There are no memories between two characters in the game, so the poster–commenter side stays the friendship label.

### 7.6 Kept honest on save

When the post is saved (`fileFeedPost`):

- comments from anyone not in the plan are dropped, as today;
- a tagged-in character's comment is kept only if an earlier comment really tags her.

## 8. Tags: `@key`, shown as handles

- **Gemini tags by key**, in the post and in comments: `@` followed by the key, and `@reader` for the reader. The keys are already in the prompt, so no handle list is needed and no handle can be invented.
- **Bunnyfeeds converts on save** (`fileFeedPost`, for posts about the reader and their comments only):
  - `@reader` becomes the reader's handle (the one photo tags use, `sceneReaderHandle`);
  - `@<key>` becomes that character's handle;
  - who was tagged is stored on the post or comment;
  - an `@word` that isn't a known key loses its `@`, so a dead tag is never shown.
- **Display.**
  - Bunnyfeeds' post view highlights tags.
  - The base feed list shows them as plain text, still readable as tags. That list renders through `sentText`, which one mod owns at a time (Emoji Extended), so Bunnyfeeds doesn't take it over.
- **Notification.** A tag on the reader adds "Lina tagged you in a post" to Bunnyfeeds' Notifications tab (`updatesTab`).
- **Photo tags** stay as labels on the picture. A photo post about the reader can have both: who's in the picture, and who the words are aimed at.

## 9. Memories and status lines

### 9.1 From the post itself

- The post's call also writes memories, but **only for stake-holders whose feelings toward the reader changed**:
  - a cheated-on girlfriend tagged in: e.g. "disliked that the reader was all over Ami's feed";
  - a jealous commenter: e.g. "disliked that the reader is with Ami now".
- At most two per thread, usually none or one.
- Nobody else gets one:
  - the poster already has a memory from the scene, and a second for one moment would double it;
  - friendly, neutral and enemy commenters are bystanders; their words live in the thread.
- They use the existing path:
  - held on the post (`heldMemories`), due at the next slot;
  - filed at the slot boundary, tagged "…, under Ami's post";
  - announced as status lines if **Announce feed memories** is on.

  The reader doesn't need to open or answer the post.

### 9.2 When the reader comments under it

The existing comment flow and its memories, unchanged (§1), with one addition for posts about the reader:

- **Stake-holders already in the thread react to any comment of his.** Not only a reply to them or a tag. Each answers him (about 70%) or stays silent but forms a memory, by the same rule the flow uses for someone he answered directly.
- Today's rules still apply on top:
  - the poster answers every comment of his;
  - someone he answers directly answers back;
  - anyone he tags answers;
  - one more friend of the poster may join;
  - a follower may chime in.
- Memories from this round are about what **he** said, as always, for the poster, everyone who answered him and everyone silent who saw it. They are announced next slot.

## 10. Spillover into texts and scenes

- **The poster's own post.** The existing latest-posts line (`recentPostLines`) gains a few words: "tagged the reader; Lisa and Ana argued under it". It does not include the whole thread.
- **Stake-holders' own comments.** Today a character's DMs and scenes only list her own posts, so Lisa would have a memory with no idea where it came from. Each stake-holder gets one short line with only her own comment: "Lisa commented under Ami's post about the reader: '…'". So Lisa can confront the reader in texts.
- **Public history.** A post or tag about the reader counts as public for the knowledge rule (§7.2) in later threads, so drama can build over time.

## 11. Context budget

- **The slot-opening call: unchanged, 0 tokens added.**
- **The scene-ending call:**
  - With no characters qualifying, it's as today.
  - With a thread: a rules block of about 100 tokens, plus about 130 tokens per commenter, at most 3. That's about **500 tokens extra in the worst case**.
  - Fewer followers (1–2 instead of up to 8) means a shorter reply.
- **The comment-reply call:** stake-holders are already in the thread it reads. The only addition is marking them as addressed, a few tokens.
- **DMs and scenes:** one short line per post about the reader or comment of theirs, from the latest few only, as `recentPostLines` does today.
- **For scale:** the slot-opening calls in a recent log were 3,830 to 11,337 prompt tokens (median 8,482). The scene-ending call is smaller.
- **Measured before release:** the prompt size of a scene-ending call with and without a thread goes in the PR.

## 12. The Bunnyfeeds option

- **New option, default on.** Bunnyfeeds itself is off by default (`defaultOn: false`), so anyone who enables it has opted into feed life.
- **Label and description:** drafted several times against the existing "Announce feed memories", then shown for approval before release. Working label: "Posts about you".
- **Off:** no scene-ending text posts and no text format in Photo Feature's call. No posts about the reader, so none of §7–§10 happens. Everything behaves as today.

## 13. Hooks

No new hooks. Everything uses what the mods already use:

| Need | Existing piece |
|---|---|
| Fire after a scene | `slotSettled` (both mods register it) |
| Save the post | `fileLatePost` (kit) → `fileFeedPost` (Bunnyfeeds) |
| Comment lines and fields in Photo's call | `promptLines('slot-posts')`, `promptFields('slot-posts')` |
| Tag conversion, stored tags, the "about the reader" mark, keep-or-drop | `fileFeedPost` |
| Notification | `updatesTab` |
| Memories and status lines | `heldMemories` → `fileDueFeedMemories` → `slotStatusLines` |
| Reader's comments | the existing feed-threads call (Bunnyfeeds' own) |
| DMs and scenes | `prompts.dm`, `prompts.scene` |

To confirm at build time:

- how Photo Feature reads Bunnyfeeds' option, through what Bunnyfeeds already supplies in `slot-posts`. A new hook is used only if that can't work, and the user is asked first.
- whether Bunnyfeeds' own text-only call can share the scene-ending pieces without copying Photo Feature's code.

## 14. Changes by mod

**Bunnyfeeds**
- The option.
- Its own scene-ending text-only call when the Photo mod is off.
- Taking turns, and its saved last-posted record.
- Thread planning: stake, visibility, the knowledge rule, jealousy, the pick, followers cut.
- Commenter voice blocks.
- `@key` conversion, stored tags, the "about the reader" mark, keep-or-drop on save.
- Tag highlight in its post view.
- The "tagged you" notification.
- Stake-holders' memories from the post.
- Stake-holders reacting to the reader's comments.
- The DM and scene spillover lines.
- Docs and changelog.
- Minor version bump.

**Photo Feature**
- The 50/50 format roll and an optional picture.
- Text-only mode when photos aren't possible but Bunnyfeeds' option is on.
- Docs and changelog.
- Minor version bump.

**Core:** none.

## 15. Tests

Following the repo's rule (save integrity and the pure functions a save is computed from; no tests for prompt wording):

- stake scores and the pick: ordering, the cap, at least one direct, one tagged-in;
- visibility: direct, tagged-in, neither;
- the knowledge rule: friend of the lover, public history, neither;
- jealousy: lover, crush or benefits; `harem`; `isOpen`;
- taking turns: who posts next, a solo scene, the saved record through a save and load;
- `@key` conversion: reader, character, unknown key, several tags;
- keep-or-drop on save: unplanned commenter, tagged-in without a tag;
- the switch matrix: which mod calls, with which formats allowed;
- the scope: a post not about the reader is filed exactly as today.

## 16. Verification

- `npm run typecheck` and the full `npm test` pass.
- The kit API report check (`report:check`) is clean.
- Codex reviews each mod's change on a fork PR before a release.
- Hand-check in the running app (`main-next` with both mods, then each alone):
  - each row of the switch matrix;
  - taking turns over three scenes;
  - a thread with a jealous friend and a tagged-in girlfriend;
  - the notification;
  - status lines next slot;
  - the reader commenting and the stake-holders reacting;
  - spillover into a DM;
  - slot-opening posts unchanged.

## 17. Open questions

1. **Exes.** The game tracks them (`brokeUpOn`), and they're kept out of the stake table for now, since a tag needs a potential cheat. Adding them later is one row ("ex: +2") if wanted.
2. **Option label and description:** drafted during the build and shown for approval.
