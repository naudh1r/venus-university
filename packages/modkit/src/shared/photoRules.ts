import { sharedModOn } from './modRules'

/** A picture a mod is about to draw, for the others to have a say in. */
export type PhotoAsk =
  /** One `charId` attaches to a text; `caption` is what it is to show. */
  | { spot: 'text'; charId: string; caption: string }
  /** One on a post of `charId`'s, for everybody to see. */
  | { spot: 'post'; charId: string; caption: string }
  /** Any made of a scene once it is over, on the feed or in a chat, and words about it alone. */
  | { spot: 'scene'; date: number; time: 0 | 1; cast: readonly string[] }

/**
 * `none` keeps it from being made. The other is for a text's picture with a child in it, the
 * sender's own (`family`) or by itself (`child`): an ordinary, fully dressed one or none at all,
 * however it is asked for or redrawn. `look` is a sentence on how the child looks, for its caption.
 */
export type PhotoRule = 'none' | { with: 'family' | 'child'; look?: string }

const rules = new Map<string, (ask: PhotoAsk) => PhotoRule | undefined>()

/**
 * What the pictures another mod draws have to keep to. Register once, as the mod loads: one rule
 * per mod, and a second replaces it. It is asked only while the mod is on. @since 0.8.0
 */
export function registerPhotoRule(modId: string, rule: (ask: PhotoAsk) => PhotoRule | undefined): void {
  rules.set(modId, rule)
}

/**
 * For the mod that draws a picture: the strictest rule the others have for it. A rule that throws
 * counts as `none`, as whoever meant to hold the picture back could not say so. @since 0.8.0
 */
export function photoRuleFor(ask: PhotoAsk): PhotoRule | undefined {
  let strictest: PhotoRule | undefined
  for (const [modId, rule] of rules) {
    if (!sharedModOn(modId)) continue
    try {
      const said = rule(ask)
      if (said === 'none') return 'none'
      if (said) strictest ??= said
    } catch (error) {
      console.warn(`[mods] ${modId}: its photo rule failed`, error)
      return 'none'
    }
  }
  return strictest
}
