# The Private Affairs core patch

Puts the hooks of this branch, and its updates to Bunnyfeeds and Photo Feature, over Venus Extracurriculars 0.9.4 as players have it, and takes them
out again. Only code is in the download: no art, sound or mods. `patch.mjs` is adapted from
`installer/patch.mjs` and runs on the game's own exe. It checks the release's own marker, the hash of
`app.asar` and of every file it replaces, keeps a copy, and writes `resources/private-affairs-core.json`.

## Building it

1. Unpack the release's own no-exe download: its `payload` holds the files players have.
2. Build the release's tag (`v0.9.4`) and this branch with `npx electron-vite build`, both with
   Windows line endings, as the release was. Otherwise the generated names differ.
3. In this folder: `npm install`, then

   ```
   node build.mjs --release <unpacked download> --stock <out of the tag> --build <out of this branch> \
     --version 0.1.0 --source <this branch's address> --license ../LICENSE
   ```

A file that differs and is not code stops the build.

## Testing it

`RELEASE=<unpacked download> STOCK=<out> BUILT=<out> PATCH=dist/<folder> node --test test/patch.test.mjs`
installs and uninstalls on a made-up game with the release's real files in it.
