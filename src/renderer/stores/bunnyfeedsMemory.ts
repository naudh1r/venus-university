import { BUNNYFEEDS, type HeldFeedMemory } from '../../shared/bunnyfeeds'
import { globalSlotOf, memoryStatusLine, type CharMemory, type Result, type SceneLine } from '@vx/modkit/shared'
import { addMemory, currentRun, modIsOn, modOptionOn, postVisible, recordField } from '@vx/modkit/renderer'
import { TEXT_LEDGER_FEED_LINES } from '../prompts/bunnyfeedsPrompt'
import { feedPronounsOf } from '../../shared/bunnyfeedsGender'
import { commentData, postData } from './bunnyfeedsData'
import { readBunnyfeedsContext } from './bunnyfeedsReadContext'

/** Where a held memory without a poster says it happened, as earlier test builds wrote it. */
const FEED_MEMORY_TAG = ', on the feed'

/** How a feed memory is found again to be replaced, earlier test builds' wordings included. */
const FEED_MEMORY_END = /, (on the feed|on Bunnyboard|on (?:her|his) post|under [^,]+'s post)$/

/** Where a feed memory says it happened: their own post, or the poster's they answered under. */
function whereTag(charId: string, posterId: string | undefined): string {
  if (!posterId) return FEED_MEMORY_TAG
  if (posterId === charId) {
    return `, on ${feedPronounsOf(readBunnyfeedsContext().characters[charId]).their} post`
  }
  const poster = readBunnyfeedsContext().characters[posterId]
  return poster ? `, under ${poster.firstName}'s post` : FEED_MEMORY_TAG
}

// The arrival slot moves with the memory's date when a new semester shifts the calendar.
const slotOffset = recordField<number | null>(BUNNYFEEDS, {
  empty: null,
  // At most the next morning can be filed ahead of the clock. Delayed posts can be older.
  normalize: value => typeof value === 'number' && Number.isSafeInteger(value) && value <= globalSlotOf(1, 0) ? value : null
})

function arrivalSlot(memory: Readonly<CharMemory>): number | null {
  const offset = slotOffset.read(memory)
  return offset === null ? null : globalSlotOf(memory.date, 0) + offset
}

/** Keep separate reactions that arrive together. An older answer cannot displace a newer slot. */
function fileFeedMemory(one: HeldFeedMemory, date: number, run: object): Result<null> {
  const { charId, at, type, desc, posterId } = one
  const memories = readBunnyfeedsContext().charInfo[charId]?.memories ?? []
  let migrated = false
  for (const memory of memories) {
    if (!memory.ex || !Object.hasOwn(memory.ex, BUNNYFEEDS)) continue
    migrated = true
    const slot = arrivalSlot(memory)
    if (slot === null) continue
    if (slot > at) return { ok: true, data: null }
    // An answer arriving after midnight ages with the others in its slot.
    if (slot === at) date = memory.date
  }
  const entry = slotOffset.with<CharMemory>(
    { date, type, desc: desc + whereTag(charId, posterId) }, at - globalSlotOf(date, 0)
  )
  const legacy = (memory: Readonly<CharMemory>): boolean => FEED_MEMORY_END.test(memory.desc)
  return addMemory(BUNNYFEEDS, charId, entry, {
    run,
    replacing: memory => {
      const slot = arrivalSlot(memory)
      return slot === null ? legacy(memory) : slot < at
    },
    ...(migrated ? {} : { replacingUnmarked: legacy })
  })
}

/** Keeps a thread's memories on one post until the slot its answers show. */
export function holdFeedMemories(
  posterId: string,
  postId: string,
  memories: readonly HeldFeedMemory[],
  run: object = currentRun()
): Result<null> {
  if (memories.length === 0) return { ok: true, data: null }
  return postData.update({ kind: 'post', charId: posterId, postId }, data => ({
    ...data, heldMemories: [...(data.heldMemories ?? []), ...memories]
  }), { run })
}

/** Identifies one pending memory after a reader supplied a detached copy. */
function sameHeld(a: HeldFeedMemory, b: HeldFeedMemory): boolean {
  return a.charId === b.charId && a.at === b.at && a.type === b.type &&
    a.desc === b.desc && a.posterId === b.posterId
}

/** Clear a held entry once filed or superseded. Failed writes stay pending. */
export function fileDueFeedMemories(through: number, run: object = currentRun()): void {
  const game = readBunnyfeedsContext()
  for (const posterId of Object.keys(game.charInfo)) {
    for (const post of game.charInfo[posterId]?.feed ?? []) {
      if (!postVisible(post)) continue
      const due = (postData.read(post).heldMemories ?? []).filter(one => one.at <= through)
      for (const one of due) {
        const result = fileFeedMemory(one, game.date, run)
        if (!result.ok) continue
        postData.update({ kind: 'post', charId: posterId, postId: post.id }, data => {
          const held = data.heldMemories ?? []
          const at = held.findIndex(entry => sameHeld(entry, one))
          if (at < 0) return undefined
          const left = held.filter((_, index) => index !== at)
          const { heldMemories: _done, ...rest } = data
          return left.length ? { ...rest, heldMemories: left } : rest
        }, { run })
      }
    }
  }
}

/** Every memory held for this global slot or before, not yet filed. */
function dueFeedMemories(through: number): HeldFeedMemory[] {
  const game = readBunnyfeedsContext()
  return Object.values(game.charInfo).flatMap(info => (info.feed ?? []).filter(postVisible).flatMap(post =>
    (postData.read(post).heldMemories ?? []).filter(one => one.at <= through)
  ))
}

/** The closing's feed-memory announcements, with the same names and words as native memories. */
export function feedStatusLines(through: number): SceneLine[] {
  if (!modIsOn(BUNNYFEEDS) || !modOptionOn(BUNNYFEEDS, 'announce')) return []
  const game = readBunnyfeedsContext()
  return dueFeedMemories(through).map(({ charId, type, desc, youDesc, posterId }) => {
    const character = game.characters[charId]
    const name = character && game.charInfo[charId]?.nameKnown ? character.firstName : '???'
    const where = whereTag(charId, posterId)
    // Words already said to the reader as "you" have no "the reader" left to turn, so they stand.
    if (youDesc) return memoryStatusLine(name, { type, desc: `${youDesc}${where}` })
    // An older memory has only its third-person words. Turning them into "you" reads every "him"
    // and "his" as the reader's, which is right only for a girl's memory of a reader who is he;
    // otherwise the reader is named.
    const guessable = character?.gender !== 'male' && game.readerPronouns === 'he'
    const said = guessable ? desc : desc.replace(/\bthe reader\b/gi, game.playerFirstName || 'the reader')
    return memoryStatusLine(name, { type, desc: `${said}${where}` })
  })
}

/** The texting ledger's note when one of the girls has player comments under her posts. */
export function textLedgerFeedLines(charKeys: readonly string[]): string[] {
  if (!modIsOn(BUNNYFEEDS)) return []
  const { charKeyToId, charInfo } = readBunnyfeedsContext()
  const commented = charKeys.some(key =>
    (charInfo[charKeyToId[key] ?? '']?.feed ?? []).some(post =>
      (post.comments ?? []).some(one => commentData.read(one).player)
    )
  )
  return commented ? [...TEXT_LEDGER_FEED_LINES, ''] : []
}
