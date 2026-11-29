import { heldReplyShown, type ChatClock } from './chatVisibility'
import type { Conversation, TimeSlot } from './types'

type Slot = { date: number; time: TimeSlot }

const slotNumber = ({ date, time }: Slot): number => date * 2 + time

/** A written or still-pending held reply owns her text at its due landing, including overdue recovery. */
export function heldReplyDueAt(held: Conversation['heldReply'], date: number, time: TimeSlot): boolean {
  return held !== undefined && held.until.date * 2 + held.until.time <= date * 2 + time
}

/** An invitation moves out of the hold only once it can actually be read. */
export function heldMeetupAtLanding(held: Conversation['heldReply'], clock: ChatClock, pending: boolean) {
  if (!held?.meetup || pending || held.blocked || !heldReplyShown(held, clock)) return null
  return slotNumber(held.meetup) >= slotNumber(clock) ? held.meetup : null
}

/** Accept a concrete time that is later than the message and still possible on delivery. */
export function heldMeetupOf(
  reply: { playerAsked?: boolean; characterOffered?: boolean; description?: string; date?: number; time?: number },
  sent: Slot,
  delivery: Slot
): NonNullable<NonNullable<Conversation['heldReply']>['meetup']> | null {
  const { date, time } = reply
  const description = typeof reply.description === 'string' ? reply.description.trim() : ''
  if (!(reply.playerAsked === true || reply.characterOffered === true) || !description ||
    typeof date !== 'number' || !Number.isSafeInteger(date) || date < 0 || (time !== 0 && time !== 1)) return null
  const meetup = { date, time, description } as const
  return slotNumber(meetup) > slotNumber(sent) && slotNumber(meetup) >= slotNumber(delivery) ? meetup : null
}
