/** The mod's saved identity. */
export const AFTER_HOURS_MOD = 'after-hours'

/** The mod's catalogue copy, status labels and night choices. */
export const afterHoursText = {
  name: 'After Hours',
  blurb: "A Busy status for the phone, texting people while they're busy, and a night after the evening. While you're Busy, nothing you text turns into meeting up right now. You can still say Yes to an invitation they send on their own. Text someone during their class or work, and they reply once they're out. After the evening, a night in your room to text before you sleep, or, if you spent it with someone, a short goodbye the next morning.",
  offNote: 'Switching it off keeps your status. People can ask you out again, and the evening goes straight to the morning.',
  option: 'Busy status',
  online: 'Available',
  busy: 'Busy',
  hint: "Busy: nothing you text turns into meeting up right now. You're busy on your own in class, at work or with plans.",
  /** The reason for automatic Busy in the DM prompt. */
  inClass: 'In class',
  atWork: 'At work',
  plansWith: (names: string) => `Plans with ${names}`,
  busyTextsOption: 'Replies can wait',
  busyTextsHint: 'Text anyone anytime. People in class, at work, asleep or away reply later. Their light shows which.',
  nightOption: 'The night',
  /** The reader's Yes to a contact's invitation. */
  /**
   * The reader's Yes to a contact's invitation, composed from a reaction and a follow-up. A reaction
   * carries its own punctuation: a comma joins a calm one, a "!" an excited one. None says who goes where.
   */
  acceptTheirs: {
    reactions: ['sure,', 'yes!', 'ooh yes,', 'okay,', 'sounds good,', 'nice,'],
    followUps: ["let's do it", 'count me in', 'see you soon', "can't wait", "i'm in"]
  },
  /** The reader's Yes once the contact agreed to the reader's own suggestion. */
  acceptMine: {
    reactions: ['perfect,', 'great,', 'awesome,', 'sounds good,', 'nice,'],
    followUps: ['see you soon', 'see you in a bit', "can't wait"]
  },
  chatLightsOption: 'Status lights in Chats',
  chatLightsHint: 'A light beside each name in Chats: green when free, orange in class or at work, yellow when idle.',
  nightHint: 'After the evening, stay up texting before you sleep. An evening in their room or yours can last the night.',
  /** One is picked for each night's landing; each leaves the reader awake in their room with their phone. */
  nightLines: [
    "It's late, and you're in your room for the night. The hall outside is quiet now.",
    "It's late. The hall has gone quiet, and the only light left on is your desk lamp.",
    "You're back in your room for the night. Somewhere down the hall, someone still has music on, low.",
    "It's late, and the building has mostly settled down. Your bed's right there, but you're not quite tired yet.",
    "The day's done, and you're in your room for the night. Outside your window, campus is dark and still.",
    "It's late. A door clicks shut somewhere down the hall, and then everything's quiet."
  ],
  /** One is picked for each night; each ends at falling asleep, leaving the morning to the curtain. */
  sleepLines: [
    "You put your phone away and turn off the light. Before you know it, you're asleep.",
    "You plug in your phone and pull the covers up. Before you know it, you've drifted off.",
    "You set your alarm and roll over. The hall goes quiet, and so do you.",
    'You turn off the light and lie there a while, thinking about nothing much. Sleep comes easy.',
    "You put your phone face down on the nightstand and close your eyes. It doesn't take long.",
    "You turn in for the night. Somewhere down the hall a door clicks shut, and then you're out."
  ],
  relaxLine: "You stay in and take it easy, doing nothing in particular. Before you know it, the evening's gone.",
  goToSleep: 'Go to sleep',
  skipTomorrow: 'Skip to tomorrow',
  relax: 'Relax (Skip to bedtime)'
}
