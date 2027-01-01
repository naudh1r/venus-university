import { inventoryAction } from '../mods/hooks'
import { useGameStore } from './gameStore'

type Game = ReturnType<typeof useGameStore.getState>

function writable(game: Game): boolean {
  return !!game.playthroughId && !game.replaying && !game.createdScene
}

/** One store update for both the purchase line and its owner's effect. */
export function spendPackage(owner: string, slug: string, next: unknown): boolean {
  const game = useGameStore.getState()
  if (!writable(game) || !inventoryAction(owner) || !/^[a-z0-9][a-z0-9_-]*$/.test(slug)) return false
  const itemId = `mod:${owner}:${slug}`
  const index = game.inventory.findIndex(row => row.itemId === itemId && !row.from && row.count > 0)
  if (index < 0) return false
  let value: unknown
  try {
    value = JSON.parse(JSON.stringify(next))
  } catch {
    return false
  }
  if (game !== useGameStore.getState()) return false
  const inventory = game.inventory.slice()
  const row = inventory[index]
  if (row.count === 1) inventory.splice(index, 1)
  else inventory[index] = { ...row, count: row.count - 1 }
  useGameStore.setState({ inventory, modValues: { ...game.modValues, [owner]: value } })
  return true
}

export function packageOffer(itemId: string, landing: (game: Game) => boolean) {
  const match = /^mod:([^:]+):([a-z0-9][a-z0-9_-]*)$/.exec(itemId)
  if (!match) return null
  const [, owner, id] = match
  const initial = useGameStore.getState()
  const preview = () => {
    const game = useGameStore.getState()
    if (!writable(game) || !landing(game) || game.playthroughId !== initial.playthroughId ||
        game.inventory !== initial.inventory || game.modValues !== initial.modValues ||
        game.date !== initial.date || game.time !== initial.time) return null
    const count = game.inventory.find(row => row.itemId === itemId && !row.from)?.count
    if (!count) return null
    try {
      return inventoryAction(owner)?.offer({ id, count, date: game.date, time: game.time })
    } catch (error) {
      console.warn('[mods] inventory action failed', owner, error)
      return null
    }
  }
  const label = preview()?.label
  if (!label) return null
  return {
    label,
    use: () => {
      const action = preview()
      return action?.label === label && spendPackage(owner, id, action.next)
    }
  }
}
