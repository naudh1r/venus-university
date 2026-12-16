# Reviewing a mod

Merging a pull request here puts a mod in front of every player as approved, and lets its `main.js`, if it has one, run on their computers. Read the code as if you were going to run it yourself.

**Who approves:** one org member who isn't the mod's author.

## The entry

- The zip downloads from the address given, and its SHA-256 and size match.
- The `vxmod.json` inside the zip is the same as `manifest`, and its id and version match the entry.
- The mod's repo is public and licensed under the AGPL.
- The release's tag points at a commit on the repo's default branch.
- Every mod or library it requires is on this list, or comes with the game, in a version that fits.

## The code

- Read the source at the release's tag, and check that the zip was built from it.
- Read `main.js` line by line if there is one.
- It makes no network calls that its description doesn't mention.
- A new mod is off until the player turns it on (`defaultOn: false`).

## A mod that used to come with the game

- Its `normalize` brings over its old save data, and an old Venus Extracurriculars save has been opened with it.
- It keeps the `defaultOn` it had in the game.
- Its entry has `bundledIn`, the last Venus Extracurriculars version that included it.
- Its entry is merged here before the mod is removed from the game.

## Before merging

- `vxsource.json` still reads as a whole: one bad entry makes the game refuse the entire list.
- `approved` has the reviewer, the pull request's number and the date.
