import { expect, it } from 'vitest'
import { registerHooks, setHookRules, slotSettled } from '../src/renderer/mods/hooks'
import { useGameStore } from '../src/renderer/stores/gameStore'
import { packageOffer, spendPackage } from '../src/renderer/stores/inventoryActions'

it('requires a live owned package and atomically applies one effect per click or settlement', () => {
  const game = useGameStore.getState
  const itemId = 'mod:sample:tea'
  let enabled = true
  let landing = true
  let allowed = true
  let later: (() => boolean) | undefined
  setHookRules({ isOn: () => enabled, order: () => 0 })
  registerHooks('sample', {
    inventoryAction: { offer: ({ id }) => allowed && id === 'tea' ? { label: 'Brew', next: { cups: 1 } } : null },
    slotSettled: ({ consumeItem }) => {
      later = () => consumeItem!('tea', { cups: 2 })
      expect(later()).toBe(true)
    }
  })
  useGameStore.setState({ playthroughId: 'test', inventory: [{ itemId, count: 2 }], modValues: { other: 7 } })
  const offer = () => packageOffer(itemId, () => landing)
  const button = offer()!
  expect(button.label).toBe('Brew')
  expect(packageOffer('coldstop', () => true)).toBeNull()
  expect(spendPackage('other', 'tea', {})).toBe(false)
  expect(spendPackage('sample', 'tea', undefined)).toBe(false)
  landing = false
  expect(button.use()).toBe(false)
  landing = true
  allowed = false
  expect(button.use()).toBe(false)
  allowed = true
  enabled = false
  expect(offer()).toBeNull()
  expect(button.use()).toBe(false)
  enabled = true
  expect(button.use()).toBe(true)
  expect(button.use()).toBe(false)
  expect(game().inventory[0].count).toBe(1)
  expect(game().modValues).toEqual({ other: 7, sample: { cups: 1 } })
  slotSettled({ before: game(), ledger: null, closingCast: [] }, spendPackage)
  expect(game().inventory).toEqual([])
  expect(game().modValues.sample).toEqual({ cups: 2 })
  useGameStore.setState({ inventory: [{ itemId, count: 1 }] })
  expect(later!()).toBe(false)
  useGameStore.setState({ playthroughId: null })
  expect(offer()).toBeNull()
  expect(spendPackage('sample', 'tea', {})).toBe(false)
})
