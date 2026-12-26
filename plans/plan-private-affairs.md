# Private Affairs

Planning only. The first milestone is a dedicated Velvet tab in BunnyShop.
A player should be able to buy an item, see it in My stuff, save, reload and
still own it. This milestone ends there. It adds no AI calls or gameplay effects.

Private Affairs (`private-affairs`, by naudh1r) will be a standalone mod in
`naudh1r/vx-mods` on `dev/private-affairs`. Velvet is its vendor. Follow
[After Hours](https://github.com/naudh1r/vx-mods/tree/main/after-hours) for
the mod specification, renderer entry, separate rules and text, scoped CSS,
tests beside the source and packaging. Keep this branch for notes.

## 1. Establish the shop extension point

Before coding, refresh branch tips and check the official
[modding guide](https://github.com/venus-extracurriculars/build/blob/core/MODDING.md),
kit changelog, hook table and game source. The review baseline was official
core 99623dd2, main 7e9fb48c, fork main-next bd51f6b0 and vx-mods 685338da.

On main-next, [ShopModal](https://github.com/naudh1r/venus-university/blob/bd51f6b0/src/renderer/views/ShopModal.tsx)
builds tabs from SHOPS. [Shop definitions](https://github.com/naudh1r/venus-university/blob/bd51f6b0/src/shared/shop.ts)
resolve products and random gifts from SHOP_CATALOG. InventoryModal looks
items up by ID. ItemCard renders emoji. A separate mod panel could display
products but would miss the native tabs and purchase flow. No public vendor
registration hook was found in ModKit 0.7.0.

**Approval needed before core edits.** Recheck alternatives first. If still
needed, develop a generic extension separately on the fork, proposed branch
`core/modkit-shop-vendors`. Test integration against main-next. Keep any future
upstream work isolated from fork features and all Velvet assets and rules.

- Let enabled mods supply vendor labels, blurb, optional tagline and theme,
  plus products with stable namespaced IDs, descriptions, prices and emoji.
  Validate prices and reject duplicate IDs without breaking other shops.
- Use the same definitions for browsing, confirmation and inventory lookup.
  Keep native discounts, spending and debt rules. Exclude personal items
  from gifting, random gifts and gift advice by default.
- Refresh tabs and item lists on toggles. If the selected vendor disappears,
  cancel pending purchases and return to a built-in tab. Preserve unknown
  inventory IDs and counts across saves. Verify how missing items display
  and restore them on re-enable without issuing a second purchase.
- Document the public contract and compatibility declarations. Verify that
  older kits report a missing capability cleanly. Use a neutral fixture to
  test core independently of Private Affairs.

## 2. Build the Velvet storefront

Reuse BunnyShop cards, typography, balance, purchase confirmation and My stuff.
Try plum and rose accents in both themes. Check tab overflow with multiple
vendors. Start with emoji. Decide separately whether to support bundled
illustrated icons after checking asset loading and fallback behaviour.

Proposed stock and prices for review. A purchase adds one retail package.
Decide how to track individual doses or uses before enabling consumption.

| Product | Trial price |
| --- | ---: |
| Classic condoms, three-pack | $5 |
| Premium condoms, three-pack | $10 |
| Birth control pills, one pack | $20 |
| Emergency contraception | $35 |
| Pregnancy test kit | $10 |
| Water-based lubricant | $12 |
| Massage oil | $15 |
| Vibrator | $35 |
| Satin blindfold | $12 |

### Acceptance checks

- Automated checks should cover existing vendors, two mod vendors, collisions,
  discounts applied once, cancelled purchases, repeat purchases, saved counts,
  older saves, disabling while browsing, uninstall and re-enable. Check that
  no Velvet item enters gift suggestions or random NPC gifts.
- Run affected game and kit typechecks, hook and shop tests, then build the kit.
  From vx-mods run `node .github/test-mods.mjs path/to/build` against a compatible
  checkout. Run vxmod pack and check. Update the mod README with prerequisites,
  supported actions and known limits.
- Playtest an installed package on fresh and existing saves. Buy a $5 pack
  at full price with $148 and verify $143 and one pack after reload. Repeat
  with discounts and other mods enabled, including After Hours, Photo Feature
  and Bunnyfeeds. Capture day and night storefront and inventory screenshots
  at normal and narrow widths before any push. Report playtests separately
  from automated checks.

## 3. Add item use after storefront review

Prototype an Items panel through `scenePlay`. Offer a selected item through
the existing scene prompt. Investigate structured confirmation on the existing
request before promising automatic use. A selection, mention, refusal or
ambiguous reply spends nothing. Keep a scene record of confirmed actions,
including owner, item and transcript position. Verify `sceneReplyLanded` and
`sceneCut` against retries, rewinds, regeneration and reload. Each retained
use should debit one unit exactly once. Reusable accessories stay owned.

Decide whether free-text use, automatic protection preferences and private
NPC supplies belong in the first playable version. NPC gift history does
not establish current stock. If needed, store supplies per character in a
versioned mod save field. Keep private data out of unrelated prompts.
Plan separate inventory actions for tests and ongoing contraception.

## 4. Pregnancy and consequences

These are design questions for later review. No university policy is settled.

1. Define eligible adult participants, protection rules and probabilities.
   Only confirmed eligible exposure should trigger a roll. Store outcomes
   locally so replay cannot duplicate them. Decide how to handle missing
   information, concurrent pregnancies and NPC-only encounters.
2. Map progression to verified game dates, slot transitions and semester
   breaks. Separate hidden state, symptoms, test results and who knows what.
   Discuss continuation, abortion, adoption, leave, childbirth and parenting
   scope. The pregnant character makes the decision.
3. Decide what conduct can trigger investigation, what evidence matters and
   when either, both or neither student faces discipline. Check native player
   expulsion and ending timing. Avoid leaking private events into memories,
   posts, photos or messages. Review optional integrations separately.
4. Study [semester carry](https://github.com/naudh1r/venus-university/blob/bd51f6b0/src/renderer/stores/semesterCarry.ts)
   for roster removal and preserved relationships. Graduates can return for
   Homecoming. Expelled students need a distinct departure reason. Investigate
   mid-semester scheduling, pending invitations, messages and off-campus contact
   before proposing a separate generic departure hook. Decide whether temporary
   leave and re-enrolment are in scope.

For each milestone, agree on unresolved behaviour before coding, update docs
and test save migration, toggles, rollback and mod interactions. Keep changes
separate. Pushes, version bumps, releases and PRs require explicit requests.
