import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type {
  BankedOpening,
  GameSave,
  LedgerResponse,
  Result,
  SaveDraft,
  SceneState
} from '@shared/types'
import { useCrossingStore } from '../src/renderer/stores/crossingStore'
import { useGameStore } from '../src/renderer/stores/gameStore'
import { openingScene } from '../src/renderer/stores/loop/saves'
import { loopState, resetLoopState } from '../src/renderer/stores/loop/state'
import { calendarEvent, charInfo, character, playthroughRecord, restoreApi, sceneLines, stubApi } from './fixtures'
import type { LorebookRecord } from '../src/shared/lorebookRecord'

/**
 * Where a loaded save puts playback. A load that reads its marks wrong either replays lines the
 * reader already had, skips the ones still queued, or holds a decision point where there is
 * none — and leaving then writes that point over the autosave.
 */

// `gameLoop` reaches `jobStore`, which subscribes to `jobs:progress` at module scope — so the
// bridge has to exist before the import, not the call.
stubApi({ jobs: { onProgress: () => () => {} } })
const { advance, enterGame } = await import('../src/renderer/stores/gameLoop')
const { registerHooks, setHookRules } = await import('../src/renderer/mods/hooks')

/** A save of the store as it starts, under `saveId`, holding `scene`. */
function saveOf(scene: SceneState, saveId = 'manual07'): GameSave {
  useGameStore.getState().reset()
  return {
    ...useGameStore.getState().toGameSave(),
    playthroughId: 'p1',
    saveId,
    saveDate: 0,
    scene
  }
}

/** A solo scene's reply, `read` lines of it read and `queued` more to come. */
function replyScene(read: string[], queued: string[]): SceneState {
  const lines = sceneLines(...read)
  return {
    ...openingScene(sceneLines(...queued)),
    transcript: [...lines, ...sceneLines(...queued)],
    summary: 'They talked.',
    sceneLog: lines,
    currentLine: lines[lines.length - 1] ?? null
  }
}

beforeEach(() => {
  resetLoopState()
  stubApi({
    saves: {
      readProfilePicture: vi.fn(
        async (): Promise<Result<Uint8Array<ArrayBuffer> | null>> => ({ ok: true, data: null })
      )
    },
    lorebook: {
      read: vi.fn(async (): Promise<Result<LorebookRecord | null>> => ({ ok: true, data: null }))
    }
  })
})

afterEach(() => {
  restoreApi()
  vi.restoreAllMocks()
})

describe('enterGame', () => {
  it('shows a mid-reply save on its line, with the rest of the reply still queued', () => {
    const scene = { ...replyScene(['One.'], ['Two.', 'Three.', 'Four.']), resumeOnLine: true as const }
    enterGame(saveOf(scene), playthroughRecord(), {})

    const game = useGameStore.getState()
    expect(game.awaitingInput).toBe(false)
    expect(game.currentLine).toEqual({ speaker: '', text: 'One.' })
    expect(game.pendingLines).toEqual(sceneLines('Two.', 'Three.', 'Four.'))
    // Not a decision point: leaving from it writes nothing over the autosave.
    expect(loopState.decisionSave).toBeNull()
  })

  it('opens the input on a decision point and holds it for the way out', () => {
    const scene = replyScene(['Hello.'], [])
    const save = saveOf(scene)
    enterGame(save, playthroughRecord(), {})

    expect(useGameStore.getState().awaitingInput).toBe(true)
    expect(loopState.decisionSave).toBe(save.scene)
  })

  it('opens the input on a landing without making it a decision point', () => {
    // A live landing is not one either: nothing has been said that a reload could lose.
    const narration = sceneLines('Morning, and the quad is loud.')
    const scene: SceneState = {
      ...openingScene([]),
      sceneLog: narration,
      currentLine: narration[0]
    }
    enterGame(saveOf(scene), playthroughRecord(), {})

    expect(useGameStore.getState().awaitingInput).toBe(true)
    expect(loopState.decisionSave).toBeNull()
  })

  it('resumes an ending on its line, with what the ending banked restored', () => {
    const ledger: LedgerResponse = {}
    const opening = {
      lines: sceneLines('Evening.'),
      hangouts: [],
      events: [],
      cancellations: []
    } as unknown as BankedOpening
    const scene: SceneState = {
      ...replyScene(['Goodbye.'], []),
      endPending: true,
      ledger,
      opening,
      resumeOnLine: true
    }
    enterGame(saveOf(scene), playthroughRecord(), {})

    const game = useGameStore.getState()
    expect(game.sceneEnding).toBe(true)
    expect(loopState.pendingLedgerResult).toBe(ledger)
    expect(loopState.bankedOpening).toEqual(opening)
    // Nothing has advanced: the last line is still up and the status sequence not yet raised.
    expect(game.currentLine).toEqual({ speaker: '', text: 'Goodbye.' })
    expect(game.statusShown).toBe(false)
    expect(game.awaitingInput).toBe(false)
  })

  it('folds a slot opening back only into a boundary save', () => {
    const scene = replyScene(['Hello.'], [])
    enterGame(saveOf(scene, '1700000000000'), playthroughRecord(), {})
    expect(loopState.slotSaveId).toBe('1700000000000')

    enterGame(saveOf(scene, 'autosave'), playthroughRecord(), {})
    expect(loopState.slotSaveId).toBeNull()

    enterGame(saveOf(scene, 'manual07'), playthroughRecord(), {})
    expect(loopState.slotSaveId).toBeNull()
  })
})

describe('a save the night ending wrote', () => {
  it('keeps the night\'s paid ledger for its row to claim', () => {
    const narration = sceneLines('Late.')
    const save = saveOf({ ...openingScene([]), sceneLog: narration, currentLine: narration[0] })
    const bank = { key: '15|mia:t1', reply: { stats: {} } as LedgerResponse }
    enterGame({ ...save, heldNightLedger: bank }, playthroughRecord(), {})
    expect(loopState.nightLedger).toEqual(bank)

    enterGame(save, playthroughRecord(), {})
    expect(loopState.nightLedger).toBeNull()
  })

  it('opens the morning from the opening it already wrote, without asking for another', async () => {
    const slotIntro = vi.fn()
    stubApi({
      saves: {
        readProfilePicture: vi.fn(async (): Promise<Result<Uint8Array<ArrayBuffer> | null>> => ({ ok: true, data: null })),
        overwrite: vi.fn(async (): Promise<Result<GameSave>> => ({ ok: true, data: {} as GameSave }))
      },
      lorebook: { read: vi.fn(async (): Promise<Result<LorebookRecord | null>> => ({ ok: true, data: null })) },
      // Any request at all fails the test; delta listeners only subscribe.
      llm: new Proxy({}, { get: (_, name) => String(name).startsWith('on') ? () => () => {} : slotIntro })
    })
    const morningOpening = { lines: sceneLines('You wake to the hall waking up.'), hangouts: [], events: [], cancellations: [] }
    // An ordinary morning, past move-in week's authored openings.
    enterGame({ ...saveOf(null as unknown as SceneState, '1700000000000'), date: 15, time: 0, scene: null, morningOpening },
      playthroughRecord(), {})

    await vi.waitFor(() => expect(useGameStore.getState().currentLine?.text).toBe('You wake to the hall waking up.'))
    expect(slotIntro).not.toHaveBeenCalled()
  })
})

describe('a held late night', () => {
  afterEach(() => setHookRules({ isOn: () => false, order: () => 0 }))

  it('settles once more as the evening it follows, before its morning opens', async () => {
    stubApi({
      saves: {
        readProfilePicture: vi.fn(async (): Promise<Result<Uint8Array<ArrayBuffer> | null>> => ({ ok: true, data: null })),
        overwrite: vi.fn(async (): Promise<Result<GameSave>> => ({ ok: true, data: {} as GameSave }))
      },
      lorebook: { read: vi.fn(async (): Promise<Result<LorebookRecord | null>> => ({ ok: true, data: null })) },
      // The morning's opening is never answered: the night has settled by the time it is asked.
      llm: new Proxy({}, { get: (_, name) => String(name).startsWith('on') ? () => () => {} : () => new Promise(() => {}) })
    })
    const settled = vi.fn()
    setHookRules({ isOn: id => id === 'night', order: () => 0 })
    registerHooks('night', {
      slotInterlude: () => ({ lines: [], rows: [{ label: 'Sleep', onPick: () => {} }], clock: 'late-night' }),
      slotSettled: settled
    })
    enterGame({ ...saveOf(null as unknown as SceneState, '1700000000000'), date: 15, time: 0, scene: null },
      playthroughRecord(), {})
    await vi.waitFor(() => expect(useGameStore.getState().interlude).not.toBeNull())
    expect(settled).not.toHaveBeenCalled()

    useGameStore.getState().interlude!.pick(0)
    await vi.waitFor(() => {
      advance()
      expect(settled).toHaveBeenCalled()
    })
    expect(settled).toHaveBeenCalledOnce()
    const [ctx] = settled.mock.calls[0]
    expect(ctx.lateNight).toEqual({ from: { date: 14, time: 1 }, to: { date: 15, time: 0 } })
    expect([ctx.before.date, ctx.before.time]).toEqual([14, 1])
    expect(ctx.closingCast).toEqual([])
    expect(ctx.ledger).toEqual({})
  })

  it('leaves a plan for its morning to the morning scene', async () => {
    stubApi({
      saves: {
        readProfilePicture: vi.fn(async (): Promise<Result<Uint8Array<ArrayBuffer> | null>> => ({ ok: true, data: null })),
        overwrite: vi.fn(async (): Promise<Result<GameSave>> => ({ ok: true, data: {} as GameSave }))
      },
      lorebook: { read: vi.fn(async (): Promise<Result<LorebookRecord | null>> => ({ ok: true, data: null })) },
      llm: new Proxy({}, { get: (_, name) => String(name).startsWith('on') ? () => () => {} : () => new Promise(() => {}) })
    })
    const settled = vi.fn()
    setHookRules({ isOn: id => id === 'plans', order: () => 0 })
    registerHooks('plans', {
      slotInterlude: () => ({ lines: [], rows: [{ label: 'Sleep', onPick: () => {} }], clock: 'late-night' }),
      slotSettled: settled
    })
    const save = saveOf(null as unknown as SceneState, '1700000000000')
    const breakfast = calendarEvent({ id: 'breakfast', date: 15, time: 0, title: 'Breakfast', charIds: ['a'] })
    enterGame({ ...save, date: 15, time: 0, scene: null, events: [breakfast] }, playthroughRecord(), {})
    await vi.waitFor(() => expect(useGameStore.getState().interlude).not.toBeNull())

    useGameStore.getState().interlude!.pick(0)
    await vi.waitFor(() => {
      advance()
      expect(settled).toHaveBeenCalled()
    })
    // Nobody is on the stage while the night settles, but the morning has not been played yet.
    expect(useGameStore.getState().events.find(event => event.id === 'breakfast')?.noShow).toBeUndefined()
  })

  it('keeps the night\'s paid ledger on its save when its row has no line', async () => {
    const autosave = vi.fn(async (_playthroughId: string, _draft: SaveDraft): Promise<Result<GameSave>> => ({ ok: true, data: {} as GameSave }))
    stubApi({
      saves: {
        readProfilePicture: vi.fn(async (): Promise<Result<Uint8Array<ArrayBuffer> | null>> => ({ ok: true, data: null })),
        overwrite: vi.fn(async (): Promise<Result<GameSave>> => ({ ok: true, data: {} as GameSave })),
        autosave
      },
      lorebook: { read: vi.fn(async (): Promise<Result<LorebookRecord | null>> => ({ ok: true, data: null })) },
      // The night's texting ledger answers; the morning's opening never does.
      llm: new Proxy({}, { get: (_, name) => String(name).startsWith('on') ? () => () => {}
        : name === 'completeLedger' ? async () => ({ ok: true, data: {} }) : () => new Promise(() => {}) })
    })
    setHookRules({ isOn: id => id === 'quiet', order: () => 0 })
    registerHooks('quiet', {
      slotInterlude: () => ({ lines: [], rows: [{ label: 'Sleep', onPick: () => {} }], clock: 'late-night' })
    })
    enterGame({ ...saveOf(null as unknown as SceneState, '1700000000000'), date: 15, time: 0, scene: null },
      playthroughRecord(), {})
    await vi.waitFor(() => expect(useGameStore.getState().interlude).not.toBeNull())
    // A text on the night, so the night has a ledger to pay for.
    const sarah = character({ charId: 'a' })
    useGameStore.setState({ chars: ['a'], characters: { a: sarah }, charInfo: { a: charInfo({ nameKnown: true }) },
      bunnyboard: { ...useGameStore.getState().bunnyboard, conversations: { a: { charId: 'a', messages: [], unread: 0 } } } as never })
    const store = useGameStore.getState()
    store.appendChatMessage('a', { id: 'q', sender: 'player', text: 'Still up?', date: store.date, time: store.time }, 0)

    useGameStore.getState().interlude!.pick(0)
    await vi.waitFor(() => expect(autosave).toHaveBeenCalled())
    expect(autosave.mock.calls[0][1]).toMatchObject({ heldNightLedger: { reply: {} } })
  })
})

describe('a held landing that is not a late night', () => {
  afterEach(() => setHookRules({ isOn: () => false, order: () => 0 }))

  it('opens on the opening the ending paid for, with the plans it made', async () => {
    const asked = vi.fn(() => new Promise(() => {}))
    stubApi({
      saves: {
        readProfilePicture: vi.fn(async (): Promise<Result<Uint8Array<ArrayBuffer> | null>> => ({ ok: true, data: null })),
        overwrite: vi.fn(async (): Promise<Result<GameSave>> => ({ ok: true, data: {} as GameSave }))
      },
      lorebook: { read: vi.fn(async (): Promise<Result<LorebookRecord | null>> => ({ ok: true, data: null })) },
      llm: new Proxy({}, { get: (_, name) => String(name).startsWith('on') ? () => () => {} : asked })
    })
    setHookRules({ isOn: id => id === 'call', order: () => 0 })
    registerHooks('call', {
      slotInterlude: () => ({ lines: [], rows: [{ label: 'Answer', onPick: () => {} }] })
    })
    enterGame({ ...saveOf(null as unknown as SceneState, '1700000000000'), date: 15, time: 0, scene: null },
      playthroughRecord(), {})
    const lunch = calendarEvent({ id: 'lunch', date: 15, time: 1, title: 'Lunch', charIds: ['a'] })
    loopState.bankedOpening = {
      lines: sceneLines('The phone goes quiet.'), hangouts: [], events: [lunch], cancellations: []
    } as unknown as BankedOpening
    await vi.waitFor(() => expect(useGameStore.getState().interlude).not.toBeNull())

    useGameStore.getState().interlude!.pick(0)
    // Nothing draws the crossing here: it is held as soon as it starts.
    await vi.waitFor(() => expect(useCrossingStore.getState().phase).not.toBe('idle'))
    useCrossingStore.setState({ phase: 'holding' })
    await vi.waitFor(() => {
      advance()
      expect(useGameStore.getState().currentLine?.text).toBe('The phone goes quiet.')
    })
    expect(asked).not.toHaveBeenCalled()
    expect(useGameStore.getState().events.map(event => event.id)).toContain('lunch')
  })
})
