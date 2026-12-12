import { charKeyOf, globalSlotOf, pronounsOf, readerWordsOf, seededRand, type Character, type ReaderPronouns, type TimeSlot } from '@vx/modkit/shared'

import { AFTER_HOURS_MOD, afterHoursText } from './afterHoursText'

export { AFTER_HOURS_MOD }

/** A night spent together, kept until the morning it ends on has opened. */
export interface StayOver {
  /** Whose room it is in theirs; in the reader's, the first of them. */
  charId: string
  /** The second character who stayed, if two did. */
  also?: string
  room: 'herRoom' | 'hisRoom'
  morning: number
}

interface NightSleep {
  date: number
  cast: string[]
  asleep?: string[]
}

/** What the reader has to be at in a slot, as the kit reads it. */
export type Commitment =
  | { kind: 'class'; name: string }
  | { kind: 'shift'; employer: string }
  | { kind: 'plan'; with: readonly string[] }

/** The reader's phone status and the availability fixed at each landing. */
export interface AfterHours {
  busy: boolean
  /** The slot the reader chose Available in, over a class, shift or plan that made them Busy. */
  available?: number
  nightDone?: number
  stayOver?: StayOver
  sleep?: NightSleep
  weekendIdle?: { slot: number; charIds: string[] }
}

/** Restores the phone status and valid availability snapshots. */
export function normalize(stored: unknown): AfterHours {
  const data = typeof stored === 'object' && stored !== null ? stored as Partial<AfterHours> : {}
  const sleep = data.sleep
  const validSleep = sleep && Number.isInteger(sleep.date) &&
    Array.isArray(sleep.cast) && sleep.cast.every(id => typeof id === 'string')
  const asleep = validSleep && Array.isArray(sleep.asleep) && sleep.asleep.every(id => typeof id === 'string')
    ? sleep.asleep : undefined
  const idle = data.weekendIdle
  const validIdle = idle && Number.isInteger(idle.slot) &&
    Array.isArray(idle.charIds) && idle.charIds.every(id => typeof id === 'string')
  const stay = data.stayOver
  const validStay = stay && typeof stay === 'object' && typeof stay.charId === 'string' && stay.charId.length > 0 &&
    (stay.room === 'herRoom' || stay.room === 'hisRoom') && Number.isInteger(stay.morning)
  const also = validStay && typeof stay.also === 'string' && stay.also.length > 0 && stay.also !== stay.charId ? stay.also : undefined
  return {
    busy: data.busy === true,
    ...(typeof data.available === 'number' && Number.isInteger(data.available) ? { available: data.available } : {}),
    ...(typeof data.nightDone === 'number' && Number.isInteger(data.nightDone) ? { nightDone: data.nightDone } : {}),
    ...(validIdle ? { weekendIdle: { slot: idle.slot, charIds: idle.charIds } } : {}),
    ...(validSleep ? { sleep: { date: sleep.date, cast: sleep.cast, ...(asleep ? { asleep } : {}) } } : {}),
    ...(validStay ? { stayOver: { charId: stay.charId, ...(also ? { also } : {}), room: stay.room, morning: stay.morning } } : {})
  }
}

const AWAKE_AFTER_MEETING = 0.8
const AWAKE_WHEN_CLOSE = 0.6
const AWAKE_OTHERWISE = 0.5
const WEEKEND_IDLE_CHANCE = 0.4

/** Decides whether a contact has gone to sleep based on the evening just ended. */
export function asleepTonight(
  charKey: string, date: number, { metThisEvening, close }: { metThisEvening: boolean; close: boolean }
): boolean {
  const awake = metThisEvening ? AWAKE_AFTER_MEETING : close ? AWAKE_WHEN_CLOSE : AWAKE_OTHERWISE
  return seededRand(`${AFTER_HOURS_MOD}:sleep:${date}:${charKey}`)() >= awake
}

/** Rolls a weekend contact's availability for a single slot. */
export function idleAtHome(charKey: string, date: number, time: TimeSlot): boolean {
  return seededRand(`${AFTER_HOURS_MOD}:away:${date}:${time}:${charKey}`)() < WEEKEND_IDLE_CHANCE
}

/**
 * The characters in the cast the ledger says are staying over, in a room they can share: the
 * partner, whose room it is in theirs, and a second one when two stayed.
 */
export function stayOverOf(
  ledger: unknown, cast: readonly Character[]
): { partner: Character; also?: Character; room: 'herRoom' | 'hisRoom' } | null {
  if (!ledger || typeof ledger !== 'object') return null
  const { stayedOverWith, alsoStayedOver, stayedOverIn } = ledger as { stayedOverWith?: unknown; alsoStayedOver?: unknown; stayedOverIn?: unknown }
  if (typeof stayedOverWith !== 'string' || stayedOverWith === 'none' ||
    (stayedOverIn !== 'herRoom' && stayedOverIn !== 'hisRoom')) return null
  const keyed = (key: unknown): Character | undefined =>
    cast.find(contact => charKeyOf(contact.firstName, contact.lastName) === key)
  const partner = keyed(stayedOverWith)
  if (!partner) return null
  const also = alsoStayedOver === stayedOverWith ? undefined : keyed(alsoStayedOver)
  return { partner, ...(also ? { also } : {}), room: stayedOverIn }
}

/** A morning after an evening still owes its night until that morning's marker is recorded. */
export function nightOwed(to: { date: number; time: TimeSlot }, data: AfterHours): boolean {
  return to.time === 0 && to.date > 0 && data.nightDone !== globalSlotOf(to.date, to.time)
}

/**
 * The first opening line after the staged part of a morning after a night together: the line the
 * reply names as the one where they have parted, else the line after the last words of anyone who
 * stayed, else the line after waking.
 */
export function stagedUntil(reply: { homeLine?: unknown; lines?: unknown }, keys: readonly string[]): number {
  const lines = Array.isArray(reply.lines) ? reply.lines : []
  let last = -1
  lines.forEach((line, index) => {
    const speaker = line && typeof line === 'object' ? (line as { speaker?: unknown }).speaker : undefined
    if (typeof speaker === 'string' && keys.includes(speaker)) last = index
  })
  // A named line before the last words of anyone who stayed would cut the staged dialogue.
  const named = reply.homeLine
  if (typeof named === 'number' && Number.isInteger(named) && named > Math.max(last, 0) && named <= lines.length) return named
  return Math.min(lines.length, last >= 0 ? last + 1 : 1)
}

type Contact = Pick<Character, 'firstName' | 'gender'>

/** A contact's words in a prompt about the two of them. */
function contactWords(contact: Contact) {
  const p = pronounsOf(contact)
  return { subject: p.they, Subject: p.They, object: p.them, possessive: p.their }
}

/**
 * Busy on its own: a class, shift or plan in the slot, unless the reader chose Available in that
 * same slot. A slot without one, or a later slot with one, is not overridden.
 */
export function busyByCommitment(data: Pick<AfterHours, 'available'>, slot: number, commitment: Commitment | null): boolean {
  return commitment !== null && data.available !== slot
}

/** The status after the reader's click in `slot`: Available holds for the rest of a committed slot. */
export function toggledStatus(data: AfterHours, slot: number, commitment: Commitment | null): AfterHours {
  const { available: _available, ...rest } = data
  if (data.busy || busyByCommitment(data, slot, commitment)) {
    return { ...rest, busy: false, ...(commitment ? { available: slot } : {}) }
  }
  return { ...rest, busy: true }
}

/** Why the status is Busy on its own, with the plan's people named by first name. */
export function commitmentWords(commitment: Commitment, firstNames: readonly string[]): string {
  if (commitment.kind === 'class') return afterHoursText.inClass
  if (commitment.kind === 'shift') return afterHoursText.atWork
  const names = firstNames.length <= 1 ? firstNames.join('')
    : `${firstNames.slice(0, -1).join(', ')} and ${firstNames[firstNames.length - 1]}`
  return names ? afterHoursText.plansWith(names) : afterHoursText.plansWith('friends')
}

/** Keeps the contact from suggesting a meet-up while the reader is busy, saying where they are when it is known. */
export function busyPrompt(contact: Contact, where?: string): string {
  const p = contactWords(contact)
  const busy = where ? `the reader is busy right now (${where.toLowerCase()})` : 'the reader is staying in for now'
  return `In the background: ${busy}, so ${contact.firstName} does not suggest meeting up right now. Making plans for another time is fine. It is not something ${p.subject} talks about.`
}

/** Keeps the late-night exchange in their rooms without making the hour a topic. */
export function nightPrompt(contact: Contact): string {
  const p = contactWords(contact)
  return `It is late at night, and students are expected to be in their own dorm rooms by now. ${contact.firstName} and the reader are both in their rooms, and neither is going anywhere tonight, so ${p.subject} does not suggest meeting up now. Making plans for another time is fine. It is just the hour, not something to remark on.`
}

export const stayOverPrompt = "This is the evening. If the scene ends in another character's dorm room or the reader's, and both of them want it, they can spend the night there together. It is only an option, never a goal."

/** Lets a scene of three or more play out whole, then keeps two at most for the night. */
export const stayOverCapPrompt = "However many are in the scene, it plays out with all of them. Only when it ends and they settle in for the night can at most two characters stay with the reader; anyone else finds a reason to head home then, never the one whose room it is."

/**
 * Tells a daytime exchange that the reader's class or shift tonight is the last thing of the day: a
 * meet-up tonight takes its place, and nothing comes after it.
 */
export function lastThingTonightPrompt(commitment: Exclude<Commitment, { kind: 'plan' }>): string {
  const what = commitment.kind === 'class' ? `the reader's ${commitment.name} class` : `the reader's shift at ${commitment.employer}`
  return `In the background: ${what} tonight is the last part of the day, so nothing can happen after it. Meeting up tonight would mean skipping it; anything else is for another day.`
}

/** Names the stay-over partner, a second guest and the room using the ledger's saved keys. */
export function stayOverLedgerInstruction(pronouns: ReaderPronouns): string {
  const reader = readerWordsOf(pronouns)
  return `Set stayedOverWith to the key of the character spending tonight with the reader as the scene ends; in a character's room, the one whose room it is. Set alsoStayedOver to the key of a second character spending the night with them too, or "none". Set stayedOverIn to "herRoom" for a character's room or "hisRoom" for the reader's room, regardless of pronouns. Set all three to "none" if ${reader.he} is spending the night alone. Count only someone the scene shows staying the night: agreeing to stay, settling in to sleep, or falling asleep there. Being in a room together, or in bed, is not enough; if the scene stops before that is decided, set all three to "none".`
}

/** Stages waking together, the parting lines of whoever stayed and the return to the usual morning. */
export function morningReturnPrompt(
  stayed: readonly [{ contact: Contact; key: string }, ...{ contact: Contact; key: string }[]],
  room: 'herRoom' | 'hisRoom',
  pronouns: ReaderPronouns
): string {
  const [{ contact, key }, second] = stayed
  const name = contact.firstName
  const p = contactWords(contact)
  const reader = readerWordsOf(pronouns, contact.gender ?? 'female')
  const atTheirs = room === 'herRoom'
  const place = atTheirs ? `${p.possessive} room` : "the reader's room"
  const example = atTheirs ? 'Pull the door shut on your way out.' : "I'll text you after class."
  const rules = `Do not sum up or describe what happened between them last night. Every entry in "lines" has "speaker" and "emotion": "" for both on narration;`
  if (!second) {
    const speech = `three or four lines of ${name} talking to ${reader.him}, one after another: only ${p.possessive} words, each with "speaker" set to "${key}" and "emotion" to how ${p.subject} looks saying it`
    const beats = atTheirs
      ? `first, one line where ${reader.he} wakes up beside ${p.object}; then, as the reader leaves, ${speech}; then one line where ${reader.he} gets back to ${reader.his} room; then the morning as usual.`
      : `first, one line of them waking up there together; then, as ${name} leaves, ${speech}; then one line of ${name} heading off; then the morning as usual.`
    const home = atTheirs ? 'the line where the reader gets home' : `the first line after ${name} has gone`
    return `Last night the reader stayed over with ${name} in ${place} (see the latest scene). This morning's opening is the one time dialogue and someone else on screen are allowed. Write it as short lines, one beat each: ${beats} ${rules} ${p.possessive} own words are never written into a narration line. For example: {"text": "${example}", "speaker": "${key}", "emotion": "happy"}. Set "homeLine" to the index in "lines" of ${home}.`
  }
  const other = second.contact.firstName
  const names = `${name} and ${other}`
  const speech = `five to seven lines of ${names} talking to ${reader.him}, in whatever order fits: only their own words, each with "speaker" set to the key of whoever says it ("${key}" for ${name}, "${second.key}" for ${other}) and "emotion" to how they look saying it`
  const beats = atTheirs
    ? `first, one line where ${reader.he} wakes up beside them both; then, as the reader and ${other} leave, ${speech}; then one line where ${reader.he} gets back to ${reader.his} room; then the morning as usual.`
    : `first, one line of the three of them waking up there together; then, as ${names} leave, ${speech}; then one line of them heading off; then the morning as usual.`
  const home = atTheirs ? 'the line where the reader gets home' : `the first line after ${names} have gone`
  return `Last night the reader stayed over with ${names} in ${place} (see the latest scene). This morning's opening is the one time dialogue and other people on screen are allowed. Write it as short lines, one beat each: ${beats} ${rules} their own words are never written into a narration line. For example: {"text": "${example}", "speaker": "${key}", "emotion": "happy"}. Set "homeLine" to the index in "lines" of ${home}.`
}

/** The contact is catching up in the morning after going to sleep. */
export function sleepingTextPrompt(contact: Contact): string {
  const p = pronounsOf(contact)
  return `${contact.firstName} fell asleep before reading the reader's messages. Write the reply ${p.they} sends in the morning after reading them. ${p.They} can mention falling asleep, but there's no need to make a topic of it.`
}

/** The contact catches up after some time at home away from the phone. */
export function awayTextPrompt(contact: Contact, time: TimeSlot): string {
  const p = pronounsOf(contact)
  const possibilities = time === 0
    ? 'Sleeping in is as possible as being on a call or doing something around the room.'
    : 'A call or something around the room would fit. A nap is possible if it suits the contact and the evening.'
  return `${contact.firstName} was at home and away from the phone when the reader's messages came in. Decide what ${p.they} had been doing, to suit the character and the time. ${possibilities} Write the reply that comes later, when ${p.they} can catch up. ${p.They} can mention the delay without making a topic of it.`
}

/** The reply catches up after the commitment, without making it a required topic. */
/** Agreements that say the same thing twice: never a reaction and a follow-up from one pair. */
const DOUBLED_YES: ReadonlyArray<readonly [string, string]> = [['okay,', 'count me in'], ['okay,', "i'm in"]]

/**
 * The reader's Yes, always a reaction and a follow-up: a pair never agrees twice, and the line is
 * never the reader's previous Yes in the thread.
 */
export function composeYes(
  parts: { reactions: readonly string[]; followUps: readonly string[] },
  rand: () => number,
  previous?: string
): string {
  const pick = <T,>(list: readonly T[]): T => list[Math.floor(rand() * list.length)]
  let line = ''
  for (let tries = 0; tries < 8; tries++) {
    const reaction = pick(parts.reactions)
    const followUps = parts.followUps.filter(followUp => !DOUBLED_YES.some(([r, f]) => r === reaction && f === followUp))
    line = `${reaction} ${pick(followUps)}`
    if (line !== previous) return line
  }
  return line
}

/**
 * When a held reply is sent, which is when the contact is back on the phone: one asleep sends it in
 * the morning, one held to an evening sends it then, and one held from the evening sends it later
 * that night (read the next morning when the night is skipped, still as last night's reply).
 */
export function heldReplyWhen(contact: Contact, asleep: boolean, until: { time: TimeSlot }): string {
  const p = contactWords(contact)
  const when = asleep ? 'tomorrow morning' : until.time === 1 ? 'this evening' : 'later tonight'
  return `${contact.firstName} sends this reply ${when}, when ${p.subject} ${p.subject === 'they' ? 'are' : 'is'} back on the phone. Write it from then: anything from earlier in the day is already past.`
}

export function busyTextPrompt(
  contact: Contact,
  commitment: { kind: 'class'; name: string } | { kind: 'shift'; employer: string },
  pronouns: ReaderPronouns
): string {
  const p = contactWords(contact)
  const reader = readerWordsOf(pronouns, contact.gender ?? 'female')
  const place = commitment.kind === 'class' ? `in ${commitment.name}` : `at ${p.possessive} shift at ${commitment.employer}`
  const after = commitment.kind === 'class' ? 'class' : 'work'
  return `${contact.firstName} is ${place} right now and cannot text. ${p.Subject} will read the reader's messages once it is over, in the next half of the day, and the reply you write is the one ${p.subject} sends then: as ${p.subject} would after ${after}, catching up on what ${reader.he} said. It is not something ${p.subject} needs to dwell on unless ${p.subject} wants to.`
}
