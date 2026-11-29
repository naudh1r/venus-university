import { describe, expect, it } from 'vitest'
import { busyReplyWait, heldMeetupAtLanding, heldMeetupOf, heldReplyAtBoundary, heldReplyDueAt, sharedReplyClass } from '@shared/heldReplies'
import type { Conversation } from '@shared/types'

describe('waiting to write a busy reply until a shared next class ends', () => {
  it('requires the same class on both timetables, rather than work or a free slot', () => {
    expect(sharedReplyClass({ kind: 'class', code: 'BIO 101' }, 'BIO 101')).toBe('BIO 101')
    expect(sharedReplyClass({ kind: 'class', code: 'BIO 101' }, 'ART 201')).toBeNull()
    expect(sharedReplyClass({ kind: 'class', code: 'BIO 101' }, null)).toBeNull()
    expect(sharedReplyClass({ kind: 'shift' }, 'BIO 101')).toBeNull()
    expect(sharedReplyClass(null, 'BIO 101')).toBeNull()
  })
})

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
describe('busy replies settled at the scene boundary', () => {
  const sending = { date: 7, time: 1 } as const
  const landing = { date: 8, time: 0 } as const
  const held = { firstPlayerId: 'text', messageIds: [], until: landing, afterCommitment: sending }

  it('waits for the class in the sending slot', () => {
    expect(busyReplyWait(landing, { kind: 'class' }, sending)).toEqual(sending)
    expect(heldReplyAtBoundary({ ...held, afterClass: { ...sending, code: 'ART' } }, sending, true)).toBe('class')
    expect(heldReplyAtBoundary(held, landing, true)).toBeNull()
  })

  it('settles after a shared scene at work before a shared class in a later slot', () => {
    expect(busyReplyWait(landing, { kind: 'shift' }, sending)).toEqual(sending)
    const wait = { ...held, afterClass: { ...landing, code: 'ART' } }
    expect(heldReplyAtBoundary(wait, sending, true)).toBe('commitment')
    expect(heldReplyAtBoundary(wait, sending, false)).toBeNull()
    expect(heldReplyAtBoundary(wait, landing, false)).toBe('class')
  })

  it('settles a slot without the contact with no shared scene and adds no wait without a hold', () => {
    expect(heldReplyAtBoundary(held, sending, false)).toBe('commitment')
    expect(busyReplyWait(undefined, { kind: 'class' }, sending)).toBeUndefined()
    expect(heldReplyAtBoundary(undefined, sending, true)).toBeNull()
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
