import { useGameStore } from '../src/renderer/stores/gameStore'
import { playthroughRecord } from './fixtures'
import { expect, it } from 'vitest'
import { shopCatalog, currentProduct } from '../src/renderer/views/shopCatalog'
import { registerHooks, setHookRules } from '../src/renderer/mods/hooks'
import { itemDefOf, SHOPS } from '@shared/shop'

const item = { id: 'tea', name: 'Tea', description: 'One cup', emoji: '🍵', price: 5 }
const vendor = { name: 'Cafe', blurb: 'Open late', items: [item] }

it('isolates vendors, rejects invalid prices and keeps the first duplicate', () => {
  const catalogue = shopCatalog([
    { modId: 'one', vendor: { ...vendor, items: [item, { ...item, price: 8 },
      { ...item, id: 'refund', price: -1 }, { ...item, id: 'bad', price: NaN }] } },
    { modId: 'one', vendor },
    { modId: 'two', vendor }
  ])
  expect(catalogue.shops.slice(0, SHOPS.length)).toEqual(SHOPS)
  expect(catalogue.shops).toHaveLength(SHOPS.length + 2)
  expect([...catalogue.products.keys()]).toEqual(['mod:one:tea', 'mod:two:tea'])
  expect(catalogue.products.get('mod:one:tea')?.price).toBe(5)
  expect(itemDefOf('mod:one:tea')).toBeUndefined()
})

it('restores saved quantities after disabling a vendor without registering a gift', () => {
  let enabled = true
  setHookRules({ isOn: () => enabled, order: () => 0 })
  registerHooks('cafe', { shopVendor: vendor })
  const pick = { itemId: 'mod:cafe:tea' }
  expect(currentProduct(pick.itemId)?.price).toBe(5)
  const game = useGameStore.getState
  useGameStore.setState({ money: 148, inventory: [] })
  game().buyItem(pick.itemId, 5)
  expect(game().money).toBe(143)
  game().buyItem(pick.itemId, 5)
  const saved = JSON.stringify(game().toGameSave())
  enabled = false
  expect(currentProduct(pick.itemId)).toBeUndefined()
  useGameStore.setState({ inventory: [] })
  game().loadSave(JSON.parse(saved), playthroughRecord(), {})
  const [line] = game().toGameSave().inventory
  expect(game().money).toBe(138)
  enabled = true
  expect(currentProduct(line.itemId)?.name).toBe('Tea')
  expect(line.count).toBe(2)
})
