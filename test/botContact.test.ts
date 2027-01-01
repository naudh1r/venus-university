import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { registerHooks, setHookRules, botChatIdOf, botContactOf } from '../src/renderer/mods/hooks'
import { useGameStore } from '../src/renderer/stores/gameStore'
import { useBunnyboardStore } from '../src/renderer/stores/bunnyboardStore'
import { character, playthroughRecord, stubApi } from './fixtures'

stubApi({ jobs: { onProgress: () => () => {} } })
const { botSays } = await import('../src/renderer/mods/botContact')
const { sendMessage } = await import('../src/renderer/stores/textingLoop')
const { promptState, scheduleInput } = await import('../src/renderer/stores/loop/promptState')
const { resetLoop } = await import('../src/renderer/stores/gameLoop')

const mod = 'clinic'
const chat = botChatIdOf(mod)
const game = useGameStore.getState
const said = () => game().bunnyboard.conversations[chat]?.messages.map(({ sender, text }) => [sender, text]) ?? []
let on = true

registerHooks(mod, { botContact: { name: 'Clinic', title: 'Office', Mark: () => null } })

beforeEach(() => {
  vi.useFakeTimers()
  on = true
  setHookRules({ isOn: () => on, order: () => 0 })
  game().reset()
  useBunnyboardStore.getState().reset()
  const save = { ...game().toGameSave(), playthroughId: 'p', date: 3, time: 0, chatShownThrough: { date: 3, time: 0 } }
  game().loadSave(JSON.parse(JSON.stringify(save)), playthroughRecord(), { ann: character({ charId: 'ann' }) })
})
afterEach(() => vi.useRealTimers())

it('speaks once, answers one question at a time and drops an answer whose game was left', async () => {
  expect(botSays(mod, ['Hello.'], { once: 'Hello.' })).toBe(true)
  expect(botSays(mod, ['Hello.'], { once: 'Hello.' })).toBe(false)
  expect(game().bunnyboard.conversations[chat].unread).toBe(1)
  expect(botSays(mod, ['One.', 'Two.'], { asked: 'Why?' })).toBe(true)
  expect(botSays(mod, ['Three.'], { asked: 'And?' })).toBe(false)
  await vi.runAllTimersAsync()
  expect(said()).toEqual([['contact', 'Hello.'], ['player', 'Why?'], ['contact', 'One.'], ['contact', 'Two.']])
  expect(botSays(mod, ['Late.'], { asked: 'Again?' })).toBe(true)
  resetLoop()
  await vi.runAllTimersAsync()
  expect(said().at(-1)).toEqual(['player', 'Again?'])
})

it('leaves the next game’s answer busy when one from the last game gives up', async () => {
  botSays(mod, ['Old.'], { asked: 'A?' })
  await vi.advanceTimersByTimeAsync(100)
  resetLoop()
  useBunnyboardStore.getState().reset()
  expect(botSays(mod, ['New, and long enough to keep it typing for a while yet.'], { asked: 'B?' })).toBe(true)
  while (said().length < 3) {
    expect(useBunnyboardStore.getState().busyCharIds).toContain(chat)
    await vi.advanceTimersByTimeAsync(50)
  }
  expect(said().at(-1)![1]).toMatch(/^New/)
})

it('keeps the thread through a save while its mod is off, and says nothing then', () => {
  botSays(mod, ['Hello.'])
  on = false
  expect(botContactOf(chat)).toBeUndefined()
  expect(botSays(mod, ['More.'])).toBe(false)
  game().loadSave(JSON.parse(JSON.stringify(game().toGameSave())), playthroughRecord(), {})
  expect(said()).toEqual([['contact', 'Hello.']])
  on = true
  expect(botContactOf(chat)?.name).toBe('Clinic')
  expect(botSays('other-mod', ['Hello.'])).toBe(false)
})

it('reaches no request, and cannot be written to', async () => {
  botSays(mod, ['Zyxt result.'], { asked: 'Zyxt question' })
  await vi.runAllTimersAsync()
  await sendMessage(chat, 'typed')
  expect(said()).toHaveLength(2)
  expect(JSON.stringify([promptState(), scheduleInput(3, 0)])).not.toContain('Zyxt')
})
