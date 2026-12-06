import { describe, expect, it } from 'vitest'
import { checkScenePhoto, scenePhotoReader, sceneReaderPerson, type ScenePhotoCall } from '../src/shared/photoScene'
import { emptyPlayerLook, parsePlayerLook, rerollPlayerLook, SCENE_LOOK_FIELDS } from '../src/shared/photoPlayerLook'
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

  it('keeps a group\'s places, holdings and main action through a save, and drops a broken set of places', () => {
    const placed = {
      ...candidate('a', 'b', 'c'),
      main: { key: 'b', doing: 'taking a shot' }, looking_at: 'the table',
      people: candidate('a', 'b', 'c').people.map((one, index) => ({
        ...one, position: ['left', 'Middle', 'right'][index], holding: index === 1 ? 'a pool cue' : ''
      }))
    }
    const shot = checkScenePhoto(placed, anima)?.shot
    expect(shot?.people.map(one => [one.position, one.holding])).toEqual([['left', undefined], ['middle', 'a pool cue'], ['right', undefined]])
    expect(shot?.focus).toEqual({ key: 'b', doing: 'taking a shot', lookingAt: 'the table' })
    expect(normalizePhoto({ tier: 'everyday', sceneShot: shot }, {})).toEqual({ tier: 'everyday', sceneShot: shot })

    const twice = { ...placed, people: placed.people.map(one => ({ ...one, position: 'left' })) }
    expect(checkScenePhoto(twice, anima)?.shot.people.some(one => one.position)).toBe(false)
    const saved = { ...shot!, people: shot!.people.map((one, index) => index ? one : { ...one, position: 'far left' }) }
    expect(normalizePhoto({ tier: 'everyday', sceneShot: saved }, {})?.sceneShot?.people.some(one => one.position)).toBe(false)
  })
})

describe('the reader in an after-scene photo', () => {
  const roster = { ...anima.roster, reader: { ...person, names: ['the reader', 'Alex'], reader: true as const } }
  const withReader = { ...anima, roster }
  it('keeps the reader on the roster only by key and always picks a character to post', () => {
    const raw = candidate('reader', 'Alex', 'b')
    raw.people[0].caption = ''
    expect(checkScenePhoto(raw, withReader, () => 0)?.poster).toBe('b')
    expect(checkScenePhoto(candidate('reader'), withReader)).toBeNull()
    expect(checkScenePhoto(candidate('reader', 'b'), { ...withReader, engine: 'sdxl', limit: 1 })).toBeNull()
    expect(checkScenePhoto(candidate('reader', 'b'), anima)?.shot.people).toHaveLength(1)
  })

  it('loads old looks and keeps fallback clothes, the reader adapter and the new field locks', () => {
    const old = { ...emptyPlayerLook(), upperBody: 'yellow hoodie' }
    expect(parsePlayerLook(old)).toEqual(old)
    const look = { ...old, lowerBody: 'jeans, boots', nudeBody: 'trimmed_pubic_hair',
      locks: { lowerBody: true }, lora: { name: 'reader.safetensors' } }
    expect(parsePlayerLook(look)).toEqual(look)
    expect(rerollPlayerLook(look, 'female', () => 0, SCENE_LOOK_FIELDS)).toMatchObject({
      lowerBody: 'jeans, boots', nudeBody: 'female_pubic_hair'
    })
    const shot = checkScenePhoto(candidate('reader', 'a'), withReader)!.shot
    const reader = scenePhotoReader('Alex', 'female', look, 'sdxl')
    const stored = normalizePhoto({ tier: 'everyday', sceneShot: { ...shot, engine: 'sdxl', reader } }, {})
    expect(stored?.sceneShot?.reader).toEqual(reader)
    expect(sceneReaderPerson(reader)).toMatchObject({
      charId: 'reader', outfit: ['yellow hoodie', 'jeans', 'boots'], lora: look.lora
    })
    expect(scenePhotoReader('Alex', 'female', look, 'anima', 'green sweater, skirt').look)
      .toEqual({ head: '', headAccessories: '', body: '', upperBody: 'green sweater, skirt' })
  })

})
