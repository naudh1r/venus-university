import type { Character } from '@vx/modkit/shared'
import type { PhotoGender } from './photoGender'
import type { PhotoSidecar } from './photoTypes'

export const PLAYER_LOOK_FIELDS = ['head', 'headAccessories', 'body', 'upperBody'] as const
export const SCENE_LOOK_FIELDS = ['lowerBody', 'nudeBody'] as const
const ALL_LOOK_FIELDS = [...PLAYER_LOOK_FIELDS, ...SCENE_LOOK_FIELDS] as const
export type PlayerLookField = (typeof ALL_LOOK_FIELDS)[number]
export const PLAYER_LOOK_LIMIT = 320
export const PLAYER_PORTRAIT_FILES = ['look.json', 'portrait.webp', 'portrait.png', 'portrait.json'] as const
export type PlayerPortraitFile = (typeof PLAYER_PORTRAIT_FILES)[number]

export interface PlayerLook extends Record<(typeof PLAYER_LOOK_FIELDS)[number], string> {
  schemaVersion: 1
  lowerBody?: string
  nudeBody?: string
  locks: Partial<Record<PlayerLookField, boolean>>
  lora?: Character['lora']
  drawAs?: PhotoGender
}

export interface PlayerPortraitSidecar extends PhotoSidecar {
  look: PlayerLook
}

export interface PlayerPortrait {
  bytes: Uint8Array
  mime: 'image/png' | 'image/webp'
  info: PlayerPortraitSidecar | null
}

export interface PlayerPortraitDraw {
  look: PlayerLook
  gender: PhotoGender
  name: string
  sameSeed: boolean
  skipLora?: boolean
  /** The prompts edited in the portrait's info panel, used in place of the look's own. */
  prompts?: { positive: string; negative: string }
}

const SAFE_TAG_TEXT = /^[\p{L}\p{M}\p{N} _,.:()\\'’-]*$/u
const UNCLOTHED = /\b(?:nude|nudity|naked|topless|bottomless|shirtless|undressed|undressing|unclothed|nudist|nsfw|explicit|uncensored|nipples?|areolae?|pussy|penis|genitals?|underboob|sideboob|bare (?:chest|breasts)|breasts out|no (?:shirt|top|clothes|bra)|without (?:any |a )?(?:clothes|clothing|shirt|top)|stripping|transparent (?:clothes|clothing|shirt|top)|see[ -]through|lingerie)\b/i

/** The first word that would undress the portrait, as written in the field. */
export function unclothedWordIn(text: string): string | null {
  return UNCLOTHED.exec(text.replace(/_/g, ' '))?.[0] ?? null
}

export const PLAYER_PROMPT_LIMIT = 8000

/** Edited prompts a portrait can be drawn from, or null when they would undress it. */
export function parsePlayerPrompts(value: unknown): { positive: string; negative: string } | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null
  const { positive, negative } = value as Record<string, unknown>
  if (typeof positive !== 'string' || typeof negative !== 'string' || !positive.trim() ||
      positive.length > PLAYER_PROMPT_LIMIT || negative.length > PLAYER_PROMPT_LIMIT ||
      unclothedWordIn(positive)) return null
  return { positive, negative }
}

/** Why a field cannot be saved, for the player; null when it can. */
export function playerLookFieldProblem(text: string, field?: PlayerLookField): string | null {
  if (text.length > PLAYER_LOOK_LIMIT) return `Keep each field under ${PLAYER_LOOK_LIMIT} characters.`
  if (!SAFE_TAG_TEXT.test(text)) return 'Use letters, numbers, commas and the usual tag marks only.'
  const word = field === 'nudeBody' ? null : unclothedWordIn(text)
  return word ? `Your portrait is always clothed, so “${word}” can’t be used.` : null
}

/** A blank look still draws in a plain top. */
export function emptyPlayerLook(): PlayerLook {
  return { schemaVersion: 1, head: '', headAccessories: '', body: '', upperBody: '', locks: {} }
}

/** Reads the current fields and leaves newer fields for their own readers. */
export function parsePlayerLook(value: unknown): PlayerLook | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null
  const raw = value as Record<string, unknown>
  if (raw.schemaVersion !== 1 || !raw.locks || typeof raw.locks !== 'object' || Array.isArray(raw.locks)) return null
  const locks = raw.locks as Record<string, unknown>
  const look = emptyPlayerLook()
  for (const field of ALL_LOOK_FIELDS) {
    const text = raw[field]
    const lock = locks[field]
    if (lock !== undefined && typeof lock !== 'boolean') return null
    if (text !== undefined || field !== 'lowerBody' && field !== 'nudeBody') {
      if (typeof text !== 'string' || playerLookFieldProblem(text, field)) return null
      look[field] = text
    }
    if (typeof lock === 'boolean') look.locks[field] = lock
  }
  if (raw.drawAs !== undefined) {
    if (raw.drawAs !== 'female' && raw.drawAs !== 'male') return null
    look.drawAs = raw.drawAs
  }
  if (raw.lora !== undefined) {
    if (!raw.lora || typeof raw.lora !== 'object' || Array.isArray(raw.lora)) return null
    const { name, weight } = raw.lora as Record<string, unknown>
    if (typeof name !== 'string' || name.length > 512 || !name.trim() ||
        /[\x00-\x1f\x7f]/.test(name) || (weight !== undefined &&
        (typeof weight !== 'number' || !Number.isFinite(weight) || weight < -10 || weight > 10))) return null
    look.lora = { name, ...(typeof weight === 'number' ? { weight } : {}) }
  }
  return look
}

/** Builds the subject accepted by the ordinary photo prompt builders. */
export function playerPerson(look: PlayerLook, gender: PhotoGender, name: string): Character {
  const tags = (text: string): string[] => text.split(',').map(tag => tag.trim()).filter(Boolean)
  const outfit = tags(look.upperBody)
  if (!outfit.some(tag => /shirt|blouse|sweater|hoodie|cardigan|jacket|vest|coat|uniform|top|dress/i.test(tag))) {
    outfit.unshift('crew_neck_shirt')
  }
  return {
    schemaVersion: 3, charId: 'player', firstName: name, lastName: '',
    ...(gender === 'male' ? { gender } : {}),
    personality: '', behavior: { withStrangers: '', withFriends: '', withCrush: '', withLover: '', withEnemy: '' },
    backstory: '', datingHistory: '', datingPreference: '', kinks: '', isVirgin: false,
    likes: [], dislikes: [], giftPreferences: { liked: [], disliked: [] }, traits: [],
    preferredStat: 'heart', height: 1, generationSeed: 0, seedFollowsMain: {}, setSeeds: {},
    baseAppearance: tags([look.head, look.headAccessories, look.body].join(',')),
    pose: '', outfit, peOutfit: [], swimOutfit: [],
    expressionTags: { neutral: [], happy: [], sad: [], angry: [], surprised: [], embarrassed: [], aroused: [] },
    negativeTags: ['nude', 'completely_nude', 'naked', 'topless', 'bottomless', 'bare_chest',
      'nipples', 'areolae', 'pussy', 'penis', 'genitals', 'breasts_out', 'undressing', 'see-through'],
    ...(look.lora ? { lora: look.lora } : {}),
    roomPrompt: ''
  }
}

// The game's character-creation vocabularies, kept here so Photo builds from the kit alone.
const HAIR_COLORS = ['aqua', 'black', 'blonde', 'blue', 'brown', 'green', 'grey', 'orange', 'pink', 'purple', 'red', 'white']
const EYE_COLORS = ['aqua', 'black', 'blue', 'brown', 'green', 'grey', 'orange', 'pink', 'purple', 'red', 'yellow']
const SHADES = ['light', 'dark']
const HAIR_LENGTHS = ['very_short', 'short', 'medium', 'long']
const HAIR_TEXTURES = ['straight', 'wavy', 'curly', 'messy']
const MALE_HAIR_TEXTURES = [...HAIR_TEXTURES, 'spiked']
const HAIR_STYLES = ['bob_cut', 'bowl_cut', 'hime_cut', 'pixie_cut', 'wolf_cut', 'inverted_bob', 'high_ponytail',
  'low_ponytail', 'side_ponytail', 'twintails', 'low_twintails', 'single_braid', 'twin_braids', 'double_bun',
  'single_hair_bun', 'one_side_up', 'two_side_up', 'drill_hair']
const MALE_HAIR_STYLES = ['undercut', 'parted_hair', 'bowl_cut', 'pixie_cut', 'buzz_cut', 'crew_cut',
  'hair_slicked_back', 'ponytail', 'wolf_cut', 'mullet']
const HAIR_BANGS = ['blunt_bangs', 'swept_bangs', 'parted_bangs', 'crossed_bangs', 'hair_between_eyes',
  'hair_over_one_eye', 'sidelocks']
const FACIAL_HAIR = ['stubble', 'beard', 'goatee', 'mustache']
const HEAD_ACCESSORIES = ['hairband', 'headband', 'hair_ribbon', 'hair_bow', 'hairclip', 'hair_flower',
  'hair_ornament', 'glasses', 'earrings', 'ear_piercing']
const MALE_HEAD_ACCESSORIES = ['headband', 'hairclip', 'hair_ornament', 'glasses', 'earrings', 'ear_piercing']
const SKIN_TAGS = ['tan', 'dark-skinned_female', 'freckles']
const MALE_SKIN_TAGS = ['tan', 'dark-skinned_male', 'freckles']
const MALE_BUILDS = ['muscular_male', 'bishounen']
const TOPS = {
  male: ['white_shirt, denim_jacket', 'grey_hoodie', 'blue_button-up_shirt', 'black_sweater', 'green_t-shirt',
    'collared_shirt, cardigan', 'black_jacket, white_t-shirt', 'striped_shirt', 'polo_shirt', 'turtleneck'],
  female: ['white_blouse, cardigan', 'blue_sweater', 'green_hoodie', 'black_turtleneck', 'striped_shirt, denim_jacket',
    'off-shoulder_sweater', 'collared_shirt, sweater_vest', 'white_t-shirt, open_jacket', 'pink_cardigan', 'sundress']
} as const

const BOTTOMS = {
  male: ['jeans, sneakers', 'black_trousers, leather_shoes', 'chinos, loafers', 'cargo_pants, boots', 'shorts, trainers'],
  female: ['pleated_skirt, loafers', 'jeans, sneakers', 'long_skirt, ankle_boots', 'wide-leg_trousers, flats', 'shorts, trainers']
} as const
const NUDE_BODY = {
  male: ['male_pubic_hair', 'trimmed_pubic_hair', 'shaved_pubic_hair'],
  female: ['female_pubic_hair', 'trimmed_pubic_hair', 'shaved_pubic_hair']
} as const

/** Rolls one field from the game's own character vocabularies. */
export function rollPlayerLookField(field: PlayerLookField, gender: PhotoGender, rand = Math.random): string {
  const male = gender === 'male'
  const pick = (items: readonly string[]): string => items[Math.floor(rand() * items.length)]
  const maybe = (items: readonly string[], odds: number): string => rand() < odds ? pick(items) : ''
  switch (field) {
    case 'head': {
      const hair = pick(HAIR_COLORS)
      const shade = ['black', 'white', 'blonde', 'grey'].includes(hair) ? '' : maybe(SHADES, 0.25)
      return [
      `${shade ? `${shade}_` : ''}${hair}_hair`, `${pick(HAIR_LENGTHS)}_hair`,
      `${pick(male ? MALE_HAIR_TEXTURES : HAIR_TEXTURES)}_hair`, maybe(male ? MALE_HAIR_STYLES : HAIR_STYLES, 0.5),
      maybe(HAIR_BANGS, 0.5), `${pick(EYE_COLORS)}_eyes`, male ? maybe(FACIAL_HAIR, 0.3) : ''
      ].filter(Boolean).join(', ')
    }
    case 'headAccessories': return maybe(male ? MALE_HEAD_ACCESSORIES : HEAD_ACCESSORIES, 0.5)
    case 'body': return [
      maybe(male ? MALE_SKIN_TAGS : SKIN_TAGS, 0.4),
      male ? maybe(MALE_BUILDS, 0.6) : pick(['small_breasts', 'medium_breasts', 'large_breasts']),
      maybe(['tall', 'short'], 0.4)
    ].filter(Boolean).join(', ')
    case 'upperBody': return pick(TOPS[gender])
    case 'lowerBody': return pick(BOTTOMS[gender])
    case 'nudeBody': return pick(NUDE_BODY[gender])
  }
}
/** Rolls the unlocked fields in place on a new look. */
export function rerollPlayerLook(
  look: PlayerLook, gender: PhotoGender, rand = Math.random,
  fields: readonly PlayerLookField[] = PLAYER_LOOK_FIELDS
): PlayerLook {
  const next = { ...look }
  for (const field of fields) {
    if (!look.locks[field]) next[field] = rollPlayerLookField(field, gender, rand)
  }
  return next
}
