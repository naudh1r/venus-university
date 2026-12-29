import { describe, expect, it } from 'vitest'
import { buildAnimaPhotoPrompt, buildPhotoPrompt, familyPrompt, withFamilyTags } from '../src/shared/photoPrompt'
import { normalizePhoto } from '../src/shared/photoTypes'
import { character } from './fixtures'

const her = character({ charId: 'w', baseAppearance: ['1girl', 'long_hair', 'black_hair'], outfit: ['white_shirt', 'cleavage'] })
const scene = 'She sits up in a hospital bed holding her newborn baby wrapped in a white blanket, looking down at it with a tired smile, from the waist up.'

describe('a family picture', () => {
  it('has the baby in it, nobody undressed, and everything barred before still barred', () => {
    for (const [engine, built] of [['anima', buildAnimaPhotoPrompt([her], 'everyday', scene)], ['sdxl', buildPhotoPrompt(her, 'everyday', scene)]] as const) {
      const family = withFamilyTags(built, engine)
      const tags = (prompt: string) => prompt.split(',').map(tag => tag.trim().replace(/_/g, ' '))
      expect(tags(family.positive)).toEqual(expect.arrayContaining(['1girl', 'holding baby', 'newborn']))
      expect(tags(family.positive)).not.toContain('solo')
      expect(familyPrompt(family.positive)).toBe(true)
      expect(tags(family.negative)).toEqual(expect.arrayContaining([...tags(built.negative), 'nude', 'underwear', 'breastfeeding']))
      expect(tags(family.positive).includes('safe')).toBe(engine === 'anima')
      // Drawn again from its own prompts, it stays as it was.
      expect(withFamilyTags(family, engine)).toEqual(family)
    }
  })

  it('refuses undress written into its prompt, however the tag is spelt', () => {
    expect(['1girl, holding baby, white_shirt', '1girl, breast_feeding', 'topless, holding baby', 'see-through shirt'].map(familyPrompt)).toEqual([true, false, false, false])
  })

  it('keeps its mark on the save', () => {
    expect(normalizePhoto({ tier: 'everyday', scene, family: true }, {})).toMatchObject({ family: true })
  })
})
