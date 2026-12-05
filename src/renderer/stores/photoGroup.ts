import { fillPronouns, genderOf } from '../../shared/photoGender'
import { photoCompanionIds } from '../../shared/photoTypes'
import { postPhoto } from './photoRecords'
import { type Character, type StructuredRequest, type TimeSlot } from '@vx/modkit/shared'
import {
  pickPhotoPeople,
  photoPeople,
  canSharePhoto,
  DUO_COOLDOWN_DAYS
} from '../../shared/photoDuo'
import { animaGroupsOn, photoGroupLimit, PHOTO_FEATURE_ID } from '../../shared/photoSwitches'
import { photoPersonLabels } from '../../shared/photoPrompt'
import {
  ownsPostComments,
  promptFields,
  promptLines,
  promptRequired,
  fileLatePost,
  type SceneReplied
} from '@vx/modkit/renderer'
import { postCommentLines, postPhotoLines } from '../prompts/photoBrief'
import { photoGame } from './photoGame'
import { canSendPhotos } from './localPhotoStore'
import { startHeldPostPhoto } from './photoPost'

/**
 * The group photo: two of the girls in the scene the reader just committed to, posted by one of
 * them on her feed. The scene's first call writes it beside the scene's opening lines, once the
 * cast is known; it is filed like any feed post and drawn behind the slot's own feed pictures,
 * under the scene.
 *
 * One a slot. The pair is held here between the request and its reply; a game closed in between
 * loses that one photo, and nothing else.
 */

interface AskedGroupPhoto {
  /** The slot it was asked for, as {@link slotKey} writes it. */
  slot: string
  poster: string
  companions: string[]
}

let asked: AskedGroupPhoto | null = null

/** The slot whose group photo is settled, written or not: nothing more is asked for in it. */
let settledSlot: string | null = null

function slotKey(): string | null {
  const { playthroughId, date, time } = photoGame()
  return playthroughId ? `${playthroughId}:${date}:${time}` : null
}

/** Whether a group photo is already on somebody's feed this slot, as a reload finds the save. */
function postedThisSlot(): boolean {
  const { charInfo, date, time } = photoGame()
  return Object.values(charInfo).some((info) =>
    (info?.feed ?? []).some(
      (post) => post.date === date && post.time === time && photoCompanionIds(postPhoto.read(post)).length > 0
    )
  )
}

/**
 * Whether exactly these people shared a picture on the feed within the cooldown, read off the
 * group posts already filed. Two of them pictured together, or with somebody else, do not count.
 */
function postedRecently(group: readonly string[]): boolean {
  const { charInfo, date } = photoGame()
  const since = date - DUO_COOLDOWN_DAYS
  const wanted = new Set(group)
  return Object.entries(charInfo).some(([poster, info]) =>
    (info?.feed ?? []).some(post => {
      if (post.date <= since) return false
      const people = new Set([poster, ...photoCompanionIds(postPhoto.read(post))])
      return people.size === wanted.size && [...wanted].every(id => people.has(id))
    })
  )
}

/** The most people a group photo of a scene the reader is in may show: the poster and two friends. */
const SCENE_GROUP_MAX = 3

/** The rules for a post's other fields, such as its comments, from whichever mod asks for them. */
function postFieldLines(): string[] {
  if (ownsPostComments(PHOTO_FEATURE_ID)) return postCommentLines(true)
  // Her own picture lines are for a picture of one girl, so only the other mods' are kept.
  const own = new Set(postPhotoLines(true))
  return promptLines('slot-posts', {}).filter((line) => !own.has(line))
}

/** The field the scene fills for it, carrying whatever the mods ask of every post. */
function groupPostField(): Record<string, unknown> {
  return {
    type: 'object',
    properties: {
      ...promptFields('slot-posts'),
      text: { type: 'string' },
      image: { type: 'string' }
    },
    required: [...new Set(['text', 'image', ...promptRequired('slot-posts')])]
  }
}

/**
 * The scene's call, asked for the group photo's post where two or more girls are in it and the
 * slot has not had one. Every call until the slot's is settled asks for the same pair.
 */
export function withGroupPhotoRequest(
  request: StructuredRequest,
  cast: readonly Character[]
): StructuredRequest {
  if (!canSendPhotos()) return request
  const slot = slotKey()
  if (!slot || settledSlot === slot) return request
  if (postedThisSlot()) {
    settledSlot = slot
    return request
  }
  const ids = [...new Set(cast.map((one) => one.charId))]
  if (ids.length < 2) return request
  const limit = Math.min(photoGroupLimit(), SCENE_GROUP_MAX)
  const stale = !asked || asked.slot !== slot || !ids.includes(asked.poster) ||
    asked.companions.length >= limit || asked.companions.some(id => !ids.includes(id))
  if (stale) {
    const [poster, ...companions] = pickPhotoPeople(ids, photoGame().npcRelationships, limit, Math.random,
      postedRecently) ?? [ids[Math.floor(Math.random() * ids.length)]]
    asked = { slot, poster, companions }
  }
  const current = asked
  if (!current) return request
  const characters = photoGame().characters
  const poster = characters[current.poster]
  const companions = photoPeople(current.companions, id => characters[id])
  if (!poster || companions.length !== current.companions.length) return request
  const names = companions.map(person => person.firstName).join(', ')
  console.log(names
    ? `[photo] group photo asked of the scene: ${poster.firstName} with ${names}`
    : `[photo] a picture of ${poster.firstName} alone asked of the scene`)

  const block = [
    'GROUP PHOTO',
    animaGroupsOn() && companions.length > 0
      ? fillPronouns(
          `${poster.firstName} is posting a photo of {themself} with ${names}, taken here as this scene begins. Fill "groupPost": "text" is {their} post, one or two short lines in {their} own voice; "image" ${animaGroupImage([poster, ...companions])} The scene itself does not mention the photo.`,
          genderOf(poster)
        )
      : companions.length > 1
      ? `${poster.firstName} is posting a group photo with ${names} as the scene begins. Fill "groupPost": "text" is the post in the author's voice; "image" is one sentence describing where the group is and how each person poses side by side, from the waist up, in everyday clothes, PE kit or swimwear as the place calls for. The scene itself does not mention the photo.`
      : companions.length === 1
      ? fillPronouns(
      `${poster.firstName} is posting a photo of {themself} and ${names}, taken here as this scene begins. Fill "groupPost": "text" is {their} post, one or two short lines in {their} own voice; "image" is one full sentence describing the photograph: where they are, "in their everyday clothes", "in their PE kit" for sport or the gym, or "in their swimsuits" at a pool or a beach, rather than what each one wears; the two of them side by side and not touching, from the waist up, looking at the camera each with their own face and their own hands, the way two people pose together — one might flash a peace sign while the other winks, or both just laugh — written as "{their} … while {their} friend …". A hand that holds something makes no gesture. It can be a photo somebody took of them, or a selfie {they} holds out at arm's length, whichever fits the moment. Say "{them} and {their} friend" rather than either name, and never a count of people. The scene itself does not mention the photo.`,
      genderOf(poster)
    )
      : fillPronouns(
          `${poster.firstName} is posting a photo of {themself} alone, taken here as this scene begins. Fill "groupPost": "text" is {their} post, one or two short lines in {their} own voice; "image" is one full sentence describing the photograph: where {they} is, what {they} is wearing, how {they} is standing or sitting, what {their} hands are doing, the light and the shot. Only {they} is in it. The scene itself does not mention the photo.`,
          genderOf(poster)
        ),
    ...postFieldLines(),
    ''
  ].join('\n')
  const at = request.user.lastIndexOf('YOUR TURN')
  const user =
    at >= 0
      ? `${request.user.slice(0, at)}${block}\n${request.user.slice(at)}`
      : `${request.user}\n\n${block}`
  const schema = request.schema.schema as {
    properties?: Record<string, unknown>
    required?: string[]
  }
  return {
    ...request,
    user,
    schema: {
      ...request.schema,
      schema: {
        ...schema,
        properties: { ...(schema.properties ?? {}), groupPost: groupPostField() },
        required: [...(schema.required ?? []), 'groupPost']
      }
    }
  }
}

/**
 * The group photo's post, off the scene's reply that was asked for it: filed on the poster's
 * feed, its picture queued behind the slot's own. A reply without it settles the slot all the
 * same, so a scene is asked once.
 */
export function fileGroupPhoto({ reply }: SceneReplied): void {
  const slot = slotKey()
  const waiting = asked
  if (!waiting || waiting.slot !== slot || settledSlot === slot) return
  settledSlot = slot
  asked = null
  const written = reply.groupPost as Record<string, unknown> | undefined
  const text = typeof written?.text === 'string' ? written.text.trim() : ''
  const image = typeof written?.image === 'string' ? written.image.trim() : ''
  if (!written || !text || !image) {
    console.log('[photo] the scene wrote no group photo')
    return
  }
  const game = photoGame()
  const char = Object.keys(game.charKeyToId).find((key) => game.charKeyToId[key] === waiting.poster)
  if (!char) return
  void fileLatePost({
    ...written,
    char,
    text,
    image,
    groupWith: waiting.companions
  } as {
    char: string
    text: string
  }).then(() => startHeldPostPhoto())
}

/** The slot's feed post that is a picture with a friend: poster to friend, by charId. */
let feedFriends: { slot: string; groups: Map<string, string[]> } | null = null

/** One poster as the slot's opening is given it, with whoever it places them with. */
interface FeedPoster {
  character: Character
  charKey: string
  whereabouts?: { companions: { knownNames: readonly string[] } }
}

/** The posters in a fresh random order. */
function shuffled<T>(items: readonly T[]): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/**
 * Who this poster is with right now that a picture could show: somebody the slot's opening names
 * beside them, whose name the reader knows, and who is their friend or partner.
 */
function companionsFor(poster: FeedPoster, count: number): Character[] {
  const names = poster.whereabouts?.companions.knownNames ?? []
  if (names.length === 0) return []
  const { characters, charInfo, npcRelationships } = photoGame()
  const friends = Object.values(characters).filter(
    (one): one is Character =>
      !!one &&
      one.charId !== poster.character.charId &&
      names.includes(one.firstName) &&
      charInfo[one.charId]?.nameKnown === true &&
      canSharePhoto(npcRelationships, poster.character.charId, one.charId)
  )
  // As many as are there, in a random order; one at a time is dropped while the same group
  // posted within the cooldown.
  const picked = shuffled(friends).slice(0, count)
  while (picked.length && postedRecently([poster.character.charId, ...picked.map(person => person.charId)])) {
    picked.pop()
  }
  return picked
}

/**
 * How a group photo drawn with Anima is described: the place, then one sentence for each person,
 * named by the look its prompt gives them, so each one's pose stays with their own look.
 */
function animaGroupImage(people: readonly Character[]): string {
  const labels = photoPersonLabels(people)
  const who = people.map((person, index) => `"the ${labels[index]}" for ${person.firstName}`).join(', ')
  return `describes the photograph in a few full sentences. The first says where they are, the light and the shot: from the waist up, or head to toe when they are doing something together. Then one sentence for each of them, starting with who it is: ${who}. It says where they are beside the others, how they stand or sit, what their hands are doing and the look on their face. Each has their own pose, the way friends pose together: one might flash a peace sign while another laughs. A hand that holds something makes no gesture. In a selfie, say which of them holds the camera out; nobody else reaches for it. They wear "their everyday clothes", "their PE kit" for sport or the gym, or "their swimsuits" at a pool or a beach, rather than what each one wears. Never a name and never a count of people.`
}

/** The entry for a picture of a poster and the friend they are with. */
function duoPictureLine(poster: Character, friend: Character): string {
  return fillPronouns(
    `{Their} post is a picture of {them} and {their} friend ${friend.firstName}, who {they} is with right now, so it carries an "image": the two of them side by side and not touching, from the waist up, "in their everyday clothes", "in their PE kit" for sport or the gym, or "in their swimsuits" only where they are at a pool or a beach, rather than what each one wears, each with their own face and their own hands, the way two people pose together — one might flash a peace sign while the other winks, or both just laugh — written as "{their} … while {their} friend …". A hand that holds something makes no gesture. It can be a photo somebody took of them, or a selfie {they} holds out at arm's length, whichever fits the moment. Say "{them} and {their} friend", never ${friend.firstName}'s name.`,
    genderOf(poster)
  )
}

/**
 * The slot's feed pictures, decided by the game rather than the model, which pictured girls
 * posting selfies and boys posting words: one post carries a picture of its poster with a friend
 * they are with right now, and one other a picture of its poster alone. Without such a pair, both
 * are pictures alone. Every other post is just words. Told to the slot's opening call.
 */
export function withFeedPicturesRequest(
  request: StructuredRequest,
  input: { posters: readonly FeedPoster[]; date: number; time: TimeSlot }
): StructuredRequest {
  if (!canSendPhotos() || input.posters.length === 0) return request
  const { playthroughId } = photoGame()
  if (!playthroughId) return request
  const slot = `${playthroughId}:${input.date}:${input.time}`
  const order = shuffled(input.posters)
  let group: { poster: FeedPoster; companions: Character[] } | null = null
  const limit = photoGroupLimit()
  // The poster with the most friends beside them takes the slot's one group picture.
  if (limit > 1) {
    for (const poster of order) {
      const companions = companionsFor(poster, limit - 1)
      if (companions.length > (group?.companions.length ?? 0)) group = { poster, companions }
    }
  }
  const alone = order
    .filter(poster => poster !== group?.poster)
    .slice(0, group ? 1 : 2)
  feedFriends = {
    slot,
    groups: new Map(group ? [[group.poster.character.charId, group.companions.map(person => person.charId)]] : [])
  }
  if (group) {
    console.log(`[photo] ${group.poster.character.firstName}'s post this slot is a picture with ${group.companions.map(person => person.firstName).join(', ')}`)
  }
  if (alone.length > 0) {
    console.log(
      `[photo] a picture alone this slot: ${alone.map((one) => one.character.firstName).join(', ')}`
    )
  }
  const block = [
    'FEED PICTURES',
    ...(group ? [`- ${group.poster.charKey}: ${animaGroupsOn()
      ? `The post is a picture of the poster with ${group.companions.map(person => person.firstName).join(', ')}, who they are with right now, so it carries an "image" that ${animaGroupImage([group.poster.character, ...group.companions])}`
      : group.companions.length === 1
      ? duoPictureLine(group.poster.character, group.companions[0])
      : `The post's "image" describes a photo of the poster with ${group.companions.map(person => person.firstName).join(', ')}, side by side from the waist up, in everyday clothes or swimwear. Give each person their own pose.`}`] : []),
    ...alone.map(({ character, charKey }) =>
      fillPronouns(
        `- ${charKey}: {their} post carries a picture of {them} alone: describe it in "image".`,
        genderOf(character)
      )
    ),
    'Every other post is just words: leave its "image" empty.',
    ''
  ].join('\n')
  const at = request.user.lastIndexOf('YOUR TURN')
  const user =
    at >= 0
      ? `${request.user.slice(0, at)}${block}\n${request.user.slice(at)}`
      : `${request.user}\n\n${block}`
  return { ...request, user }
}

/** The companions rolled for this poster's picture this slot, by charId. */
export function feedCompanionsFor(charId: string): string[] {
  const companions = feedFriends?.slot === slotKey() ? feedFriends.groups.get(charId) ?? [] : []
  return companions.filter(id => canSharePhoto(photoGame().npcRelationships, charId, id))
}
