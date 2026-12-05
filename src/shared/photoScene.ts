import type { Character, StructuredRequest } from '@vx/modkit/shared'
import { emptyPlayerLook, parsePlayerLook, playerLookFieldProblem, playerPerson, type PlayerLook } from './photoPlayerLook'
import type { PhotoGender } from './photoGender'
import { ANIMA_GROUP_MAX, isPhotoEngine, type PhotoEngine } from './photoSettings'

export const SCENE_READER_KEY = 'reader'

export interface ScenePhotoReader {
  name: string
  gender: PhotoGender
  look: Pick<PlayerLook, 'head' | 'headAccessories' | 'body' | 'upperBody' | 'lowerBody' | 'lora'>
}

export interface ScenePhotoMoment {
  key: string
  description: string
}

export interface ScenePhotoShot {
  engine: PhotoEngine
  place?: string
  people: ScenePhotoMoment[]
  reader?: ScenePhotoReader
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

const ANIMA = 'Choose one to four people, within the stated limit. Refer to anyone else as her or him, never by name. Give the place and one specific action per person, with their posture, hands and expression. Make it a candid, never a selfie or a pose. Keep looks and clothing out of the actions, except shared context such as wearing PE kit or swimwear where appropriate.'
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
                ...(reader ? { clothes: { type: 'string' } } : {})
              },
              required: ['key', description, 'caption']
            }
          }
        },
        required: ['photo', 'people']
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
  const picked = new Map<string, { description: string; caption: string }>()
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
    picked.set(key, { description, caption })
  }
  const keys = [...picked.keys()]
  if (!keys.length || keys.length > limit) return null
  if (keys.length > 1 && call.cooldown.some(group => sceneGroupKey(group) === sceneGroupKey(keys))) return null
  const posters = keys.filter(key => key !== SCENE_READER_KEY)
  if (!posters.length || (keys.includes(SCENE_READER_KEY) && call.engine === 'sdxl' && keys.length !== 2)) return null
  const poster = posters[Math.floor(random() * posters.length)]
  return {
    poster,
    caption: picked.get(poster)!.caption,
    ...(readerClothes ? { readerClothes } : {}),
    shot: {
      engine: call.engine,
      ...(call.engine === 'anima' ? { place } : {}),
      people: [...picked].map(([key, { description }]) => ({ key, description }))
    }
  }
}

export function readScenePhoto(value: unknown): ScenePhotoShot | undefined {
  const raw = record(value)
  if (!raw || !isPhotoEngine(raw.engine) || !Array.isArray(raw.people)) return
  const limit = raw.engine === 'anima' ? ANIMA_GROUP_MAX : 2
  const place = text(raw.place, 500)
  if (!raw.people.length || raw.people.length > limit || (raw.engine === 'anima' && !place)) return
  const people: ScenePhotoMoment[] = []
  for (const item of raw.people) {
    const one = record(item)
    const key = text(one?.key, 160)
    const description = text(one?.description, 750)
    if (!key || !description || people.some(person => person.key === key)) return
    people.push({ key, description })
  }
  const includesReader = people.some(person => person.key === SCENE_READER_KEY)
  const reader = includesReader ? record(raw.reader) : undefined
  const name = text(reader?.name, 160)
  const gender = reader?.gender
  const look = reader && parsePlayerLook({ schemaVersion: 1, locks: {}, ...record(reader.look) })
  if (includesReader && (people.length < 2 || !name || (gender !== 'male' && gender !== 'female') || !look)) return
  return {
    engine: raw.engine, ...(place ? { place } : {}), people,
    ...(look && (gender === 'male' || gender === 'female') ? {
      reader: scenePhotoReader(name, gender, look, raw.engine)
    } : {})
  }
}

export function scenePhotoReader(
  name: string, gender: PhotoGender, look: PlayerLook, engine: PhotoEngine, clothes?: string
): ScenePhotoReader {
  return {
    name, gender,
    look: {
      head: look.head, headAccessories: look.headAccessories, body: look.body, upperBody: clothes || look.upperBody,
      ...(!clothes && look.lowerBody ? { lowerBody: look.lowerBody } : {}),
      ...(engine === 'sdxl' && look.lora ? { lora: look.lora } : {})
    }
  }
}

/** The reader's outfit is the one chosen for this scene, including at the gym or the pool. */
export function sceneReaderPerson(reader: ScenePhotoReader): Character {
  const look = { ...emptyPlayerLook(), ...reader.look }
  const person = playerPerson({ ...look, upperBody: [look.upperBody, look.lowerBody].filter(Boolean).join(', ') },
    reader.gender, reader.name)
  return { ...person, charId: SCENE_READER_KEY, peOutfit: person.outfit, swimOutfit: person.outfit }
}

export function sceneReaderHandle(name: string): string {
  return name.trim().toLowerCase()
}
