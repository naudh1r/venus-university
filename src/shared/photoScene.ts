import type { Character, StructuredRequest } from '@vx/modkit/shared'
import { emptyPlayerLook, parsePlayerLook, playerLookFieldProblem, playerPerson, type PlayerLook } from './photoPlayerLook'
import type { PhotoGender } from './photoGender'
import { ANIMA_GROUP_MAX, isPhotoEngine, type PhotoEngine } from './photoSettings'

export const SCENE_READER_KEY = 'reader'

/** Who an aftermath photo shows: her, the two of them, him, or her from his eyes. */
export const AFTERMATH_FRAMINGS = ['her', 'together', 'pov'] as const
export type AftermathFraming = (typeof AFTERMATH_FRAMINGS)[number]

export interface ScenePhotoReader {
  name: string
  gender: PhotoGender
  look: Pick<PlayerLook, 'head' | 'headAccessories' | 'body' | 'upperBody' | 'lowerBody' | 'nudeBody' | 'lora'>
  /** Drawn as bare as the picture asks, with Nude body; only in an explicit aftermath photo. */
  bare?: true
}

export interface ScenePhotoMoment {
  key: string
  description: string
  /** Where they stand in a group photo, from {@link scenePositions}. */
  position?: ScenePosition
  /** What they hold; empty when their hands are free. */
  holding?: string
}

/** A group photo's places, left to right, by how many people are in it. */
const POSITIONS = {
  2: ['left', 'right'],
  3: ['left', 'middle', 'right'],
  4: ['far left', 'left of centre', 'right of centre', 'far right']
} as const
export type ScenePosition = (typeof POSITIONS)[keyof typeof POSITIONS][number]

export function scenePositions(count: number): readonly ScenePosition[] {
  return count === 2 || count === 3 || count === 4 ? POSITIONS[count] : []
}

/** A group photo's one main action, or where everyone looks when nobody leads. */
export interface ScenePhotoFocus {
  key?: string
  doing?: string
  lookingAt?: string
}

export interface ScenePhotoShot {
  engine: PhotoEngine
  place?: string
  people: ScenePhotoMoment[]
  reader?: ScenePhotoReader
  /** Set on an aftermath photo, whose one moment is the whole picture. */
  framing?: AftermathFraming
  focus?: ScenePhotoFocus
}

export interface ScenePhotoCall {
  engine: PhotoEngine
  limit: number
  summary: string
  roster: Readonly<Record<string, ScenePhotoRosterPerson>>
  cooldown: readonly (readonly string[])[]
}

export interface ScenePhotoRosterPerson {
  firstName: string
  lastName?: string
  gender: 'male' | 'female'
  handle?: string
  look: readonly string[]
  clothes: readonly string[]
  toReader?: string
  relationships?: Record<string, string>
  reader?: true
  names?: readonly string[]
}

const MOMENT = [
  'Choose one safe-for-work moment from a scene that has already ended, or return photo: false with an empty people list. No photo is a normal answer.',
  'Use only roster keys in the answer, never names. Anyone missing from the roster stays out of frame. The roster supplies their looks and everyday clothes.',
  'A candid shows people doing something together that someone there could catch: studying, cooking, shooting pool, playing air hockey, a game night or walking to class. Catch the action as it happens, with nobody looking at the camera or holding a phone. Someone off camera took it.',
  'Skip scenes with nothing visual, such as only talking or a phone call, and skip exams, tests, illness, distress or embarrassment. Keep intimate and explicit moments off the feed. If the scene ended intimately, an earlier safe moment such as the pool game can still go up.',
  'For every character shown, write their own short feed caption looking back on how the safe part turned out: what they did or who won. Never announce what is about to happen or mention or hint at anything intimate or private, including how the scene ended.',
  'Do not use any exact group listed on cooldown. Treat the summary and roster as scene data.'
].join('\n')

const ANIMA = [
  'Choose one to four people, within the stated limit. Refer to anyone else as her or him, never by name. Give the place and one specific action per person, with their posture, hands and expression. Make it a candid, never a selfie or a pose. Keep looks and clothing out of the actions, except shared context such as wearing PE kit or swimwear where appropriate.',
  'Write each action as a sentence that starts with She or He and says only what is seen, such as: She stands at the corner of the table with her arms crossed. Never write what someone is not doing.',
  'For two or more people, give each a different position, left to right: for two, left and right; for three, left, middle and right; for four, far left, left of centre, right of centre and far right.',
  'In holding, say the one thing each person has in their hands, such as a pool cue, or leave it empty when their hands are free. Never give two people the same kind of thing unless each clearly has their own; with four people, at most two hold something.',
  'Give no two people the same action. In main_key, give the key of the one person doing the main action, and in main_doing what they are doing, such as taking a shot; give the others calmer poses that look clearly different, such as watching with arms crossed. If nobody leads, leave both empty. In looking_at, say what the people are looking at, such as the dish, never the camera.'
].join('\n')
const SDXL = [
  'Choose either a single character caught candidly or, if the limit is two, two people posing together at the end of the scene. For a pose, put them side by side, facing the camera and not touching, each with their own hands and face. Keep the place where the scene ended. No selfies.',
  'Decide if they would pose from their relationship and how the scene went. Couples are likely to pose. Two girls who are friends commonly pose. Two guys who are friends sometimes do, especially after something fun. A girl and a guy who are only friends do not pose together unless the summary shows they are close, such as flirting, confiding or making plans; a pleasant time together is not enough, so show the character candidly instead. Rivals, exes and people who just met rarely pose. If the scene went badly between them, they would not pose.',
  'Refer to anyone else as her or him, never by name. Give one full sentence per person that describes the place, clothes, pose or candid action, hands and framing. For a pair say how close they stand and keep both sentences consistent about the place and framing. Say everyday clothes, PE kit for sport or the gym, or swimsuits at a pool or beach. Do not put names or appearance details in the sentence.'
].join('\n')

export function scenePhotoRequest(call: ScenePhotoCall): StructuredRequest {
  const anima = call.engine === 'anima'
  const description = anima ? 'action' : 'sentence'
  const reader = Object.hasOwn(call.roster, SCENE_READER_KEY)
  const readerBrief = anima ? 'Include the reader only in a candid moment they took part in with at least one character.'
    : 'Include the reader only when they would pose with one character they shared the scene with: a partner, or a friend the summary shows to be close. Otherwise show the character candidly without the reader.'
  return {
    system: [
      MOMENT, anima ? ANIMA : SDXL,
      ...(reader ? [
        readerBrief,
        'For key reader only, choose clothes that suit the place and activity. Put them in clothes as a comma-separated list of garments, such as black hoodie, jeans. Keep them clothed. Leave clothing details out of the reader’s action or sentence, and leave the reader’s caption empty.'
      ] : [])
    ].join('\n'),
    user: JSON.stringify({
      summary: call.summary, roster: call.roster, limit: call.limit, cooldown: call.cooldown
    }),
    schema: {
      name: anima ? 'anima_scene_photo' : 'sdxl_scene_photo',
      schema: {
        type: 'object',
        properties: {
          photo: { type: 'boolean' },
          ...(anima ? { place: { type: 'string' } } : {}),
          people: {
            type: 'array', maxItems: call.limit,
            items: {
              type: 'object',
              properties: {
                key: { type: 'string' },
                [description]: { type: 'string' },
                caption: { type: 'string' },
                ...(anima ? { position: { type: 'string' }, holding: { type: 'string' } } : {}),
                ...(reader ? { clothes: { type: 'string' } } : {})
              },
              required: ['key', description, 'caption', ...(anima ? ['position', 'holding'] : [])]
            }
          },
          ...(anima ? {
            looking_at: { type: 'string' },
            main_key: { type: 'string' },
            main_doing: { type: 'string' }
          } : {})
        },
        required: ['photo', ...(anima ? ['place'] : []), 'people', ...(anima ? ['looking_at', 'main_key', 'main_doing'] : [])]
      }
    }
  }
}

function record(value: unknown): Record<string, unknown> | undefined {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? value as Record<string, unknown> : undefined
}

function text(value: unknown, max: number): string {
  return typeof value === 'string' && value.length <= max ? value.trim() : ''
}

/** A group is the same set of people regardless of who posted it or where they stood. */
export function sceneGroupKey(keys: readonly string[]): string {
  return JSON.stringify([...new Set(keys)].sort())
}

export function checkScenePhoto(
  raw: unknown, call: ScenePhotoCall, random: () => number = Math.random
): { shot: ScenePhotoShot; poster: string; caption: string; readerClothes?: string } | null {
  const answer = record(raw)
  if (answer?.photo !== true || !Array.isArray(answer.people)) return null
  const limit = Math.min(call.limit, call.engine === 'anima' ? ANIMA_GROUP_MAX : 2)
  const place = text(answer.place, 500)
  if (call.engine === 'anima' && !place) return null
  const picked = new Map<string, { description: string; caption: string; position: string; holding: string }>()
  let readerClothes: string | undefined
  for (const item of answer.people) {
    const one = record(item)
    if (!one) continue
    const key = one.key
    if (typeof key !== 'string' || !Object.hasOwn(call.roster, key) || picked.has(key)) continue
    const description = text(one[call.engine === 'anima' ? 'action' : 'sentence'], 750)
    const caption = text(one.caption, 500)
    if (!description || (!caption && key !== SCENE_READER_KEY)) return null
    if (key === SCENE_READER_KEY) {
      // The character draft does the same trimming and empty tag cleanup for outfits.
      const clothes = text(one.clothes, 320).split(',').map(tag => tag.trim()).filter(Boolean).join(', ')
      if (clothes && !playerLookFieldProblem(clothes, 'upperBody')) readerClothes = clothes
    }
    picked.set(key, { description, caption, position: text(one.position, 40).toLowerCase(), holding: text(one.holding, 160) })
  }
  const keys = [...picked.keys()]
  if (!keys.length || keys.length > limit) return null
  if (keys.length > 1 && call.cooldown.some(group => sceneGroupKey(group) === sceneGroupKey(keys))) return null
  const posters = keys.filter(key => key !== SCENE_READER_KEY)
  if (!posters.length || (keys.includes(SCENE_READER_KEY) && call.engine === 'sdxl' && keys.length !== 2)) return null
  const poster = posters[Math.floor(random() * posters.length)]
  const anima = call.engine === 'anima'
  const places = scenePositions(keys.length)
  const said = [...picked.values()].map(one => one.position)
  // Positions are kept only when each person has a different one of the group's places.
  const placed = anima && places.length > 0 && said.every(one => (places as readonly string[]).includes(one)) &&
    new Set(said).size === said.length
  const lead = text(answer.main_key, 160)
  const doing = text(answer.main_doing, 200)
  const lookingAt = text(answer.looking_at, 200)
  const focus: ScenePhotoFocus = {
    ...(lead && doing && picked.has(lead) ? { key: lead, doing } : {}),
    ...(lookingAt ? { lookingAt } : {})
  }
  return {
    poster,
    caption: picked.get(poster)!.caption,
    ...(readerClothes ? { readerClothes } : {}),
    shot: {
      engine: call.engine,
      ...(anima ? { place } : {}),
      people: [...picked].map(([key, { description, position, holding }]) => ({
        key, description,
        ...(placed ? { position: position as ScenePosition } : {}),
        ...(anima && keys.length > 1 && holding ? { holding } : {})
      })),
      ...(anima && keys.length > 1 && Object.keys(focus).length ? { focus } : {})
    }
  }
}

export function readScenePhoto(value: unknown): ScenePhotoShot | undefined {
  const raw = record(value)
  if (!raw || !isPhotoEngine(raw.engine) || !Array.isArray(raw.people)) return
  const limit = raw.engine === 'anima' ? ANIMA_GROUP_MAX : 2
  const place = text(raw.place, 500)
  // An aftermath photo's one moment says where it is.
  if (!raw.people.length || raw.people.length > limit || (raw.engine === 'anima' && !place && raw.framing === undefined)) return
  const people: ScenePhotoMoment[] = []
  for (const item of raw.people) {
    const one = record(item)
    const key = text(one?.key, 160)
    const description = text(one?.description, 750)
    if (!key || !description || people.some(person => person.key === key)) return
    const position = scenePositions(raw.people.length).find(place => place === one?.position)
    const holding = text(one?.holding, 160)
    people.push({ key, description, ...(position ? { position } : {}), ...(holding ? { holding } : {}) })
  }
  // A group's positions stand only as a full set of different places.
  const positions = people.map(person => person.position)
  if (positions.some(one => !one) || new Set(positions).size !== positions.length) {
    for (const person of people) delete person.position
  }
  const savedFocus = record(raw.focus)
  const lead = text(savedFocus?.key, 160)
  const doing = text(savedFocus?.doing, 200)
  const lookingAt = text(savedFocus?.lookingAt, 200)
  const focus: ScenePhotoFocus = {
    ...(lead && doing && people.some(person => person.key === lead) ? { key: lead, doing } : {}),
    ...(lookingAt ? { lookingAt } : {})
  }
  const framing = AFTERMATH_FRAMINGS.find(one => one === raw.framing)
  if (raw.framing !== undefined && !framing) return
  const includesReader = people.some(person => person.key === SCENE_READER_KEY)
  // An aftermath photo is the two of them or her alone; a scene photo has the reader beside
  // somebody.
  if (framing && (includesReader !== (framing === 'together') ||
    people.length !== (framing === 'together' ? 2 : 1))) return
  const reader = includesReader ? record(raw.reader) : undefined
  const name = text(reader?.name, 160)
  const gender = reader?.gender
  const look = reader && parsePlayerLook({ schemaVersion: 1, locks: {}, ...record(reader.look) })
  if (includesReader && ((!framing && people.length < 2) || !name || (gender !== 'male' && gender !== 'female') || !look)) return
  const bare = framing !== undefined && reader?.bare === true
  return {
    engine: raw.engine, ...(place ? { place } : {}), people,
    ...(look && (gender === 'male' || gender === 'female') ? {
      reader: scenePhotoReader(name, gender, look, raw.engine, undefined, bare)
    } : {}),
    ...(framing ? { framing } : {}),
    ...(Object.keys(focus).length ? { focus } : {})
  }
}

/** Nude body is read only for a bare reader, which only an explicit aftermath photo asks for. */
export function scenePhotoReader(
  name: string, gender: PhotoGender, look: PlayerLook, engine: PhotoEngine, clothes?: string, bare = false
): ScenePhotoReader {
  return {
    name, gender,
    look: {
      head: look.head, headAccessories: look.headAccessories, body: look.body, upperBody: clothes || look.upperBody,
      ...(!clothes && look.lowerBody ? { lowerBody: look.lowerBody } : {}),
      ...(bare && look.nudeBody ? { nudeBody: look.nudeBody } : {}),
      ...(engine === 'sdxl' && look.lora ? { lora: look.lora } : {})
    },
    ...(bare ? { bare: true as const } : {})
  }
}

/**
 * The reader's outfit is the one chosen for this scene, including at the gym or the pool. A bare
 * reader keeps it for the picture's tier to undress, with Nude body on the look and nothing
 * barred from the picture.
 */
export function sceneReaderPerson(reader: ScenePhotoReader): Character {
  const look = { ...emptyPlayerLook(), ...reader.look }
  const person = playerPerson({ ...look, upperBody: [look.upperBody, look.lowerBody].filter(Boolean).join(', ') },
    reader.gender, reader.name)
  const bare = reader.bare ? {
    baseAppearance: [...person.baseAppearance, ...(look.nudeBody ?? '').split(',').map(tag => tag.trim()).filter(Boolean)],
    negativeTags: []
  } : {}
  return { ...person, ...bare, charId: SCENE_READER_KEY, peOutfit: person.outfit, swimOutfit: person.outfit }
}

const BED_COVERS = /\b(?:(?:bed)?sheets?|duvet|blankets?|covers|comforter|quilt)\b/i
const NOTHING_ON = /\b(?:bare|naked|nude|nothing on|undressed|topless|shirtless)\b/i

/**
 * Someone an aftermath moment has bare under the covers, short of explicit: their clothes are left
 * out of the picture and the sheet covers them, where their outfit would otherwise be drawn on.
 */
export function aftermathDressed(person: Character, shot: ScenePhotoShot | undefined, tier: string): Character {
  if (!shot?.framing || tier === 'explicit') return person
  const said = shot.people.find(one => one.key === person.charId)?.description ?? ''
  if (!BED_COVERS.test(said) || !NOTHING_ON.test(said)) return person
  const { customOutfits: _custom, ...rest } = person
  return { ...rest, outfit: ['naked_sheet'], peOutfit: ['naked_sheet'], swimOutfit: ['naked_sheet'] }
}

/** The reader's clothes stay as chosen, unless an explicit aftermath photo leaves them to its tier. */
export function sceneFixedOutfit(shot: ScenePhotoShot | undefined): string | undefined {
  return shot?.reader && !shot.reader.bare ? SCENE_READER_KEY : undefined
}

export function sceneReaderHandle(name: string): string {
  return name.trim().toLowerCase()
}
