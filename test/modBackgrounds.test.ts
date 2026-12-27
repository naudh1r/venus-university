import { beforeEach, expect, it, vi } from 'vitest'
import type { CustomBackgroundListing } from '@shared/customBackgrounds'
import { allBackgrounds } from '@shared/types'
import { registerHooks, setHookRules } from '../src/renderer/mods/hooks'
import { stubApi } from './fixtures'

const uploads = vi.hoisted(() => ({ list: [] as CustomBackgroundListing[] }))
stubApi({
  assets: { getPoseManifest: async () => ({ ok: true, data: {} }) },
  backgrounds: { list: async () => ({ ok: true, data: uploads.list }) }
})
const { useAssetStore } = await import('../src/renderer/stores/assetStore')
const { bgKindOf, bgUrl, hasRainRender, shippedBackgrounds } = await import('../src/renderer/views/bgAssets')

let on = true
const heard = new Set<() => void>()
const move = (next: boolean) => {
  on = next
  for (const hear of heard) hear()
}
setHookRules({ isOn: () => on, order: () => 0, subscribe: (hear) => (heard.add(hear), () => heard.delete(hear)) })

const shipped = shippedBackgrounds().interior[0]
const pictures = { day: 'day.webp', night: 'night.webp', dayRain: 'wet.webp' }
registerHooks('clinic', { backgrounds: [
  { name: 'mod_clinic', kind: 'interior', pictures },
  { name: shipped, kind: 'interior', pictures },
  { name: 'Not Safe', kind: 'interior', pictures },
  null as never,
  { name: 'no_pictures', kind: 'interior' } as never,
  { name: 'no_kind', kind: 'garden', pictures } as never
] })
const listed = () => allBackgrounds(useAssetStore.getState().backgrounds)

beforeEach(async () => {
  uploads.list = []
  move(true)
  await useAssetStore.getState().load()
})

it('lists a mod’s place with its own pictures, and never one the game ships or cannot keep', () => {
  expect(listed().filter((name) => name === 'mod_clinic')).toHaveLength(1)
  for (const left of ['Not Safe', 'no_pictures', 'no_kind']) expect(listed()).not.toContain(left)
  expect(bgUrl(shipped, 'day', false)).not.toBe('day.webp')
  expect([bgUrl('mod_clinic', 'day', false), bgUrl('mod_clinic', 'day', true), bgUrl('mod_clinic', 'night', true)]).toEqual(['day.webp', 'wet.webp', 'night.webp'])
  expect([hasRainRender('mod_clinic', 'day'), hasRainRender('mod_clinic', 'night'), bgKindOf('mod_clinic')]).toEqual([true, false, 'interior'])
})

it('leaves the lists with its mod, and comes back', () => {
  move(false)
  expect(listed()).not.toContain('mod_clinic')
  expect(bgUrl('mod_clinic', 'day', false)).toBeNull()
  move(true)
  expect(listed()).toContain('mod_clinic')
})

it('gives way to one the player uploaded under the name', async () => {
  uploads.list = [{ record: { schemaVersion: 1, name: 'mod_clinic', kind: 'interior', createdAt: 1 }, urls: { day: 'mine.png', night: 'mine.png' } }]
  await useAssetStore.getState().loadCustomBackgrounds()
  expect(listed().filter((name) => name === 'mod_clinic')).toHaveLength(1)
  expect(bgUrl('mod_clinic', 'day', false)).toBe('mine.png')
})
