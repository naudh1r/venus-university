import { useGameStore } from '../stores/gameStore'
import { castableIds, charUnavailableNow, charOverlayGroupNow, isHomebound } from '../stores/timetable'
import { sceneActiveOf } from '../stores/textingLoop'
import { isOrientationSlot } from '../prompts/introScript'
import { isGraduationSlot } from '../prompts/graduation'
import { modIsOn } from '../stores/modsStore'
import { currentRun, loopState, runStale } from '../stores/loop/state'
import { PORTRAIT_SLOTS } from '../stores/stageStep'
import { manualSaveOffer } from '../stores/loop/saves'

/** True between ordinary playable scenes, while the reader can start an encounter. */
export function canInviteToScene(): boolean {
  const g = useGameStore.getState()
  return Boolean(manualSaveOffer() === 'open' && g.playthroughId && !g.activeGameOver && !g.createdScene && !g.replaying && !g.busy && !g.streaming &&
    !g.sceneEnding && !g.endingInFlight && !sceneActiveOf(g) && !isOrientationSlot(g.date,g.time,g.semesterIndex) &&
    !isGraduationSlot(g.date,g.time))
}

/** Apply the native timetable, resting, group and event rules to the current slot. */
export function freeForInvitation(id: string): boolean {
  const g = useGameStore.getState()
  return Boolean(g.playthroughId && g.chars.includes(id) && g.charInfo[id]?.nameKnown &&
    !charUnavailableNow(id) && !isHomebound(g.characters[id],g.charInfo[id],g.date,g.time) && !charOverlayGroupNow(id) &&
    !g.events.some(event => event.date === g.date && event.time === g.time && event.charIds.includes(id)))
}

/** Re-evaluate invitation availability, including changes within the same slot. */
export function subscribeInvitations(listener: () => void): () => void {
  return useGameStore.subscribe(listener)
}

/** Open an ordinary native scene with one invited participant. Initialize the mod's field
 * through its own handle after staging and before the first prompt. */
export async function startInvitedScene(modId: string, id: string, action: string, initialize: () => void, eligible: () => boolean = () => true): Promise<void> {
  await enterWhile(modId, [id], action, initialize, () => freeForInvitation(id) && eligible())
}

/** Open a scene of the mod's own with exactly `cast`: nobody, or up to three characters the reader
 * knows by name, or has yet to meet where `strangers` lets them in, whatever else they had on this slot. It runs turn by turn until a reply ends it,
 * and is initialized as an invited scene is. Nobody tells a waiting secret in it, and an opening
 * the reader gives up on leaves the box empty. */
export async function startStagedScene(
  modId: string, cast: readonly string[], action: string, initialize: () => void, eligible: () => boolean = () => true,
  { strangers = false }: { strangers?: boolean } = {}
): Promise<void> {
  await enterWhile(modId, cast, action, initialize, () => {
    const g = useGameStore.getState()
    return cast.length <= PORTRAIT_SLOTS && new Set(cast).size === cast.length &&
      cast.every(id => castableIds().includes(id) && (strangers || g.charInfo[id]?.nameKnown)) && eligible()
  }, true)
}

/** Enters the scene once its entry has loaded, if the slot, the game and `open` still allow it. */
async function enterWhile(modId: string, cast: readonly string[], action: string, initialize: () => void, open: () => boolean, staged = false): Promise<void> {
  const run = currentRun()
  const original = useGameStore.getState()
  const { enterInvitedScene } = await import('../stores/loop/invitedScene')
  const now = useGameStore.getState()
  if (runStale(run) || original.loads !== now.loads || original.date !== now.date || original.time !== now.time ||
      !modIsOn(modId, loopState.record) || !canInviteToScene() || !open() || !action.trim() || action.length > 4000) {
    throw Error('This invitation is no longer available.')
  }
  await enterInvitedScene(modId, cast, action, initialize, staged)
}
