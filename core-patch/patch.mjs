import { spawnSync } from 'node:child_process'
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
    backup: join(res, 'app.asar.private-affairs-backup'),
    marker: join(res, 'private-affairs-core.json'),
    build: join(res, BUILD_MARKER),
    manifest: join(res, 'build-manifest.json'),
    stage: join(res, 'app.asar.private-affairs-stage')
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

// Install.cmd runs this script inside the game's executable. Exclude only our own PID.
// Pass paths as data, including paths containing quotes or PowerShell metacharacters.
function checkLocks(p) {
  const files = [p.asar, p.backup, p.marker, p.stage, p.marker + '.tmp', p.backup + '.tmp'].filter(existsSync)
  if (process.platform !== 'win32') return
  const check = spawnSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', `
    $ErrorActionPreference = 'Stop'
    if (Get-Process | Where-Object { $_.ProcessName -eq 'Venus University' -and $_.Id -ne ${process.pid} }) { exit 1 }
    foreach ($path in (ConvertFrom-Json $env:PA_FILES)) {
      [IO.File]::Open($path, 'Open', 'ReadWrite', 'None').Dispose()
    }
  `], { env: { ...process.env, PA_FILES: JSON.stringify(files) }, windowsHide: true })
  if (check.status !== 0) throw new Error('Close Venus University and any other patcher. Could not confirm exclusive access to the game files.')
}

async function clearStage(p) {
  for (const file of [p.stage, p.marker + '.tmp', p.backup + '.tmp']) await rm(file, { force: true })
  await rm(p.stage + '.unpacked', { recursive: true, force: true })
}

// Only discard a backup once the live code is whole: the original itself, or what the game's own
// update or the build's own installer has put there since.
async function recover(p) {
  const live = await hashFile(p.asar)
  const marker = existsSync(p.marker) ? JSON.parse(await readFile(p.marker, 'utf8')) : undefined
  const original = marker?.backup ?? (await readJson(p.build))?.asar
  if (marker?.asar === live) {
    await clearStage(p)
    return marker
  }
  if (existsSync(p.marker) || existsSync(p.backup)) {
    const official = (await readJson(p.manifest))?.files?.find(file => file.rel === 'resources/app.asar')?.sha256
    const replaced = live !== original && (live === official || live === (await readJson(p.build))?.asar)
    if (!replaced && (!original || original !== live || (existsSync(p.backup) && await hashFile(p.backup) !== live))) {
      fail("The game's code or backup changed. Cannot safely recover. The backup was left in place.")
    }
    await rm(p.backup, { force: true })
    await rm(p.marker, { force: true })
  }
  await clearStage(p)
}

async function install(p) {
  await checkBase(p)
  const backup = (await readJson(p.build)).asar
  const work = await mkdtemp(join(tmpdir(), 'private-affairs-core-'))
  try {
    asar.extractAll(p.asar, work)
    for (const rel of expected.remove) await rm(join(work, rel), { force: true })
    for (const rel of expected.put) {
      await mkdir(dirname(join(work, rel)), { recursive: true })
      await cp(join(PAYLOAD, 'files', rel), join(work, rel))
    }
    await asar.createPackageWithOptions(work, p.stage, { unpack: UNPACK })
    for (const rel of expected.put) {
      const payload = await readFile(join(PAYLOAD, 'files', rel))
      if (!asar.extractFile(p.stage, native(rel)).equals(payload)) throw new Error('Archive verification failed for ' + rel)
    }
    const listed = new Set(asar.listPackage(p.stage).map(f => f.replaceAll('\\', '/').replace(/^\//, '')))
    if (expected.remove.some(rel => listed.has(rel))) throw new Error('Obsolete code remains in the archive.')
    const { build, buildVersion, over, overVersion, gameVersion } = expected
    const marker = { build, buildVersion, over, overVersion, gameVersion, backup, asar: await hashFile(p.stage) }
    await cp(p.asar, p.backup + '.tmp')
    if (await hashFile(p.backup + '.tmp') !== backup) throw new Error('Backup verification failed.')
    await rename(p.backup + '.tmp', p.backup)
    await writeFile(p.marker + '.tmp', JSON.stringify(marker, null, 2))
    await rename(p.marker + '.tmp', p.marker)
    checkLocks(p)
    if (await hashFile(p.asar) !== backup) throw new Error('Game changed during installation.')
    await rename(p.stage, p.asar)
  } catch (error) {
    await recover(p)
    throw error
  } finally {
    await rm(work, { recursive: true, force: true })
    await clearStage(p)
  }
  console.log('  Installed. Now install Private Affairs from Mods > Browse on the main menu.')
}

async function uninstall(p, marker) {
  // Older installations recorded only the patched hash. VE recorded the original.
  const original = marker.backup ?? (await readJson(p.build))?.asar
  if (!original || !existsSync(p.backup) || await hashFile(p.backup) !== original) {
    fail('The original backup is missing or damaged. Nothing was restored.')
  }
  if (await hashFile(p.asar) !== marker.asar) fail('Game changed during removal.')
  await rename(p.backup, p.asar)
  await rm(p.marker)
  console.log('  Original game code restored.')
}

const [command, ...rest] = process.argv.slice(2)
if (!['install', 'uninstall'].includes(command)) fail('Usage: node patch.mjs install|uninstall [game folder]')
const p = paths(await findGame(rest.find(arg => !arg.startsWith('--'))))
try {
  if (!existsSync(p.asar)) fail('resources/app.asar is missing. Any backup has been preserved.')
  checkLocks(p)
  const pending = [p.marker, p.backup, p.stage, p.stage + '.unpacked', p.backup + '.tmp', p.marker + '.tmp'].some(existsSync)
  const marker = await recover(p)
  if (command === 'install') {
    if (marker) fail(NAME + ' is already installed. Uninstall it first.')
    await install(p)
  } else if (marker) await uninstall(p, marker)
  else if (!pending) fail(NAME + ' is not installed in this folder.')
  else console.log('  Original game code already restored.')
} catch (error) {
  fail(['EBUSY', 'EACCES', 'EPERM'].includes(error.code)
    ? 'Game files are locked or inaccessible. Close Venus University and try again.'
    : error.message)
}
