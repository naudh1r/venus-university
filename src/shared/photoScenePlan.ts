import type { NpcRelationshipMap } from '@vx/modkit/shared'
import { DUO_COOLDOWN_DAYS, knownPhotoCompanion, largestPhotoCompanions, shuffledPhotoPeople } from './photoDuo'
import { SCENE_READER_KEY, sceneGroupKey, scenePostFormat } from './photoScene'

export interface ScenePostPlan {
  format: 'photo' | 'text'
  poster: string
  candidates: string[]
  limit: number
  aboutReader: boolean
}

interface ScenePostPerson {
  charId: string
  nameKnown: boolean
  contact: boolean
  readerFriend: boolean
  lastPostDate?: number
}

export interface ScenePostInput {
  cast: readonly ScenePostPerson[]
  relationships: NpcRelationshipMap
  date: number
  alreadyPosted: boolean
  cooldown: readonly (readonly string[])[]
  limit: number
  photos: boolean
  readerDrawn: boolean
  postsAboutReader: boolean
}

/** Chooses who posts and who may appear. The scene recap still decides whether there is a post. */
export function planScenePost(input: ScenePostInput, rand = Math.random): ScenePostPlan | null {
  if (input.alreadyPosted) return null
  const eligible = input.cast.filter(person => person.nameKnown && person.contact)
  if (!eligible.length) return null
  const rested = eligible.filter(person => person.lastPostDate === undefined ||
    person.lastPostDate <= input.date - DUO_COOLDOWN_DAYS)
  const posters = rested.length ? rested : eligible
  const poster = posters[Math.floor(rand() * posters.length)]
  const pool = shuffledPhotoPeople(input.cast.filter(person =>
    knownPhotoCompanion(input.relationships, poster.charId, person.charId, person.nameKnown)), rand)
    .map(person => person.charId)
  if (input.photos && input.limit > 1 && input.readerDrawn && poster.readerFriend) pool.unshift(SCENE_READER_KEY)
  const cooldown = new Set(input.cooldown.map(sceneGroupKey))
  // Even a solo shot can be of one companion, taken by the poster from outside the frame.
  const candidates = largestPhotoCompanions(pool, Math.max(1, input.limit - 1),
    group => cooldown.has(sceneGroupKey([poster.charId, ...group])))
  const aboutReader = input.postsAboutReader && poster.readerFriend
  const format = scenePostFormat({
    photos: input.photos && (!aboutReader || candidates.includes(SCENE_READER_KEY)),
    aboutReader
  }, rand)
  return format ? { format, poster: poster.charId, candidates, limit: input.limit, aboutReader } : null
}
