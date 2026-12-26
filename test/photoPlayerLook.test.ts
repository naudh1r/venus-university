import { scenePhotoReader, sceneReaderPerson } from '../src/shared/photoScene'
import { expect, it } from 'vitest'
import { emptyPlayerLook, parsePlayerLook, playerPerson, rerollPlayerLook } from '../src/shared/photoPlayerLook'
import { genderOf } from '../src/shared/photoGender'

it('keeps locked fields and validates only the current look schema', () => {
  const look = { ...emptyPlayerLook(), head: 'red_hair', locks: { head: true }, drawAs: 'male' as const }
  const rolled = rerollPlayerLook(look, 'male', () => 0.75)
  expect(rolled.head).toBe(look.head)
  expect(rolled.upperBody).not.toBe('')
  expect(parsePlayerLook({ ...rolled, futureField: ['unused field'] })).toEqual(rolled)
  expect(parsePlayerLook({ ...rolled, lowerBody: ['invalid tags'] })).toBeNull()
  expect(parsePlayerLook({ ...rolled, upperBody: 'topless' })).toBeNull()
  expect(parsePlayerLook({ ...rolled, locks: { head: 'yes' } })).toBeNull()
})

it('gives the two engines a clothed subject with the intended gender and look separation', () => {
  const look = {
    ...emptyPlayerLook(), head: 'red_hair, brown_eyes', headAccessories: 'glasses', body: 'tan',
    upperBody: 'white_shirt, jacket', lora: { name: 'portrait.safetensors', weight: 0.8 }
  }
  const man = playerPerson(look, 'male', 'Morgan')
  const woman = playerPerson(look, 'female', 'Morgan')
  expect([genderOf(man), genderOf(woman)]).toEqual(['male', 'female'])
  expect(man.baseAppearance).toEqual(['red_hair', 'brown_eyes', 'glasses', 'tan'])
  expect(man.outfit).toEqual(['white_shirt', 'jacket'])
  expect(man.lora).toEqual(look.lora)
  expect(playerPerson(emptyPlayerLook(), 'female', 'Morgan').outfit).toHaveLength(1)
})

it('keeps legacy tones through rerolls and applies a single custom tone in both engines', () => {
  const old = { ...emptyPlayerLook(), body: 'freckles, dark-skinned_female', head: 'brown_eyes' }
  const rolled = rerollPlayerLook(old, 'female', () => 0.3)
  expect(rolled.skinTone).toBe('dark-skinned_female')
  expect(old.body).toBe('freckles, dark-skinned_female')
  expect(parsePlayerLook({ ...old, skinTone: 'pale_skin, tan' })).toBeNull()
  expect(parsePlayerLook({ ...old, skinTone: 'nude_skin' })).toBeNull()
  const look = parsePlayerLook({ ...old, skinTone: 'honey_skin' })!
  expect(playerPerson(look, 'female', 'M').baseAppearance).toEqual(['brown_eyes', 'freckles', 'honey_skin'])
  expect(playerPerson(emptyPlayerLook(), 'male', 'M').baseAppearance).toEqual(['pale_skin'])
})

it('keeps skin tone when Gemini replaces the outfit', () => {
  for (const engine of ['sdxl', 'anima'] as const) {
    const look = { ...emptyPlayerLook(), skinTone: 'olive_skin', upperBody: 'shirt', lowerBody: 'pants' }
    const person = sceneReaderPerson(scenePhotoReader('Morgan', 'female', look, engine, 'blue_dress'))
    expect(person.baseAppearance).toEqual(['olive_skin'])
    expect(person.outfit).toEqual(['blue_dress'])
  }
})
