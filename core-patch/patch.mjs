import * as asar from '@electron/asar'
import { createHash } from 'node:crypto'
import { createReadStream, existsSync } from 'node:fs'
import { cp, mkdir, mkdtemp, readFile, rename, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join, resolve, sep } from 'node:path'
import { createInterface } from 'node:readline/promises'
import { fileURLToPath } from 'node:url'

/**
 * Adapted from the patcher of Venus Extracurriculars (AGPL-3.0-only),
 * https://github.com/venus-extracurriculars/build, itself adapted from naudh1r's Photo Feature mod.
 *
 * Puts the hooks Private Affairs needs into a game that has one exact version of Venus
 * Extracurriculars installed, and takes them out again.
 *
 * The game's code lives in `resources/app.asar`. Installing swaps the code files the patch changes
 * and nothing else: no art, music, characters or mods are in this download, and the player's
 * `data` folder is never touched. Uninstalling puts back the copy of `app.asar` made at install time.
 */

// Run by the game's own exe (ELECTRON_RUN_AS_NODE), Electron's `fs` would read `app.asar` as a
// folder; this makes it the plain file it is, so the backup is a byte copy.
process.noAsar = true

const HERE = dirname(fileURLToPath(import.meta.url))
const PAYLOAD = join(HERE, 'payload')
const EXE = 'Venus University.exe'
/** Keep native executables, Sharp and its libraries on disk, matching the desktop package. */
const UNPACK = '**/node_modules/{7zip-bin,sharp,@img}/**'

const expected = JSON.parse(await readFile(join(PAYLOAD, 'expected.json'), 'utf8'))
const NAME = expected.build
/** What Venus Extracurriculars leaves beside the code to say that it is installed. */
const BUILD_MARKER = 'venus-extracurriculars.json'

const paths = (game) => {
  const res = join(game, 'resources')
  return {
    res,
    asar: join(res, 'app.asar'),
    unpacked: join(res, 'app.asar.unpacked'),
    backup: join(res, 'app.asar.private-affairs-backup'),
    backupUnpacked: join(res, 'app.asar.unpacked.private-affairs-backup'),
    marker: join(res, 'private-affairs-core.json'),
    build: join(res, BUILD_MARKER),
    manifest: join(res, 'build-manifest.json')
  }
}

/** A `/`-joined path inside the archive, in the form the archive reader looks it up by. */
const native = (rel) => rel.split('/').join(sep)

const sha256 = (buffer) => createHash('sha256').update(buffer).digest('hex')

/** The hash of a file too big to want in memory: `app.asar` itself. */
async function hashFile(path) {
  const hash = createHash('sha256')
  for await (const chunk of createReadStream(path)) hash.update(chunk)
  return hash.digest('hex')
}

function fail(message) {
  console.error(`\n  ${message}\n`)
  process.exit(1)
}

/** The game folder: given, or the folder the download was unpacked into, or asked for. */
async function findGame(given) {
  const candidates = [given, process.cwd(), resolve(HERE, '..')].filter(Boolean)
  for (const dir of candidates) {
    if (existsSync(join(dir, EXE))) return resolve(dir)
  }
  const rl = createInterface({ input: process.stdin, output: process.stdout })
  const answer = (await rl.question(`Path to your Venus University folder (where "${EXE}" is): `))
    .trim()
    .replace(/^"|"$/g, '')
  rl.close()
  if (!answer || !existsSync(join(answer, EXE))) fail(`"${EXE}" was not found in that folder.`)
  return resolve(answer)
}

const readJson = async (path) => JSON.parse(await readFile(path, 'utf8').catch(() => 'null'))

/** Refuses a game that does not have the one version of Venus Extracurriculars this was made for. */
async function checkBase(p) {
  const wanted = `${expected.over} ${expected.overVersion}`
  const build = await readJson(p.build)
  if (!build?.asar) fail(`${expected.over} is not installed in this game. Install ${wanted} first, then run this again. Nothing was changed.`)
  if (build.buildVersion !== expected.overVersion || build.gameVersion !== expected.gameVersion) {
    fail(`This patch is for ${wanted}, but this game has ${build.build} ${build.buildVersion}.\n  Get the patch made for that version. Nothing was changed.`)
  }
  if ((await hashFile(p.asar)) !== build.asar) {
    fail(`The game's code was changed after ${wanted} was installed: a game update or another mod.\n  Install ${wanted} again, then run this. Nothing was changed.`)
  }
  const listed = new Set(asar.listPackage(p.asar).map((f) => f.replace(/\\/g, '/').replace(/^\//, '')))
  for (const [rel, hash] of Object.entries(expected.base)) {
    if (!listed.has(rel) || sha256(asar.extractFile(p.asar, native(rel))) !== hash) {
      fail(`The game's ${rel} is not the one from ${wanted}. Nothing was changed.`)
    }
  }
}

/**
 * What became of an earlier install, judged from the code archive as it is now:
 * - 'installed': it is the archive the install left.
 * - 'replaced': it is the official one the game's own manifest names, or the one the build's own
 *   installer left, so an update or a reinstall took the patch out; the backup is of code the game
 *   has moved on from.
 * - 'unknown': neither. Something else changed it, and nothing is deleted or restored on a guess.
 */
async function installState(p) {
  const marker = JSON.parse(await readFile(p.marker, 'utf8').catch(() => 'null'))
  if (!marker?.asar || !existsSync(p.asar)) return { state: 'unknown', marker }
  const now = await hashFile(p.asar)
  if (now === marker.asar) return { state: 'installed', marker }
  const manifest = JSON.parse(await readFile(p.manifest, 'utf8').catch(() => 'null'))
  const official = manifest?.files?.find((f) => f.rel === 'resources/app.asar')?.sha256
  const build = await readJson(p.build)
  return { state: now === official || now === build?.asar ? 'replaced' : 'unknown', marker }
}

/** Refuses to touch a game whose code is neither this build nor the official release. */
function refuseUnknown(p) {
  fail(
    `The game's code was changed after ${NAME} was installed, and it is neither the official\n` +
      `  version nor ${expected.over}, so it is not safe to restore or delete anything. Nothing was changed: the backup is\n` +
      `  still at ${p.backup}\n` +
      `  Reinstalling the official game from itch and then ${expected.over} puts it right.`
  )
}

/** Deletes what a replaced install left behind: its backups and its marker. */
async function clearLeftovers(p) {
  await rm(p.backup, { force: true })
  await rm(p.backupUnpacked, { recursive: true, force: true })
  await rm(p.marker, { force: true })
}

async function install(game) {
  const p = paths(game)
  if (!existsSync(p.asar)) fail('resources/app.asar is missing; this does not look like the game.')
  if (existsSync(p.marker)) {
    const { state } = await installState(p)
    if (state === 'installed') fail(`${NAME} is already installed. Uninstall it first.`)
    if (state === 'unknown') refuseUnknown(p)
    console.log("  The game's code was replaced after an earlier install; clearing what that left behind...")
    await clearLeftovers(p)
  }
  await checkBase(p)

  console.log(`  This game has ${expected.over} ${expected.overVersion}.`)
  console.log('  Backing up the game code...')
  await cp(p.asar, p.backup)
  if (existsSync(p.unpacked)) await cp(p.unpacked, p.backupUnpacked, { recursive: true })

  const work = await mkdtemp(join(tmpdir(), 'private-affairs-core-'))
  try {
    console.log(`  Adding ${NAME}...`)
    asar.extractAll(p.asar, work)
    for (const rel of expected.remove) await rm(join(work, rel), { force: true })
    for (const rel of expected.put) {
      await mkdir(dirname(join(work, rel)), { recursive: true })
      await cp(join(PAYLOAD, 'files', rel), join(work, rel))
    }
    await asar.createPackageWithOptions(work, p.asar, { unpack: UNPACK })
    // Inside the try: an install whose marker cannot be written is undone like any other failure,
    // or the game would run the patch while Uninstall said it was not there.
    // Written beside the marker and renamed onto it, so a marker is whole or not there at all.
    await writeFile(
      `${p.marker}.tmp`,
      JSON.stringify(
        {
          build: expected.build,
          buildVersion: expected.buildVersion,
          over: expected.over,
          overVersion: expected.overVersion,
          gameVersion: expected.gameVersion,
          // The archive as this install left it: uninstall restores the backup only over this.
          asar: await hashFile(p.asar)
        },
        null,
        2
      )
    )
    await rename(`${p.marker}.tmp`, p.marker)
  } catch (error) {
    // Anything half-written goes back to the original before the error is reported.
    await cp(p.backup, p.asar)
    if (existsSync(p.backupUnpacked)) {
      await rm(p.unpacked, { recursive: true, force: true })
      await cp(p.backupUnpacked, p.unpacked, { recursive: true })
    }
    await rm(`${p.marker}.tmp`, { force: true }).catch(() => {})
    await rm(p.marker, { force: true }).catch(() => {})
    await rm(p.backup, { force: true })
    await rm(p.backupUnpacked, { recursive: true, force: true })
    fail(`Install failed and the game was put back as it was: ${error.message}`)
  } finally {
    await rm(work, { recursive: true, force: true })
  }

  console.log(`\n  Done. ${NAME} is installed in:\n  ${game}\n`)
  console.log('  Now install Private Affairs from Mods > Browse on the main menu.\n')
}

async function uninstall(game) {
  const p = paths(game)
  if (!existsSync(p.marker)) fail(`${NAME} is not installed in this folder.`)
  const { state } = await installState(p)
  if (state === 'unknown') refuseUnknown(p)
  if (state === 'replaced') {
    await clearLeftovers(p)
    console.log(
      `  The game's code was replaced after ${NAME} was installed (a game\n` +
        '  update, most likely), so it is no longer in the game. Its backup was from before that and\n' +
        '  was deleted rather than restored.\n' +
        `\n  Done. Nothing else was changed in:\n  ${game}\n`
    )
    return
  }
  if (!existsSync(p.backup)) fail('The backup of the game code is missing, so it cannot be restored.')

  console.log('  Restoring the game code...')
  await rm(p.asar, { force: true })
  await rename(p.backup, p.asar)
  if (existsSync(p.backupUnpacked)) {
    await rm(p.unpacked, { recursive: true, force: true })
    await rename(p.backupUnpacked, p.unpacked)
  }
  await rm(p.marker, { force: true })
  console.log(`\n  Done. The game is back to ${expected.over} ${expected.overVersion} in:\n  ${game}\n`)
}

const [command, ...rest] = process.argv.slice(2)
const given = rest.find((arg) => !arg.startsWith('--'))

console.log(`\n  ${NAME} ${expected.buildVersion}, unofficial (for ${expected.over} ${expected.overVersion})`)
console.log('  Close the game before continuing.\n')

if (command === 'install') await install(await findGame(given))
else if (command === 'uninstall') await uninstall(await findGame(given))
else fail('Usage: node patch.mjs install|uninstall [game folder]')
