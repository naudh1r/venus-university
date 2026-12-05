import { describe, expect, it } from 'vitest'
import { checkScenePhoto, type ScenePhotoCall } from '../src/shared/photoScene'
import { normalizePhoto } from '../src/shared/photoTypes'

const person = { firstName: 'Alex', gender: 'female', look: [], clothes: [] } as const
const anima: ScenePhotoCall = {
  engine: 'anima', limit: 4, summary: 'Alex played pool.', cooldown: [],
  roster: Object.fromEntries(['a', 'b', 'c', 'd', 'e'].map(key => [key, person]))
}
const candidate = (...keys: string[]) => ({
  photo: true, place: 'the pool hall',
  people: keys.map(key => ({ key, action: 'lines up a shot', sentence: 'They pose at the pool hall.', caption: `caption for ${key}` }))
})

describe('checking an after-scene photo', () => {
  it('drops unknown keys and duplicates and matches the caption to the selected poster', () => {
    const answer = checkScenePhoto(candidate('a', 'unknown', 'a', 'b'), anima, () => 0.9)
    expect(answer?.shot.people.map(person => person.key)).toEqual(['a', 'b'])
    expect(answer).toMatchObject({ poster: 'b', caption: 'caption for b' })
  })

  it('refuses a group over the engine limit, without ppm or on cooldown', () => {
    expect(checkScenePhoto(candidate('a', 'b', 'c', 'd', 'e'), anima)).toBeNull()
    expect(checkScenePhoto(candidate('a', 'b'), { ...anima, engine: 'sdxl', limit: 1 })).toBeNull()
    expect(checkScenePhoto(candidate('a', 'b'), { ...anima, cooldown: [['b', 'a']] })).toBeNull()
    expect(checkScenePhoto(candidate('a', 'b'), { ...anima, cooldown: [['a', 'b', 'c']] })).not.toBeNull()
    expect(checkScenePhoto(candidate('a', 'b'), { ...anima, engine: 'sdxl', limit: 2 })).not.toBeNull()
    expect(checkScenePhoto({ photo: false }, anima)).toBeNull()
  })

  it('loads saved scene photos and old photos with a single companion', () => {
    const shot = checkScenePhoto(candidate('a', 'b'), anima)?.shot
    expect(shot).toBeDefined()
    expect(normalizePhoto({ tier: 'everyday', sceneShot: shot, pending: true }, {}))
      .toEqual({ tier: 'everyday', sceneShot: shot, pending: true })
    expect(normalizePhoto(undefined, { photo: { tier: 'everyday', with: 'b' } }))
      .toEqual({ tier: 'everyday', with: 'b' })
  })
})
