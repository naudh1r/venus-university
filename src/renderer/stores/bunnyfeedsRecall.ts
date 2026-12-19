import { fallbackHandleOf, globalSlotOf, type Character, type PostComment } from '@vx/modkit/shared'
import { formatShortGameDate, postVisible } from '@vx/modkit/renderer'
import { commentData, visibleFeedComments } from './bunnyfeedsData'
import { pictureOf } from './bunnyfeedsPicture'
import { readBunnyfeedsContext } from './bunnyfeedsReadContext'

// One allowance for the whole request, including scenes with several commenters.
const THREAD_CHARS = 1200
const feedWord = /\b(?:posts?|photos?|pictures?|pics?|threads?|feed)\b/i
const words = (text: string): string[] => text.toLowerCase().match(/['’]s\b|@?[\p{L}\p{N}_]+(?:[.-][\p{L}\p{N}_]+)*/gu) ?? []

/** Match a poster by an unambiguous name or handle next to the feed reference. */
function postersIn(query: string, people: readonly Character[], handles: Record<string, string>): string[] {
  let longest = 1
  const aliases = new Map<string, string | null>()
  for (const person of people) {
    const { charId, firstName, lastName } = person
    for (const name of [firstName, [firstName, lastName].join(' '), '@' + handles[charId]]) {
      const parts = words(name)
      longest = Math.max(longest, parts.length)
      const key = parts.join(' ')
      if (key) aliases.set(key, aliases.has(key) && aliases.get(key) !== charId ? null : charId)
    }
  }
  const tokens = words(query.replaceAll('’', "'"))
  const ids = new Set<string>()
  for (let i = 0; i < tokens.length; i++) {
    let end = i + 1
    for (let j = i + 2; j <= Math.min(tokens.length, i + longest); j++) {
      if (aliases.has(tokens.slice(i, j).join(' '))) end = j
    }
    const id = aliases.get(tokens.slice(i, end).join(' '))
    const before = tokens.slice(Math.max(0, i - 2), i).join(' ')
    const after = tokens.slice(end, end + 5)
    const possessive = after[0] === "'s"
    const bare = tokens[i].startsWith('@') || /(?:^| )(?:on|under|about)$/.test(before)
    const subject = possessive ? after.slice(1) : bare ? after.slice(0, 1) : []
    const byName = /^(?:posts?|photos?|pictures?|threads?|pics?) (?:by|from)$/.test(before)
    if (id && (byName || subject.some(word => feedWord.test(word)))) ids.add(id)
    i = end - 1
  }
  return [...ids]
}

function shorten(text: string, limit: number): string {
  const line = text.replace(/\s+/g, ' ').trim()
  return line.length <= limit ? line : line.slice(0, limit - 1) + '…'
}

interface ThreadLine {
  text: string
  own: boolean
}

interface Thread {
  header: string
  caption: string
  photo: string
  comments: ThreadLine[]
}

/** Public comments by the present speakers, their parents and direct answers. */
function exchange(shown: PostComment[], participants: Set<string>): ThreadLine[] {
  const byId = new Map(shown.map(c => [c.id, c]))
  const own = new Set(shown.filter(c => participants.has(commentData.read(c).charId ?? '')))
  const parents = new Set([...own].map(c => commentData.read(c).replyTo))
  const speaker = (c: PostComment): string => commentData.read(c).player ? 'reader' : '@' + c.handle
  const lines: ThreadLine[] = []
  for (const c of shown) {
    const data = commentData.read(c)
    const parent = byId.get(data.replyTo ?? '')
    const direct = parent && own.has(parent)
    if (!own.has(c) && !parents.has(c.id) && !direct) continue
    // A player reply still waiting for its answer hasn't been read yet.
    if (data.player && !parents.has(c.id)) continue
    if (parent && commentData.read(parent).player && !parents.has(parent.id)) continue
    const target = parent && (!data.player || direct) ? ' → ' + speaker(parent) : ''
    lines.push({ text: speaker(c) + target + ': ' + c.text, own: own.has(c) })
  }
  return lines
}

/** One visible thread per named poster, shared across the whole cast. */
export function feedRecall(cast: readonly Character[], query: string): string[] {
  if (!cast.length || !feedWord.test(query)) return []
  const { characters, charInfo, calendar, date, time, heldSlot } = readBunnyfeedsContext()
  const people = Object.values(characters)
  const handles = Object.fromEntries(people.map(c =>
    [c.charId, charInfo[c.charId]?.handle ?? fallbackHandleOf(c.firstName, c.lastName)]))
  const posters = postersIn(query, people, handles)
  if (!posters.length) return []
  const now = globalSlotOf(date, time)
  const topics = new Set(words(query).filter(w => w.length > 3 && !feedWord.test(w) &&
    !/^(?:what|that|your|about|with|were|have|under|said|commented|replied|last|latest|this|there)$/.test(w)))
  for (const person of people) {
    for (const word of words(person.firstName + ' ' + person.lastName)) topics.delete(word)
  }
  const blocks: Thread[] = []
  for (const id of posters) {
    const others = cast.filter(c => c.charId !== id)
    if (!others.length) continue
    const matches = (charInfo[id]?.feed ?? []).flatMap(post => {
      const slot = globalSlotOf(post.date, post.time)
      if (slot > (heldSlot ?? now) || !postVisible(post)) return []
      const shown = visibleFeedComments(post.comments, now, heldSlot)
      const participants = others.filter(c => shown.some(line => commentData.read(line).charId === c.charId))
      if (!participants.length) return []
      const { picture, picturePeople, pictureWith } = pictureOf(post)
      const names = picturePeople?.join(', ') ?? [characters[id].firstName, pictureWith].filter(Boolean).join(', ')
      const subject = new Set(words([post.text, picture].join(' ')))
      const score = [...topics].filter(w => subject.has(w)).length
      const photo = picture ? 'Photo (' + names + '): ' + picture : ''
      return [{ post, slot, score, photo, participants, shown }]
    })
    const best = matches.reverse().sort((a, b) => b.score - a.score || b.slot - a.slot)[0]
    if (!best) continue
    const { post, photo, participants, shown } = best
    const who = participants.map(c => c.firstName + ' (@' + handles[c.charId] + ')').join(', ')
    const header = 'Post by ' + characters[id].firstName + ' (@' + handles[id] + '), ' +
      formatShortGameDate(post.date, calendar.season) + ' — commented by ' + who
    const comments = exchange(shown, new Set(participants.map(c => c.charId)))
    blocks.push({ header, caption: post.text, photo, comments })
    if (blocks.length === 2) break
  }
  if (!blocks.length) return []
  return ['PUBLIC FEED INTERACTIONS', ...blocks.map(block => renderThread(block, THREAD_CHARS / blocks.length))]
}

/** Keep the speaker's newest comments first when space runs short, then restore reading order. */
function renderThread({ header, caption, photo, comments }: Thread, limit: number): string {
  const context = [shorten(header, 110), shorten(caption, limit / 5), shorten(photo, limit / 6)].filter(Boolean)
  let room = limit - context.join('\n').length
  const kept = new Map<ThreadLine, string>()
  const newest = [...comments].reverse()
  for (const line of newest.sort((a, b) => Number(b.own) - Number(a.own))) {
    if (room < 50) break
    const text = shorten(line.text, Math.min(room - 1, 160))
    kept.set(line, text)
    room -= text.length + 1
  }
  return [...context, ...comments.map(line => kept.get(line)).filter(Boolean)].join('\n')
}
