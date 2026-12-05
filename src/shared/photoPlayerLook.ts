import type { Character } from '@vx/modkit/shared'
import type { PhotoGender } from './photoGender'
import type { PhotoSidecar } from './photoTypes'

export const PLAYER_LOOK_FIELDS = ['head', 'headAccessories', 'body', 'upperBody'] as const
export type PlayerLookField = (typeof PLAYER_LOOK_FIELDS)[number]
export const PLAYER_LOOK_LIMIT = 320
export const PLAYER_PORTRAIT_FILES = ['look.json', 'portrait.webp', 'portrait.png', 'portrait.json'] as const
export type PlayerPortraitFile = (typeof PLAYER_PORTRAIT_FILES)[number]

export interface PlayerLook extends Record<PlayerLookField, string> {
  schemaVersion: 1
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
}

const SAFE_TAG_TEXT = /^[\p{L}\p{M}\p{N} _,.'’-]*$/u
const UNCLOTHED = /\b(?:nude|nudity|naked|topless|bottomless|shirtless|undressed|undressing|unclothed|nudist|nsfw|explicit|uncensored|nipples?|areolae?|pussy|penis|genitals?|underboob|sideboob|bare (?:chest|breasts)|breasts out|no (?:shirt|top|clothes|bra)|without (?:any |a )?(?:clothes|clothing|shirt|top)|stripping|transparent (?:clothes|clothing|shirt|top)|see[ -]through|lingerie)\b/i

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
  for (const field of PLAYER_LOOK_FIELDS) {
    const text = raw[field]
    const lock = locks[field]
    if (typeof text !== 'string' || text.length > PLAYER_LOOK_LIMIT || !SAFE_TAG_TEXT.test(text) ||
        UNCLOTHED.test(text.replace(/_/g, ' ')) || (lock !== undefined && typeof lock !== 'boolean')) return null
    look[field] = text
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

const HAIR_COLORS = ['black', 'brown', 'light_brown', 'dark_brown', 'blonde', 'red', 'silver']
const EYE_COLORS = ['brown', 'blue', 'green', 'grey', 'hazel']
const POOLS = {
  male: {
    hair: ['short_hair, swept_bangs', 'short_hair, spiked_hair', 'medium_hair, wavy_hair', 'very_short_hair'],
    face: ['', '', 'stubble', 'goatee', 'mustache'],
    accessories: ['', '', 'glasses', 'stud_earring'],
    skin: ['fair_skin', 'tan', 'dark-skinned_male', 'fair_skin, freckles'],
    build: ['slim', 'muscular_male', 'bishounen', 'broad_shoulders'],
    tops: ['white_shirt, denim_jacket', 'grey_hoodie', 'blue_button-up_shirt', 'black_sweater', 'green_t-shirt']
  },
  female: {
    hair: ['long_hair, straight_hair, blunt_bangs', 'medium_hair, wavy_hair', 'short_hair, bob_cut',
      'long_hair, ponytail', 'long_hair, curly_hair'],
    face: ['', '', 'freckles'],
    accessories: ['', '', 'glasses', 'stud_earrings', 'hoop_earrings', 'hairclip'],
    skin: ['fair_skin', 'tan', 'dark-skinned_female', 'fair_skin, freckles'],
    build: ['slim', 'athletic', 'small_breasts', 'medium_breasts', 'large_breasts'],
    tops: ['white_blouse, cardigan', 'blue_sweater', 'green_hoodie', 'black_turtleneck', 'striped_shirt, denim_jacket']
  }
} as const

/** Rolls one field from compatible choices. */
export function rollPlayerLookField(field: PlayerLookField, gender: PhotoGender, rand = Math.random): string {
  const pool = POOLS[gender]
  const pick = (items: readonly string[]): string => items[Math.floor(rand() * items.length)]
  switch (field) {
    case 'head': return [`${pick(HAIR_COLORS)}_hair`, pick(pool.hair), `${pick(EYE_COLORS)}_eyes`, pick(pool.face)].filter(Boolean).join(', ')
    case 'headAccessories': return pick(pool.accessories)
    case 'body': return [pick(pool.skin), pick(pool.build), pick(['', '', 'tall', 'short'])].filter(Boolean).join(', ')
    case 'upperBody': return pick(pool.tops)
  }
}

/** Rolls the unlocked fields in place on a new look. */
export function rerollPlayerLook(look: PlayerLook, gender: PhotoGender, rand = Math.random): PlayerLook {
  const next = { ...look }
  for (const field of PLAYER_LOOK_FIELDS) {
    if (!look.locks[field]) next[field] = rollPlayerLookField(field, gender, rand)
  }
  return next
}
