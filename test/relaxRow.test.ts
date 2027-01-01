import { beforeEach, expect, it, vi } from 'vitest'
import { useGameStore } from '../src/renderer/stores/gameStore'
import { stubApi } from './fixtures'

stubApi({ jobs: { onProgress: () => () => {} } })
vi.mock('../src/renderer/stores/loop/promptState', async (original) => ({ ...(await original<object>()), applyCast: async () => {} }))
vi.mock('../src/renderer/stores/loop/exams', async (original) => ({ ...(await original<object>()), runQuietEnding: async () => {} }))
vi.mock('../src/renderer/stores/loop/hooks', async (original) => ({ ...(await original<object>()), advance: () => {} }))
const { relax } = await import('../src/renderer/stores/loop/relax')

const game = useGameStore.getState
const said = () => game().pendingLines.map((line) => line.text)
beforeEach(() => {
  game().reset()
  useGameStore.setState({ playthroughId: 'p', awaitingInput: true, date: 3, time: 0 })
})

it('plays a mod row’s own line before its picture, which goes with the stage', async () => {
  const picture = { day: 'clinic.webp' }
  await relax(false, { line: 'You wait.', picture })
  expect(said()).toEqual(['You wait.'])
  expect(game().relaxPicture).toEqual(picture)
  game().clearStage()
  expect(game().relaxPicture).toBeNull()
})

it('keeps the game’s own line and room for a row without them', async () => {
  await relax(false, {})
  expect(said()[0]).toContain('You stay in')
  expect(game().relaxPicture).toBeNull()
})
