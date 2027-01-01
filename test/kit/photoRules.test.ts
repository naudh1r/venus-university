import { afterEach, expect, it, vi } from 'vitest'
import { photoRuleFor, registerPhotoRule, type PhotoRule } from '@vx/modkit/shared'
import { setSharedModRules } from '@shared/modRules'

afterEach(() => { setSharedModRules(() => false); vi.restoreAllMocks() })

it('holds a picture to the strictest rule of the mods that are on', () => {
  vi.spyOn(console, 'warn').mockImplementation(() => {})
  const on = new Set<string>()
  setSharedModRules(id => on.has(id))
  const say = (id: string, rule: () => PhotoRule | undefined) => { registerPhotoRule(id, rule); on.add(id) }
  const asked = () => photoRuleFor({ spot: 'text', charId: 'a', caption: 'Her cat.' })
  say('quiet', () => undefined)
  expect(asked()).toBeUndefined()
  say('family', () => ({ with: 'family' }))
  expect(asked()).toEqual({ with: 'family' })
  say('none', () => 'none')
  expect(asked()).toBe('none')
  on.delete('none')
  say('broken', () => { throw new Error('no') })
  expect(asked()).toBe('none')
  on.clear()
  expect(asked()).toBeUndefined()
})
