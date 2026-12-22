# Bunnyfeeds idea — Jealousy Among NPCs

Deferred proposal. No setting or gameplay change ships with this note.

An optional switch below **Posts about you** could let characters react to
each other's public posts. Default off. While off, omit all additional
instructions and relationship data.

For example, Winter might ask about Adrian appearing in Roxy's photo if
Winter is dating Adrian and can see Roxy's post. A casual group photo may
also draw no reaction. Let the character's personality and the circumstances
guide the response.

## Scope

- Use the existing slot-opening call for ordinary text and photo posts.
  Keep the player's jealousy and cheating mechanics separate.
- Select only eligible viewers. Check friendship, dating or a valid tag.
  A crush, rivalry or past relationship alone never grants visibility.
- Include only ties relevant to the actual poster, visible participants
  and eligible commenters. Confirm who appears in a photo before relying
  on it. Being at the same location is insufficient.
- Keep reactions in public comments and scheduled replies. No automatic
  affection changes, relationship changes, cheating penalties or ledger entries.
- Use existing triggered recall for participants. Test that unpublished
  comments and unrelated threads stay private.

## Before implementation

Verify how Photo Feature communicates its final group selection, including
cancellations and text fallbacks. Measure extra prompt tokens and landing
time with the switch on and off. Check that ordinary conversations, player
replies and posts about the player behave as before.
