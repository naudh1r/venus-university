import { useGameStore } from '../stores/gameStore'
import { deliverModBot } from '../stores/textingLoop'
import { botChatIdOf, botContactOf } from './hooks'

/**
 * Says lines as the bot a mod registered with `botContact`, in its own thread in Chats. With `asked`,
 * that line goes up as the reader's first and the bot types its answer. An exact message in the saved
 * thread matching `once` keeps them from being said again; include that line among `lines`.
 * Answers whether the lines were taken: not without the hook or its mod on, outside a playthrough, or
 * asked while the bot is still answering.
 */
export function botSays(
  modId: string,
  lines: readonly string[],
  options: { once?: string; asked?: string } = {}
): boolean {
  const chatId = botChatIdOf(modId)
  const game = useGameStore.getState()
  if (lines.length === 0 || !botContactOf(chatId)) return false
  if (!game.playthroughId || game.replaying || game.createdScene) return false
  // Every message on file, one not yet shown among them.
  const messages = game.bunnyboard.conversations[chatId]?.messages ?? []
  if (options.once !== undefined && messages.some((message) => message.text === options.once)) return false
  return deliverModBot(chatId, lines, options.asked)
}
