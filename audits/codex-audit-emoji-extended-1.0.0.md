# Emoji Extended 1.0.0 · performance and rendering audit

## 1. Run results

Reviewed the standalone README first, then the kit guidance in CLAUDE.md, DESIGN_GUIDE.md and UI_STYLE_GUIDE.md. Source references below use [vx-mods b5a6c31](https://github.com/naudh1r/vx-mods/tree/b5a6c31/emoji-extended), relative to src unless specified. Ran checks in [venus-university b1f3502c](https://github.com/naudh1r/venus-university/tree/b1f3502c) on mod/emoji-extended-kit. The picker and text components differ only in import paths. Prefs, CSS and data match byte for byte.

Linux, Node 24.19.0, sparse checkout including source, tests and asset JSON. npm ci installed 434 packages with a writable temporary cache. npm run typecheck passed all three projects. npm test finished in 141.56 s with 3,192 passed, four skipped and one expected Linux failure across 239 files. No further failures in the emoji or kit tests or elsewhere. The sole failure was test/mainServices.test.ts:188, “refuses every name that lands anywhere else, and refuses it permanently” — AssertionError: expected undefined to match object { code: 'COMFY_OUTPUT_PATH_INVALID' }.

Setup details for reproducing the final run — the first sparse pass lacked supporters, pose and quickstart JSON (TS2307). I included the asset JSON, supplied the matching Electron 43.7.0 Linux distribution via ELECTRON_OVERRIDE_DIST_PATH after the automatic download failed, and enabled execution on the temporary dependency node_modules/7zip-bin/linux/x64/7za after archive errors such as “Could not write …/out.zip.…tmp.” An earlier loaded run also flagged npcRelationships. Superseded runs were interrupted. No project files were patched.

The browser checks below use an isolated Linux Chromium harness. Windows font appearance, native IME and the packaged Electron frame timeline remain unverified. No other mod was inspected.

## 2. Findings and priorities

Costs are relative implementation effort. Small means a local change, medium includes interaction or cross-state testing. Optional also marks checks where keeping the current implementation is reasonable.

### Hook coverage and switching

- **Optional · keep the integration.** Repository-wide call search and source trace in kit src/renderer. views/BunnyboardModal.tsx:1478–1533 is the only core tool mount. components/TextSpots.tsx:11–28,33–73,97–100 subscribe to switches and resolve the first active tool, text renderer and bare predicate (packages/modkit/src/renderer/hooks.ts:372–388,848–855). With no competing provider, disabling replaces the tool with the eight append buttons, restores plain rendering and normal bubbles and unmounts the portal. Re-enabling starts closed with retained preferences. This is a lifecycle trace, not a live game toggle test.
- **Optional · document the boundary, small.** BunnyboardModal.tsx:1543–1570 calls bare even for system lines, then bypasses custom text for them. Ordinary messages use SentText, non-bare player messages with a receipt use ReceiptSentText. A bare message also loses that receipt. TextSpots.tsx:39–64 adds a layout read and ResizeObserver for custom receipt rendering, disconnected on cleanup. Feed posts at 2014,2096 pass no big override, so emoji-only posts also enlarge. The chat card at 497,740 draws previewOf directly. No core big=false or notification renderer using this hook was found. At 2099 and components/PostSpots.tsx:25–30 the comment view belongs to a provider. Bunnyfeeds' field, comments and any external previews therefore cannot be verified from core. A caller supplying big=false gets inline sizing, never jumbo. Avoid promising coverage for every preview.

### Text cost and correctness

- **Should fix · small, largest CPU saving.** EmojiText.tsx:12–34,42–54 and renderer.ts:19. The segmenter is created once per module instance. Every runsOf grapheme gets a regex test, including ordinary letters. emojiOnly materializes segments, maps and filters before checking the count. A mixed bubble pays twice for that predicate (bare and Text), then segments a third time for runs. Posts normally pay two passes, previews one, jumbo bubbles two predicate passes. Stream the predicate, stop on the first ordinary grapheme or fourth emoji, and return plain text immediately for ASCII-only input. Preserve the full Unicode path for keycaps. Avoid a global message cache. See §3.
- **Optional · leave keys and subscriptions alone.** EmojiText.tsx:42–54 has no state or subscriptions. Index keys are safe for these stateless spans and fragments, though editing an early run can replace subsequent nodes. The component executes when its caller renders. MessageBubble and FeedPost are memoized (BunnyboardModal.tsx:1543,2014). Typing or changing tone adds no independent subscription to the thread. The timings below apply to actual renders, not every keystroke.

**Node probes** against EmojiText.tsx:12–34,42–54. “Big” also means bare when used as a normal message.

| Input | Observed | Assessment |
|---|---|---|
| 👨‍👩‍👧‍👦, 1️⃣, #️⃣, 👍🏽 individually | Each one big grapheme | Correct |
| ❤, ©, ™, 1 individually | Text | Correct per README |
| ❤️ | Big | Correct |
| 🇺🇸 and England black flag plus subdivision tags | Big | Classification works independently of font support |
| 🏁 🚩 🎌 🏴 🏳️ 🏳️‍🌈 🏳️‍⚧️ 🏴‍☠️ individually | All big | Retained flags work |
| 🇦 alone | Big | False positive for a complete flag |
| 😂! | Emoji run then punctuation, normal bubble | Correct |
| 😂 plus combining acute | One big cluster including accent | Keeps the cluster intact, permissive for a nonstandard sequence |
| 😂 then newline, space and 😂 | Big | Internal whitespace ignored for count, retained in output |
| 😂 plus trailing space, or surrounding whitespace | Big, outer whitespace trimmed | Display loses edge whitespace |
| 😂 caption, or four 😂 | Inline, normal bubble | Correct |
| a plus ZWJ, a plus FE0F, a plus U+20E3 | Each big | Three false positives, including ordinary joiner-bearing text |
| ☕ plus FE0E | Big | Explicit text presentation ignored |

- **Should fix · small to medium.** EmojiText.tsx:12–13. Require a plausible emoji base before treating selectors or joiners as evidence, validate keycap bases, handle regional pairs before Emoji_Presentation (which already includes lone indicators), and honor text selectors. Preserve valid tag and family sequences. This avoids removing bubbles around ordinary writing. A combining accent alone need not disqualify a real emoji.
- **Optional · keep native inline text.** EmojiText.css:5–17, EmojiText.tsx:43–53, kit vu_styles/Bunnyboard.css:510–519,589–592 and window.css:14–24. Inline 1.3em with zero line height and a 0.1em downward shift preserves the parent line box. Ink can overlap tight lines. Ordinary spans permit breaks between emoji under pre-wrap and anywhere wrapping. Jumbo uses a 2.6em inline block at 1.15 line height. Internal newlines survive in bubbles. The app suppresses body selection, so ordinary drag-copy of these bubbles is unavailable. Where selection is enabled, inline text nodes preserve the input, while jumbo trim removes edge whitespace. No image substitutions enter saved text. These are CSS and DOM conclusions, not Windows clipboard or baseline measurements.

### Composer and panel

- **Should fix · small.** renderer.ts:5–17, EmojiPicker.css:6–30, Bunnyboard.css:640–663. Suspense initially contributes nothing. Chromium measured a 66 px field contraction (52 plus 14 gap), Send stayed anchored. The :has rule also reduces vertical padding by 3 px total and a draft can rewrap. Reserve an inert same-class 52 px slot with matching field styling available before lazy CSS. This stabilizes the first composer without preloading the grid.
- **Optional · keep catalogue lazy.** EmojiPicker.tsx:179–184,288–324,464–485. The smiley already loaded the picker. A click mounts the portal and empty fixed grid, then an effect imports a cached promise, evaluates the data module and builds a glyph map per mount. Recent first renders as text, then pictures arrive. There is a possible blank interval, no grid-height jump. Source JSON may ship as JavaScript. A rejected import stays cached with no retry or error UI. Small improvement if observed in production — clear on rejection and show retry. Hover/focus warming would move module work earlier for interested players. Idle preload charges every composer user even without opening. Neither requires boot work. Map creation stays on open unless shared. Measure packaged latency before adding either.
- **Must fix · medium.** EmojiPicker.tsx:235–257,276–283, EmojiPicker.css:41–54 and kit stage.css:22–26. The stage portal escapes short post and nested scroller clipping, but right-aligns 372 px above the button with a 10 px gap and no bounds check. Near the left edge it crosses the left boundary, near the top it loses search and controls. Right and bottom anchors fit when the button itself is inside and there is room above and left. Chromium reproduced clipping at three scales (§3). Clamp horizontally, measure height, flip below when needed and clamp vertically in stage coordinates. Keep the rect/offset scale correction. Resize and captured scroll reposition it, pure layout shifts without either can leave it behind. Ignore scroll events originating inside the grid to avoid redundant rect reads. The same geometry applies if a comment box mounts the tool.
- **Should fix · small within the mod.** EmojiPicker.tsx:270–272,384–406,510–511 and BunnyboardModal.tsx:1480–1512. Mouse-down prevention preserves existing focus. Selection replacement and UTF-16 caret math worked in Chromium. Ctrl+Z did not undo the state-driven pick. No textarea maxLength or insertion cap here. Enter in search prevents sending but leaves focus in search, and can pick during IME confirmation. Guard composing Enter, including platform-specific confirmation events. The host field also has no composition guard on Enter. The tool gets only dead and onPick, so reliable native undo, limit enforcement, field refocus and host IME handling are caller concerns. Avoid reaching into a specific composer by ID.

### Grid, storage and lifetime

- **Optional · keep windowing.** EmojiPicker.tsx:169–174,326–333,375–379,464–484 and EmojiPicker.css:125–139,153–158. Eight columns, 42 px cells, a 264 px viewport including 8/22 padding. Seven rows plus three each side means at most 104 buttons, fewer at either end. The floor calculation ignores top padding, covered by overscan. Spacers span all columns. Fixed CSS units survive stage zoom. Revisit both constants if row height or viewport becomes responsive. People, search and scroll jumps matched the arithmetic (§3). A thumb jump beyond overscan can outrun React for a frame. Tab and query effects reset after commit, so old offsets can briefly yield an empty slice or oversized leading gap on shorter lists. If visible, reset synchronously before paint (small). Keys are base glyphs, unique across the 1,609 entries. Reusing a glyph across views is safe for stateless cells.
- **Optional · no debounce.** EmojiPicker.tsx:308–324,338–341,473–518. Memoized results rescan all names on each distinct normalized query, splitting words, also when recent changes during search. The measured filter is cheap. Tone changes revisit mounted entries, but stable props let memo skip unchanged non-toneable cells. Mounted toneable cells update and may render again on image arrival. Offscreen entries incur no drawing. No case for a new search index.
- **Should fix · medium.** EmojiPicker.tsx:133–160,176–177,335–373. Each new rendition leaves a blob URL in a module Map without revocation. Normal ceiling is roughly 1,609 + 5 × 298 = 3,099 pictures. At 64² RGBA that's 48.4 MiB if all decoded simultaneously, not a measured heap size. Encoded blobs persist, browser decode caches vary. Bound the cache and revoke evicted URLs once unused. The 4 ms loop budgets submissions only. A null context or null blob never releases drawing membership. On fast close/reopen or scroll, a new view skips in-flight glyphs while the old callback caches them without notifying the new view. Text remains usable but can persist until another render. Clear pending on failure and notify current consumers on completion.
- **Should fix · small.** emojiPrefs.ts:26–48,60–89 and EmojiPicker.tsx:384–386,417,433. One read on picker module evaluation. Every pick and tone choice writes synchronously, even duplicates, never mere typing or scrolling. Both storage operations catch failures and memory still updates. Chromium worked with reads and writes forced to throw. A stored tone of 1.5 passes range checks, indexes no modifier and makes String.fromCodePoint throw while rendering the hand. Require an integer. Deduplicate stored recent strings to protect keys. Skipping identical writes is optional.
- **Should fix · small.** EmojiPicker.tsx:215–257,299–305,367–373, emojiPrefs.ts:72–80 and kit components/useModalShell.ts:86–106. Source trace shows outside mousedown, captured scroll, resize, dismissal registration for Escape/right-click and subscriptions paired with cleanup. Closing or unmounting cancels queued frames and guards late catalogue updates. Submitted encodes may finish and populate the retained cache. No perpetual loop found. A disabled button hides the panel but retains open=true, so clearing dead can resurrect it. Reset open on disable and check reused composers on thread transitions. A real unmount discards local state.

### Windows coverage

**Should fix · small documentation change, medium validation.** scripts/emojiData.mjs:8,21,35–52 limits offers to 15.0, excludes country and subdivision flags and requires all five simple tones. EmojiText.tsx:12–16 does no catalogue lookup. AI text can therefore enlarge an unsupported glyph, show a missing-glyph box or fallback face, split a new ZWJ into older symbols, or show regional letters and plain black flags. The canvas may crop wide fallback sequences. Keep 15.0 as a conservative picker floor for supported installations. It is not a reliable statement of the maximum on every updated Windows 11 build. Microsoft documents [Emoji 15.1 in KB5035942](https://support.microsoft.com/help/5035942). I could not retrieve the live support page or verify current Segoe UI Emoji builds here. Before raising the cap, compare the oldest supported and current patched systems with 15.0 shaking face, 15.1 horizontal head shake and 16.0 face with bags under eyes in both text and canvas. Check actual combined artwork, not just nonzero width.

## 3. Measurements and limits

**Node, microseconds per string.** Temporary esbuild transpilation of kit EmojiText.tsx with CSS omitted and private helpers exposed in memory, production React JSX, performance.now, median of seven batches of 250 calls per case, two runs on this shared machine. Ranges show run-to-run noise. Plain return was under 0.1 µs, a lower bound. Bubble means bare plus EmojiText. No reconciliation, layout, receipt observer, paint or AI work included.

| Input | emojiOnly | runsOf | Text default | Bubble | Extra for 200 similar bubbles |
|---|---:|---:|---:|---:|---:|
| hello there! | 7–22 | 3–4 | 8–9 | 12–13 | 2.3–2.6 ms |
| hello 😂! | 3 | 2–3 | 8 | 12–14 | 2.4–2.8 ms |
| hello there! × 50 | 67–114 | 53–111 | 121–240 | 181–340 | 36–68 ms |
| a😂 × 40 | 12–22 | 13–14 | 25–32 | 41–43 | 8.2–8.6 ms |
| 👍🏽 ❤️ | 2.5–2.8 | 4–14 | 4–15 | 8–32 | 1.5–6.4 ms |

These are extrapolations for a full redraw. Independent medians need not add. The long plain case makes early exit worthwhile. Same method, 200 calls per batch on the actual 42,667 bytes — raw JSON.parse 0.21–0.27 ms, parse plus flatten and Map 0.37–0.41 ms, exact filter for “hea” 0.22–0.24 ms. These isolate data work, not chunk I/O.

**Chromium, two cold page loads.** Temporary minified split esbuild harness with actual kit lazy entry, picker, prefs, text, extracted Composer and React state. Stubbed hook registration, dismissal and gesture helpers and Send, simulated flex layout and stage with picker CSS. MutationObserver measured DOM arrivals, not pixels on screen. Smiley arrived about 300 ms after textarea. Field 539 → 473 px, Send x=553 throughout. From programmatic click, grid shell 14–66 ms, first button 25–87 ms, first img 76–174 ms. A blank frame is plausible. These local HTTP samples cannot establish Electron paint latency.

With storage throwing, typed abcd, selected bc and clicked 😂. Got a😂d, caret 3, textarea focused. Ctrl+Z left a😂d. Enter on “hea” left INPUT focused. People had 363 items, 46 rows, 1,962 px scroll height at offsets 0, 1,698 and 840 after 150 ms settling. At 840 there were 106 children including two spacers. Search reset to 0 with 47 results and 282 px height. Moving the narrow fixture near top left and dispatching resize at 0.75/1/1.25 scale put the panel about 175/233/291 px left and 302/402/503 px above the stage. Right/bottom behavior is inferred from geometry. No frame-by-frame fast-scroll, real zoom, heap or Windows GPU capture.

## 4. What to borrow from Discord and Messenger

**Keep system art.** Discord-style Twemoji gives stable cross-machine artwork. Messenger's proprietary Facebook artwork has no reuse grant here. [Twemoji graphics](https://github.com/jdecked/twemoji#license) require [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) credit, source, licence link and changes identified. Include these in the distributed mod and accessible credits. For scale I ZIP-deflated the 3,720 SVG files from [@twemoji/svg 15.0.0](https://registry.npmjs.org/@twemoji/svg/-/svg-15.0.0.tgz) with Python zipfile in the kit workspace. They added 4,017,212 bytes before any mapping or integration. A subset would differ.

Local images could replace grid canvas encoding but still require lookup, loading and decode. An atlas reduces requests at the cost of larger shared textures, scaling and variant bookkeeping. Sent text currently groups adjacent glyphs in one span. Images need per-cluster mapping, selector and tone normalization, sizing, fallback and accessible text, plus copy and wrapping checks. The same AI string would look different outside these hooks. This phone benefits more from matching the game than from a separate art set. No network fetch at play time or new runtime dependency is justified.

The following are **optional** except keyboard access, which is a **should fix**. Ratings reflect the small desktop phone and short exchanges.

| Borrow or keep | Value / effort | Mod surface, hook feasibility and recommendation |
|---|---|---|
| Discord-style completed :shortcode: | Low / medium | EmojiPicker catalogue aliases can work in panel search. emojiTool cannot read or replace draft tokens. EmojiText substitution would leave the AI reading literal codes. Skip composer expansion. |
| Discord-style :smi popup | Medium / high | Picker search can suggest inside its own input. No draft events or caret rectangle via emojiTool. Skip live composer popup. |
| Hover and focus preview | High / small | EmojiCell already has the accessible name. Show that name and a derived alias in a reserved panel area via emojiTool. Avoid resizing on hover. |
| Frequent plus recent | Medium / medium | emojiPrefs and Recent through emojiTool can keep capped counts with age decay. Last 24 is predictable and cheap. Keep until repeat use warrants ranking. |
| Sticky groups in one list | Low / high | Possible inside EmojiPanel. Headers complicate row arithmetic and consume scarce height. Keep tabs. |
| Arrow navigation | High / medium | EmojiPanel and EmojiCell can use one focus target, logical index, eight-column arrows, scroll before focusing, Enter to pick and Escape to dismiss. Provide a route from search independent of app Tab handling. Fits desktop use. |
| Per-emoji long press | Low / medium | Toneable cells and tonedEmoji can override one pick via onPick. Needs click suppression and a keyboard alternative. Keep the global hand for now. |
| Messenger-style :) and <3 conversion | Low / medium | Same draft limitation as shortcodes. Display-only conversion in EmojiText would change the apparent prose. Leave intentional punctuation alone. |
| Jumbo threshold | Low / small | EmojiText BIG_AT_MOST and shared bare predicate already control it. Discord's roughly 27 could fill a phone screen. Messenger's lone large emoji is restrained but loses expressive pairs. Keep one to three and honor big=false. |
| Message reactions | Outside current hooks | emojiTool and sentText do not support reactions. A new hook would be needed. |

## 5. For naudh1r

1. Keep the entire panel reachable at stage edges and reserve the smiley slot before loading.
2. Stop scanning ordinary messages as soon as possible. Long threads offer the clearest measured gain.
3. Reject fractional tones, protect IME confirmation and tighten false-positive jumbo detection.
4. Bound picture retention and make pending draws recoverable across close and reopen.
5. Borrow keyboard navigation and name previews. Keep native art, tabs and the current jumbo limit.
