import {
  characterInfo, currentRun, fileLatePost, runStale, type SlotSettled
} from '@vx/modkit/renderer'
import {
  affectionFor, areNpcFriends, charKeyOf, npcPairOf, relationshipTagOf, type Character, type TimeSlot
} from '@vx/modkit/shared'
import { genderOf } from '../../shared/photoGender'
import {
  checkScenePhoto, sceneGroupKey, type ScenePhotoCall, type ScenePhotoRosterPerson
} from '../../shared/photoScene'
import { photoGame } from './photoGame'
import { groupsOnCooldown } from './photoGroup'
import { canSendPhotos, savePhotoState } from './localPhotoStore'
import { prepareScenePostPhoto, startHeldPostPhoto, type PreparedPostPhoto } from './photoPost'
import { photoInvoke } from './photoInvoke'
import { currentPhotoConfiguration } from './photoConfiguration'
import { currentPhotoPpmState } from './photoPpm'
import { postPhoto } from './photoRecords'

type SceneFiling = { date: number; time: TimeSlot; prepared: PreparedPostPhoto }

/** Only a post passed to fileLatePost by this store carries a scene picture. */
export const sceneFilings = new WeakMap<object, SceneFiling>()
const requested = new WeakMap<object, Set<string>>()
const filingGroups = new WeakMap<object, Set<string>>()

function sceneRoster(cast: readonly Character[], game: ReturnType<typeof photoGame>): ScenePhotoCall['roster'] {
  return Object.fromEntries(cast.map(person => {
    const id = person.charId
    const info = characterInfo(id)
    const relationships = Object.fromEntries(cast.filter(other => other.charId !== id).map(other => {
      const pair = npcPairOf(game.npcRelationships, id, other.charId)
      const relation = pair?.dating !== undefined ? 'partners'
        : areNpcFriends(game.npcRelationships, id, other.charId) ? 'friends'
        : pair?.ended !== undefined ? 'exes'
        : (pair?.affinity ?? 0) < 0 ? 'rivals' : 'acquaintances or just met'
      return [other.charId, relation]
    }))
    const entry: ScenePhotoRosterPerson = {
      firstName: person.firstName,
      lastName: person.lastName,
      gender: genderOf(person),
      handle: info?.handle,
      look: person.baseAppearance,
      clothes: person.outfit,
      toReader: info?.flags.isLover ? 'partner'
        : info?.brokeUpOn !== undefined ? 'ex'
        : info ? relationshipTagOf(info.flags, affectionFor(info, game.date, person)) : undefined,
      relationships
    }
    return [id, entry]
  }))
}

export function requestScenePhoto({ before, ledger, closingCast, lateNight }: SlotSettled): void {
  if (lateNight || !closingCast.length || !before.playthroughId || !canSendPhotos()) return
  const summary = before.sceneSummary?.trim() || ledger?.summary?.trim()
  if (!summary) return
  const run = currentRun()
  const game = photoGame()
  const { date, time } = before
  const slot = `${date}:${time}`
  const slots = requested.get(run) ?? new Set<string>()
  if (slots.has(slot)) return
  if (Object.values(game.charInfo).some(info => (info.feed ?? []).some(post =>
    post.date === date && post.time === time && postPhoto.read(post)?.sceneShot
  ))) return
  slots.add(slot)
  requested.set(run, slots)

  const engine = currentPhotoConfiguration()?.settings.engine ?? 'sdxl'
  const call: ScenePhotoCall = {
    engine,
    limit: engine === 'anima' ? 4 : currentPhotoPpmState() === 'installed' ? 2 : 1,
    summary,
    roster: sceneRoster(closingCast, game),
    cooldown: groupsOnCooldown(game, date)
  }
  void (async () => {
    const answer = await photoInvoke('scenePhoto', [call])
    if (!answer.ok || runStale(run) || !canSendPhotos()) return
    const live = photoGame()
    const picked = checkScenePhoto(answer.data, {
      ...call, cooldown: groupsOnCooldown(live, date),
      limit: call.engine === 'sdxl' && currentPhotoPpmState() !== 'installed' ? 1 : call.limit
    })
    if (!picked) return
    const poster = live.characters[picked.poster]
    if (!poster) return
    const group = picked.shot.people.map(person => person.key)
    const key = sceneGroupKey(group)
    const groups = filingGroups.get(run) ?? new Set<string>()
    if (group.length > 1 && groups.has(key)) return
    filingGroups.set(run, groups)
    if (group.length > 1) groups.add(key)
    try {
      const prepared = await prepareScenePostPhoto(poster, picked.shot)
      if (!prepared || runStale(run) || !canSendPhotos()) return
      const post = { char: charKeyOf(poster.firstName, poster.lastName), text: picked.caption }
      sceneFilings.set(post, { date, time, prepared })
      await fileLatePost(post)
      if (runStale(run)) return
      savePhotoState()
      startHeldPostPhoto()
    } finally {
      groups.delete(key)
    }
  })().catch(error => console.warn('[photo] the after-scene photo failed:', error))
}
