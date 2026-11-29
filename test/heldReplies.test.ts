import { describe, expect, it } from 'vitest'
import { heldMeetupAtLanding, heldMeetupOf, heldReplyDueAt } from '@shared/heldReplies'
import type { Conversation } from '@shared/types'

describe('a held reply takes her invitation or reach-out at its landing', () => {
  it('excludes written and unwritten replies only once they are due, including overdue recovery', () => {
    for (const messageIds of [[], ['reply']]) {
      const held: Conversation['heldReply'] = { until: { date: 8, time: 0 }, firstPlayerId: 'text', messageIds }
      expect(heldReplyDueAt(held, 7, 1)).toBe(false)
      expect(heldReplyDueAt(held, 8, 0)).toBe(true)
      expect(heldReplyDueAt(held, 8, 1)).toBe(true)
    }
    expect(heldReplyDueAt(undefined, 8, 0)).toBe(false)
  })
})
describe('meet-ups in held replies', () => {
  const sending = { date: 7, time: 1 } as const
  const landing = { date: 8, time: 0 } as const
  const offer = { characterOffered: true, description: 'Coffee' }

  it('reveals a later proposal with its reply and preserves an invitation already standing', () => {
    const meetup = heldMeetupOf({ ...offer, ...landing }, sending, landing)!
    const held = { meetup, firstPlayerId: 'text', messageIds: ['reply'], until: landing }
    expect(heldMeetupAtLanding(held, sending, false)).toBeNull()
    expect(heldMeetupAtLanding(held, landing, false)).toEqual({ ...landing, description: 'Coffee' })
    expect(heldMeetupAtLanding(held, landing, true)).toBeNull()
    expect(heldMeetupAtLanding(undefined, landing, false)).toBeNull()
  })

  it('keeps an immediate request and a missed delivery slot from turning into an invitation', () => {
    expect(heldMeetupOf({ ...offer, ...sending }, sending, landing)).toBeNull()
    expect(heldMeetupOf({ ...offer, ...landing }, sending, { ...landing, time: 1 })).toBeNull()
  })
})
