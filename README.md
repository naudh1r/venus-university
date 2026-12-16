# Venus Extracurriculars: approved mods

The list of reviewed mods for [Venus Extracurriculars](https://github.com/venus-extracurriculars/build), an unofficial community build of Venus University. Not made or supported by Venus Dev.

The game reads [`vxsource.json`](vxsource.json) from this repo's `main` branch and shows it in the Mods screen, under Browse, as the approved list. The list holds addresses and checksums. The mods themselves stay in their authors' repos.

The list is empty for now. The mods that come with the game don't need to be on it.

## Adding a mod or a release

Open a pull request that changes `vxsource.json`. **Merging it is the approval:** the game treats everything on `main` as reviewed, so nothing goes in without a review. [REVIEWING.md](REVIEWING.md) says what is checked and by whom.

A mod's entry looks like this:

```json
{
  "id": "hello-mod",
  "repo": "https://github.com/someone/hello-mod",
  "releases": [
    {
      "version": "1.0.0",
      "zip": "https://github.com/someone/hello-mod/releases/download/v1.0.0/hello-mod-1.0.0.zip",
      "sha256": "the zip's SHA-256, 64 hex characters",
      "size": 18234,
      "manifest": { "the zip's vxmod.json": "copied whole" },
      "approved": { "by": "the reviewer", "pr": 12, "at": "2026-12-31" }
    }
  ]
}
```

- `size` is the zip's size in bytes.
- `manifest` must match the `vxmod.json` inside the zip. The game refuses the install if they differ.
- `approved` names the reviewer, this pull request's number and the date.
- A release can also have `changes`, a list of short lines shown under its version.
- A mod can also have a `cover` and up to eight `screenshots`, each `{ "url": "…", "caption": "…" }`.

The game refuses the whole list if one entry is malformed, so check the file carefully. The exact rules are in the game's [MODDING.md](https://github.com/venus-extracurriculars/build/blob/core/MODDING.md), under "Install sources and pending changes".

Never replace the zip of a listed release. Publish a new version and add it here.

## Withdrawing a release

If a release turns out to be harmful, such as one that damages saves, open a pull request that adds it to the mod's `withdrawn` list with the reason:

```json
"withdrawn": [{ "version": "0.9.0", "reason": "Deleted saves on load." }]
```
