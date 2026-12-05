import { describe, expect, it } from 'vitest'
import {
  aftermathCandidates, aftermathFramings, checkAftermathPhoto, type AftermathPhotoCall
} from '../src/shared/photoAftermath'
import { emptyPlayerLook } from '../src/shared/photoPlayerLook'
import { scenePhotoReader, type ScenePhotoShot } from '../src/shared/photoScene'
import { normalizePhoto } from '../src/shared/photoTypes'

const lina = { firstName: 'Lina', gender: 'female', look: [], clothes: [] } as const
const call: AftermathPhotoCall = {
  engine: 'anima',
  summary: 'Minato spent the night at Lina\'s.',
  candidates: { lina },
  reader: { names: ['the reader', 'Minato'], gender: 'male' },
  readerDrawn: true,
  framings: aftermathFramings('anima', true, false),
  ceiling: 'explicit'
}
const answer = (over: Record<string, unknown> = {}) => ({
  photo: true, sender: 'lina', texts: ['last night 🥺', ' ', 'come back soon'], framing: 'her',
  tier: 'suggestive', moment: 'Lying in bed in an oversized shirt, morning light through the curtains.', ...over
})

describe('checking an aftermath photo', () => {
  it('keeps a known sender and her texts, and refuses an unknown one', () => {
    expect(checkAftermathPhoto(answer(), call)).toMatchObject({ sender: 'lina', texts: ['last night 🥺', 'come back soon'] })
    expect(checkAftermathPhoto(answer({ sender: 'roxy' }), call)).toBeNull()
    expect(checkAftermathPhoto({ photo: false }, call)).toBeNull()
  })

  it('refuses a tier above the ceiling, said or described', () => {
    const suggestive = { ...call, ceiling: 'suggestive' as const }
    expect(checkAftermathPhoto(answer({ tier: 'explicit' }), suggestive)).toBeNull()
    expect(checkAftermathPhoto(answer({ moment: 'Lying naked in bed, morning light.' }), suggestive)).toBeNull()
    expect(checkAftermathPhoto(answer({ moment: 'Lying naked in bed, morning light.' }), call)?.tier).toBe('explicit')
  })

  it('offers only the framings the engine and the reader can draw', () => {
    expect(aftermathFramings('sdxl', true, false)).toEqual(['her', 'him', 'pov'])
    expect(aftermathFramings('sdxl', true, true)).toContain('together')
    expect(aftermathFramings('anima', false, true)).toEqual(['her', 'pov'])
    const unseen = { ...call, readerDrawn: false, framings: aftermathFramings('anima', false, false) }
    expect(checkAftermathPhoto(answer({ framing: 'together' }), unseen)).toBeNull()
    expect(checkAftermathPhoto(answer({ framing: 'pov' }), unseen)?.framing).toBe('pov')
  })

  it('loads a saved aftermath photo, him alone and a bare reader included', () => {
    const look = { ...emptyPlayerLook(), head: 'black_hair', upperBody: 'grey hoodie', nudeBody: 'male_pubic_hair' }
    const him: ScenePhotoShot = {
      engine: 'sdxl', framing: 'him', people: [{ key: 'reader', description: 'Asleep on his side.' }],
      reader: scenePhotoReader('Minato', 'male', look, 'sdxl')
    }
    const together: ScenePhotoShot = {
      engine: 'anima', framing: 'together',
      people: [{ key: 'lina', description: 'Tangled in the sheets.' }, { key: 'reader', description: 'Tangled in the sheets.' }],
      reader: scenePhotoReader('Minato', 'male', look, 'anima', undefined, true)
    }
    for (const sceneShot of [him, together]) {
      expect(normalizePhoto({ tier: 'explicit', scene: 'x', file: 'a.webp', sceneShot }, {})?.sceneShot).toEqual(sceneShot)
    }
    expect(him.reader?.look.nudeBody).toBeUndefined()
    expect(together.reader?.look.nudeBody).toBe('male_pubic_hair')
  })
})

describe('when an aftermath photo is asked for', () => {
  const cast = [
    { charId: 'a', charKey: 'lina_park', partner: false },
    { charId: 'b', charKey: 'roxy_hale', partner: true }
  ]

  it('asks the cast a sex act names, at any hour', () => {
    const acts = [{ kind: 'kiss', chars: ['roxy_hale'] }, { kind: 'sex', chars: ['lina_park', 'kai_mori'] }]
    expect(aftermathCandidates({ acts, cast, night: false })).toEqual(['a'])
  })

  it('leaves a night with a partner to the summary, and asks nobody otherwise', () => {
    expect(aftermathCandidates({ acts: [], cast, night: true })).toEqual(['b'])
    expect(aftermathCandidates({ acts: undefined, cast, night: false })).toEqual([])
    expect(aftermathCandidates({ acts: [], cast: [cast[0]], night: true })).toEqual([])
  })
})
