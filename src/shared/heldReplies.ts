import { heldReplyShown, type ChatClock } from './chatVisibility'
import type { Conversation, TimeSlot } from './types'

type Slot = { date: number; time: TimeSlot }

const slotNumber = ({ date, time }: Slot): number => date * 2 + time

/** A reply waits through the next class only when she and the reader take that same class. */
export function sharedReplyClass(
  commitment: { kind: 'class'; code: string } | { kind: 'shift' } | null,
  readerClass: string | null
): string | null {
  return commitment?.kind === 'class' && commitment.code === readerClass ? commitment.code : null
}

/** A written or still-pending held reply owns her text at its due landing, including overdue recovery. */
export function heldReplyDueAt(held: Conversation['heldReply'], date: number, time: TimeSlot): boolean {
  return held !== undefined && held.until.date * 2 + held.until.time <= date * 2 + time
}

/** The send-time wait only exists for a held reply to a current commitment. */
export function busyReplyWait(held: Slot | undefined, commitment: { kind: 'class' | 'shift' } | null, sentAt: Slot): Slot | undefined {
  return held && commitment ? sentAt : undefined
}

/** An invitation moves out of the hold only once it can actually be read. */
export function heldMeetupAtLanding(held: Conversation['heldReply'], clock: ChatClock, pending: boolean) {
  if (!held?.meetup || pending || held.blocked || !heldReplyShown(held, clock)) return null
  return slotNumber(held.meetup) >= slotNumber(clock) ? held.meetup : null
}

/** A completed scene can take precedence over a shared class in a later slot. */
export function heldReplyAtBoundary(held: Conversation['heldReply'], slot: Slot, sharedScene: boolean): 'commitment' | 'class' | null {
  if (!held) return null
  const now = slotNumber(slot)
  if (held.afterClass && slotNumber(held.afterClass) === now) return 'class'
  if (!held.afterCommitment || slotNumber(held.afterCommitment) !== now) return null
  if (held.afterClass && slotNumber(held.afterClass) > now && !sharedScene) return null
  return 'commitment'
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
