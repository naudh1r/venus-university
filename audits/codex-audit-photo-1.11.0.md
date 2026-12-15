# Audit of Photo Feature 1.11.0 and Bunnyfeeds 1.2.0

Audited branch `mod/photo-feature-1.11.0` at commit `a2a44c5605b0f5a65a33e9075700dfc6f8d9afca`. This was a review of the two mods and their integration. Type checking passed, and all 886 targeted tests passed across 47 files with a 20-second test timeout. The initial full-suite run was stopped after it encountered missing assets in the sparse checkout and Electron download failures. The findings below are confirmed by tracing the code. They were not exercised in a live game.

## Save behavior

Slot-intro photos reserve a filename before the opening is folded into the slot save. Late posts, DM attachments, and Bunnyfeeds reply rounds mutate the live game and request an autosave. During scene playback or a held night, `saveChanges` can defer that write to the next loop save. Bunnyfeeds read marks travel with the next save. The held-night morning writes its opening before filing that opening's posts. [Post filing](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/gameLoop.ts#L749) · [Save behavior](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/loop/saves.ts#L958)

## Documentation disagreements

The Photo guide's header says 1.10.0 and its settings table says the mod defaults on. The entry is 1.11.0 and defaults off. The guide also says half of posts about the reader are text when a picture is possible. The code, Bunnyfeeds guide, and 1.11.0 changelog agree on 70%. The Bunnyfeeds guide's immediate-save description omits held-night deferral. Its promise that owed threads carry through New Game+ also has the graduate exception described below. [Photo guide](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/docs/mods/photo-feature.md#L3) · [Photo version](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/shared/modEntries/photo-feature.ts#L7) · [Photo default](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/shared/photoDefinition.ts#L15) · [Text-post probability](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/shared/photoScene.ts#L126) · [Bunnyfeeds save guide](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/docs/mods/bunnyfeeds.md#L352)

## Findings, most severe first

### 1. Reloading a saved opening drops its photo companions and tags

**Loses data · Confirmed.** Load an ending autosave with an already-written next opening, or a held night's morning save before the opening has been folded in. Core reuses the saved post replies without rerunning either mod's request hook. Photo's `feedFriends` and Bunnyfeeds' `plannedTags` lived only in memory, so a group description can render as a solo photo, and a text post can retain a raw `@character_key` and lose a planned reply.

**Smallest fix.** Bank the selected companion and tag IDs with each opening reply and read them when filing. [photoGroup.ts:135](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/photoGroup.ts#L135) · [bunnyfeedsTags.ts:67](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/bunnyfeedsTags.ts#L67) · [gameLoop.ts:3846](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/gameLoop.ts#L3846)

### 2. A boundary save can lose the work for an after-scene post or DM

**Loses data · Confirmed.** Finish a qualifying scene, let the boundary save land while the post or DM request is out, then reload that boundary. The request belongs to the old run, no pending job is saved, and the next slot starts without replaying the original settlement. The same applies to a stay-over DM waiting for morning in Photo's `WeakMap`. This path starts from a save **after** the scene boundary.

**Smallest fix.** Save a pending job keyed by source slot and feature before the boundary write, then clear it when the job declines, expires, or files successfully. [photoScene.ts:102](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/photoScene.ts#L102) · [photoAftermath.ts:25](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/photoAftermath.ts#L25) · [bunnyfeedsAbout.ts:298](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/bunnyfeedsAbout.ts#L298) · [gameLoop.ts:3644](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/gameLoop.ts#L3644)

### 3. Content that has already arrived during a held night can disappear on reload

**Loses data · Confirmed.** An evening reply can become visible in Notifications during the hold, or a same-night aftermath DM can arrive in Chats. Both mods request a save, but `saveChanges` returns `deferred` for the entire hold. Close before the morning write without taking a manual save. The reply or DM disappears, and Bunnyfeeds can generate a different answer if the original player comment was already saved.

**Smallest fix.** Add a held-night save path for these arrivals that preserves the held landing and any paid ledger. [bunnyfeedsThreads.ts:419](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/bunnyfeedsThreads.ts#L419) · [photoAftermath.ts:217](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/photoAftermath.ts#L217) · [saves.ts:980](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/loop/saves.ts#L980)

### 4. A DM render can succeed after reload and stay marked failed

**Loses access to a generated photo · Confirmed.** Reload a save containing a pending DM photo while its render is still running. Recovery checks disk once and marks it failed. If the file lands afterward, the old run's completion cannot update the reloaded message, and later loads skip failed attachments. Reroll can draw over the successful file.

**Smallest fix.** Check for an existing file before rerolling and reconcile named failed attachments against disk on entry. [photoRecovery.ts:51](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/photoRecovery.ts#L51) · [photoTurn.ts:330](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/photoTurn.ts#L330) · [photoTurn.ts:376](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/photoTurn.ts#L376)

### 5. An overnight recap takes the same-night DM route in the shipped branch

**Wrong in play · Confirmed.** `stayOf` depends on three ledger fields that neither core nor any bundled mod writes at this revision. If a qualifying evening recap says the characters stayed together overnight, Photo still classifies it as a same-night send, and the prompt tells the sender they already went their separate ways. This contradicts the Photo guide's morning-after behavior.

**Smallest fix.** Distinguish an unknown stay from a confirmed departure, and use the next slot when no stay-over provider supplies a verdict. [photoAftermath.ts:39](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/photoAftermath.ts#L39) · [photoAftermath.ts:78](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/photoAftermath.ts#L78) · [Photo guide](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/docs/mods/photo-feature.md#L205)

### 6. A post-about-you plan can block the next scene or be applied to the wrong post

**Wrong in play · Confirmed.** If Photo's model declines a post, its Bunnyfeeds plan remains and counts against the cast and poster for subsequent scenes until expiry. If an older answer takes long enough for that poster to be replanned, the older answer can consume the newer plan because filing looks it up by poster alone. The saved cast, commenters, and cooldown can then belong to the wrong scene.

**Smallest fix.** Bind the plan to the individual request and release it on every exit, including a decline. [bunnyfeedsAbout.ts:118](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/bunnyfeedsAbout.ts#L118) · [bunnyfeedsAbout.ts:191](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/bunnyfeedsAbout.ts#L191) · [photoScene.ts:174](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/photoScene.ts#L174)

### 7. A new tag notification can arrive already read

**Wrong in play · Confirmed.** Mark everything read in one slot, then play a scene in that slot. If Photo files its post in the next slot, Bunnyfeeds checks `taggedLate` against the provisional next-slot date. Photo's later filing hook backdates the post to the scene's slot, so the read mark now covers it. A held photo adds another window where the player can advance the mark before the tag becomes visible.

**Smallest fix.** Classify unread status when the post becomes visible, using its final stamp or a separate arrival stamp. [bunnyfeedsAbout.ts:279](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/bunnyfeedsAbout.ts#L279) · [photo-feature.ts:213](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/modEntries/photo-feature.ts#L213) · [bunnyfeedsData.ts:203](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/bunnyfeedsData.ts#L203)

### 8. Jealous memories can change affection before anyone can see the post

**Wrong in play · Confirmed.** A picture post about the reader can still be held for rendering when the next slot settles. Bunnyfeeds' announcement and memory writers check the memory's due slot without checking whether the post is visible. The character can remember and react to a post still hidden from the feed.

**Smallest fix.** Require `postVisible(post)` in both the announcement and filing paths. [bunnyfeedsMemory.ts:60](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/bunnyfeedsMemory.ts#L60) · [bunnyfeedsMemory.ts:84](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/bunnyfeedsMemory.ts#L84) · [photoPost.ts:186](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/photoPost.ts#L186)

### 9. Graduates' posts accept comments that nobody processes

**Wrong in play · Confirmed.** In New Game+, open a graduate contact's post and comment. The feed includes alumni and the composer accepts the comment, but the reply scheduler scans only the current roster. Owed comments carried from the previous semester and pending memories on that graduate's posts are skipped too.

**Smallest fix.** Scan loaded alumni as well as current students for owed threads and due memories. [BunnyboardModal.tsx:2562](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/views/BunnyboardModal.tsx#L2562) · [bunnyfeedsThreads.ts:85](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/bunnyfeedsThreads.ts#L85) · [bunnyfeedsMemory.ts:60](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/bunnyfeedsMemory.ts#L60)

### 10. Two characters with the same first name can be swapped into a photo or tag

**Wrong in play · Confirmed.** Put a poster beside one of two known friends who share a first name. Core passes the nearby friend's first name, and both mods match it against everyone they know. Either can pick the absent friend.

**Smallest fix.** Pass the nearby characters' IDs alongside their display names and use IDs for both selections. [npc.ts:383](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/loop/npc.ts#L383) · [photoGroup.ts:58](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/photoGroup.ts#L58) · [bunnyfeedsTags.ts:30](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/bunnyfeedsTags.ts#L30)

### 11. Opening tags can apply to photo posts or be consumed by an unrelated late post

**Wrong in play · Confirmed.** The prompt limits caption tags to text posts, but filing accepts the tag whenever the text contains the planned key. It also consumes the plan by poster and date before Photo stamps a late post with its source scene's date. A late post from the same author can therefore spend the pending opening's tag.

**Smallest fix.** Give filing an explicit opening identity and apply its tag plan only to the corresponding text post. [bunnyfeedsTags.ts:86](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/bunnyfeedsTags.ts#L86) · [bunnyfeeds.ts:283](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/modEntries/bunnyfeeds.ts#L283)

### 12. Bunnyfeeds loses the cast of new group photos in later conversations

**Wrong in play · Confirmed.** Open a thread under a new group shot or talk to its poster about it. Photo saves the participants in `companions` and can save a photographer who is outside the frame. Bunnyfeeds reads only legacy `with`, and its recent-post prompt describes the picture as showing the poster. A by-poster shot can therefore be described as a picture of the person who took it.

**Smallest fix.** Read `companions` with a legacy `with` fallback and use `sceneShot.people` when present to identify who is pictured. [bunnyfeedsPicture.ts:20](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/bunnyfeedsPicture.ts#L20) · [bunnyfeeds.ts:133](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/modEntries/bunnyfeeds.ts#L133)

### 13. The two-picture limit is enforced only in the prompt

**Minor · Confirmed.** If a slot-intro answer supplies a valid `image` on a third post, Photo reserves and renders that picture too. The Photo guide promises a two-picture maximum.

**Smallest fix.** Keep the selected poster IDs with the opening and accept opening images only for those posters. [photoGroup.ts:147](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/stores/photoGroup.ts#L147) · [photo-feature.ts:201](https://github.com/naudh1r/venus-university/blob/a2a44c5605b0f5a65a33e9075700dfc6f8d9afca/src/renderer/modEntries/photo-feature.ts#L201)

## What looked sound

- Legacy Photo and Bunnyfeeds record migrations preserve native fields and other mods' slices.
- A slot-intro picture whose reserved filename is already saved can recover a landed file and release the held post without rendering again.
- Redraw commits the completed replacement under the existing filename, with recovery for an interrupted image and sidecar swap.
- Bunnyfeeds distinguishes evening replies that can show during a held night from replies to comments written during the hold. Those wait for morning.
