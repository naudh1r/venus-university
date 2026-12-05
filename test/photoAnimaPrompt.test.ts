import { expect, it } from 'vitest'
import { character } from './fixtures'
import { buildAnimaPhotoPrompt } from '../src/shared/photoPrompt'

it('keeps the sentence, makes look tags plain, and retains the negative guards', () => {
  const person = character({
    baseAppearance: ['1girl', '(red_hair:1.3)', 'blue_eyes', '(SemiRrealism:0.8)'],
    negativeTags: ['aged_down']
  })
  const scene = 'A standing waist-up selfie on the porch'
  const { positive, negative } = buildAnimaPhotoPrompt([person], 'everyday', scene)
  expect(positive).toContain('1girl, solo')
  expect(positive).toContain('red hair, blue eyes')
  expect(positive).toContain(scene)
  expect(positive).toContain('upper body')
  expect(positive).not.toMatch(/red_hair|blue_eyes|:1\.3|SemiRrealism/i)
  expect(negative.split(', ')).toEqual(expect.arrayContaining(
    ['child', 'loli', 'aged down', 'nude', 'nipples', 'phone', 'camera']
  ))
})

it('describes a group in one prompt in position order and counts the people supplied', () => {
  const left = character({ baseAppearance: ['1girl', '(red_hair:1.3)', 'tan'] })
  const right = character({ gender: 'male', baseAppearance: ['1boy', 'black_hair'] })
  const scene = 'They smile at the station.'
  const prompts = buildAnimaPhotoPrompt([left, right], 'everyday', scene)
  expect(Object.keys(prompts)).toEqual(['positive', 'negative'])
  expect(prompts.positive).toContain(`1girl, 1boy, They smile at the station, On the left: girl, red hair, tan skin, coat. On the right: boy, black hair, fair skin, coat.`)
  expect(buildAnimaPhotoPrompt([left, left, right], 'everyday', scene).positive).toContain('2girls, 1boy')
})
