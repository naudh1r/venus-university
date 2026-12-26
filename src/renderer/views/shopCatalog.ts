import { useMemo, useSyncExternalStore } from 'react'
import { SHOPS, itemDefOf, type ItemDef, type ShopDef } from '@shared/shop'
import { shopVendors, subscribeHookRules } from '../mods/hooks'

const text = (value: unknown): value is string => typeof value === 'string' && !!value.trim()

/** Keep personal purchases outside the shared gift catalogue. Only their IDs enter saves. */
export function shopCatalog(entries = shopVendors()) {
  const shops: ShopDef[] = [...SHOPS]
  const products = new Map<string, ItemDef>()
  const shelves = new Map<string, ItemDef[]>()
  const taglines = new Map<string, string>()
  for (const { modId, vendor } of entries) {
    const shopId = 'mod:' + modId
    if (shelves.has(shopId) || !text(vendor.name) || !text(vendor.blurb) || !Array.isArray(vendor.items)) continue
    const shelf: ItemDef[] = []
    for (const item of vendor.items) {
      if (!item || !text(item.id) || !/^[a-z0-9][a-z0-9_-]*$/.test(item.id) ||
          !text(item.name) || !text(item.emoji) || !text(item.description) ||
          !Number.isSafeInteger(item.price) || item.price < 0) continue
      const id = shopId + ':' + item.id
      if (products.has(id)) continue
      const { name, emoji, description, price } = item
      const product: ItemDef = { id, shopId, name, emoji, description, price, categories: ['practical'] }
      products.set(id, product)
      shelf.push(product)
    }
    if (!shelf.length) continue
    shops.push({ id: shopId, name: vendor.name, blurb: vendor.blurb, emoji: '🛍️' })
    shelves.set(shopId, shelf)
    taglines.set(shopId, text(vendor.tagline) ? vendor.tagline : '')
  }
  return { shops, products, shelves, taglines }
}

export function currentProduct(id: string): ItemDef | undefined {
  return itemDefOf(id) ?? shopCatalog().products.get(id)
}

function activeVendors(): string {
  return JSON.stringify(shopVendors().map(({ modId }) => modId))
}

export function useShopCatalog(): ReturnType<typeof shopCatalog> {
  const ids = useSyncExternalStore(subscribeHookRules, activeVendors, activeVendors)
  return useMemo(() => shopCatalog(), [ids])
}
