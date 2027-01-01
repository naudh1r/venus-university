import { build } from 'esbuild'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync, appendFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { before, test } from 'node:test'
import * as asar from '@electron/asar'

let { RELEASE, STOCK, BUILT, PATCH } = process.env
const sha = (path) => createHash('sha256').update(readFileSync(path)).digest('hex')
const CODE = /\.(js|css|html)$/
let seed
/** A game with the release in it, as its own installer leaves one. */
before(async () => {
  seed = mkdtempSync(join(tmpdir(), 'pa-seed-'))
  if (!PATCH && !RELEASE && !STOCK && !BUILT) {
    PATCH = join(seed, 'patch')
    RELEASE = join(seed, 'release')
    STOCK = join(seed, 'stock')
    BUILT = join(PATCH, 'payload/files/out')
    for (const dir of [STOCK, BUILT, join(RELEASE, 'payload/files/out')]) mkdirSync(dir, { recursive: true })
    writeFileSync(join(RELEASE, 'payload/files/out/game.js'), 'original')
    writeFileSync(join(BUILT, 'game.js'), 'patched')
    writeFileSync(join(PATCH, 'payload/expected.json'), JSON.stringify({
      build: 'Test', over: 'Venus Extracurriculars', overVersion: '0.9.4', gameVersion: '0.9.4',
      put: ['out/game.js'], remove: [], base: { 'out/game.js': sha(join(RELEASE, 'payload/files/out/game.js')) }
    }))
    await build({ entryPoints: [join(import.meta.dirname, '../patch.mjs')], outfile: join(PATCH, 'patch.mjs'),
      platform: 'node', bundle: true, format: 'esm', external: ['original-fs'],
      banner: { js: "import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);" } })
  }
  const tree = join(seed, 'tree')
  cpSync(STOCK, join(tree, 'out'), { recursive: true, filter: (path) => !CODE.test(path) })
  cpSync(join(RELEASE, 'payload/files/out'), join(tree, 'out'), { recursive: true })
  mkdirSync(join(tree, 'node_modules/sharp'), { recursive: true }); writeFileSync(join(tree, 'node_modules/sharp/lib.node'), 'native'); writeFileSync(join(tree, 'package.json'), '{}')
  const game = join(seed, 'game'), res = join(game, 'resources'); mkdirSync(join(game, 'data'), { recursive: true }); mkdirSync(res)
  writeFileSync(join(game, 'Venus University.exe'), ''); writeFileSync(join(game, 'data/save.json'), 'mine')
  await asar.createPackageWithOptions(tree, join(res, 'app.asar'), { unpack: '**/node_modules/{7zip-bin,sharp,@img}/**' })
  writeFileSync(join(res, 'build-manifest.json'), JSON.stringify({ version: '0.9.4', files: [{ rel: 'resources/app.asar', sha256: 'official' }] }))
  writeFileSync(join(res, 'venus-extracurriculars.json'), JSON.stringify({ build: 'Venus Extracurriculars', buildVersion: '0.9.4', gameVersion: '0.9.4', asar: sha(join(res, 'app.asar')), external: [] }))
})
const fresh = () => { const game = mkdtempSync(join(tmpdir(), 'pa game ')); cpSync(join(seed, 'game'), game, { recursive: true }); return game }
const run = (script, command, game) => { const r = spawnSync(process.execPath, [join(script, 'patch.mjs'), command, game], { encoding: 'utf8' }); return { code: r.status, out: r.stdout + r.stderr } }
const code = (game) => join(game, 'resources/app.asar')
const files = (game) => readdirSync(join(game, 'resources')).sort()

test('puts exactly the patched code in, and uninstalls back to the byte', () => {
  const game = fresh(), was = sha(code(game)), listed = files(game)
  const done = run(PATCH, 'install', game); assert.equal(done.code, 0, done.out)
  const to = mkdtempSync(join(tmpdir(), 'pa-out-')); asar.extractAll(code(game), to)
  const all = (root) => readdirSync(root, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => join(e.parentPath, e.name).slice(root.length + 1)).filter((f) => !f.endsWith('.txt')).sort()
  assert.deepEqual(all(join(to, 'out')), all(BUILT))
  for (const f of all(BUILT)) if (CODE.test(f)) assert.equal(sha(join(to, 'out', f)), sha(join(BUILT, f)), f)
  assert.equal(readFileSync(join(game, 'resources/app.asar.unpacked/node_modules/sharp/lib.node'), 'utf8'), 'native')
  assert.match(run(PATCH, 'install', game).out, /already installed/)
  const back = run(PATCH, 'uninstall', game); assert.equal(back.code, 0, back.out)
  assert.equal(sha(code(game)), was); assert.deepEqual(files(game), listed); assert.equal(readFileSync(join(game, 'data/save.json'), 'utf8'), 'mine')
})
test('refuses anything but that release, and changes nothing', () => {
  const cases = [[(g) => rmSync(join(g, 'resources/venus-extracurriculars.json')), /is not installed in this game/],
    [(g) => { const p = join(g, 'resources/venus-extracurriculars.json'); writeFileSync(p, readFileSync(p, 'utf8').replace('"buildVersion":"0.9.4"', '"buildVersion":"0.9.5"')) }, /is for Venus Extracurriculars 0.9.4, but this game has Venus Extracurriculars 0.9.5/],
    [(g) => appendFileSync(code(g), 'x'), /was changed after/]]
  for (const [spoil, says] of cases) {
    const game = fresh(); spoil(game); const was = sha(code(game)), listed = files(game)
    const r = run(PATCH, 'install', game); assert.equal(r.code, 1); assert.match(r.out, says); assert.equal(sha(code(game)), was); assert.deepEqual(files(game), listed)
  }
})
test("recovers a restored archive and preserves unknown changes", () => {
  const game = fresh(); run(PATCH, 'install', game); const patched = sha(code(game))
  if (existsSync(join(RELEASE, 'patch.mjs'))) {
    const theirs = run(RELEASE, 'uninstall', game); assert.equal(theirs.code, 1); assert.equal(sha(code(game)), patched)
  }
  cpSync(code(fresh()), code(game))
  const r = run(PATCH, 'uninstall', game); assert.equal(r.code, 0, r.out); assert.ok(!files(game).some((f) => f.includes('private-affairs')))
  assert.equal(run(PATCH, 'install', game).code, 0)
  appendFileSync(code(game), 'x'); const unsure = run(PATCH, 'uninstall', game); assert.equal(unsure.code, 1); assert.ok(existsSync(join(game, 'resources/app.asar.private-affairs-backup')))
})

// Interrupt the real patcher in a subprocess. No fault switches in the shipped code.
function interrupt(game, command, step) {
  const preload = join(game, 'stop.cjs')
  writeFileSync(preload, `
    const fs = require('node:fs/promises')
    const step = process.env.STEP
    for (const key of ['rename', 'writeFile', 'cp', 'rm']) {
      const original = fs[key]
      fs[key] = async (...args) => {
        const file = require('node:path').basename(args[key === 'rename' || key === 'cp' ? 1 : 0])
        if (step === 'lock' && key === 'rename' && file === 'app.asar') throw Object.assign(new Error('locked'), { code: 'EBUSY' })
        const result = await original(...args)
        if (step === key + ':' + file) process.exit(71)
        return result
      }
    }
    require('node:module').syncBuiltinESMExports()
  `)
  return spawnSync(process.execPath, ['--require', preload, join(PATCH, 'patch.mjs'), command, game],
    { encoding: 'utf8', env: { ...process.env, STEP: step } })
}

test('recovers after interruption before and after every archive or marker switch', () => {
  for (const step of ['cp:app.asar.private-affairs-backup.tmp', 'rename:app.asar.private-affairs-backup',
    'writeFile:private-affairs-core.json.tmp', 'rename:private-affairs-core.json', 'rename:app.asar']) {
    const game = fresh(), was = sha(code(game)), listed = files(game)
    const stopped = interrupt(game, 'install', step)
    assert.equal(stopped.status, 71, step + stopped.stderr)
    if (step !== 'rename:app.asar') assert.equal(sha(code(game)), was)
    const back = run(PATCH, 'uninstall', game)
    assert.equal(back.code, 0, back.out)
    assert.equal(sha(code(game)), was)
    assert.deepEqual(files(game), listed)
  }
  const game = fresh(), was = sha(code(game)), listed = files(game)
  assert.equal(run(PATCH, 'install', game).code, 0)
  assert.equal(interrupt(game, 'uninstall', 'rename:app.asar').status, 71)
  assert.equal(sha(code(game)), was)
  assert.equal(run(PATCH, 'uninstall', game).code, 0)
  assert.deepEqual(files(game), listed)
})

test('a locked archive leaves the installation unchanged in either direction', () => {
  const game = fresh()
  for (const command of ['install', 'uninstall']) {
    const before = files(game), hash = sha(code(game))
    const stopped = interrupt(game, command, 'lock')
    assert.equal(stopped.status, 1)
    assert.match(stopped.stderr, /locked/)
    assert.deepEqual(files(game), before)
    assert.equal(sha(code(game)), hash)
    assert.equal(run(PATCH, command, game).code, 0)
  }
})

test('keeps a damaged backup and leaves live native files alone', () => {
  const game = fresh()
  assert.equal(run(PATCH, 'install', game).code, 0)
  const backup = code(game) + '.private-affairs-backup'
  const native = code(game) + '.unpacked/node_modules/sharp/lib.node'
  writeFileSync(native, 'new native')
  appendFileSync(backup, 'corruption')
  const live = sha(code(game)), bad = sha(backup)
  assert.equal(run(PATCH, 'uninstall', game).code, 1)
  assert.equal(sha(code(game)), live)
  assert.equal(sha(backup), bad)
  cpSync(code(fresh()), backup)
  assert.equal(run(PATCH, 'uninstall', game).code, 0)
  assert.equal(readFileSync(native, 'utf8'), 'new native')
})

test('clears its leftovers once the game has been replaced by a whole one', () => {
  const game = fresh()
  assert.equal(run(PATCH, 'install', game).code, 0)
  appendFileSync(code(game), 'newer')
  const live = sha(code(game)), build = join(game, 'resources/venus-extracurriculars.json')
  writeFileSync(build, JSON.stringify({ ...JSON.parse(readFileSync(build, 'utf8')), asar: live }))
  assert.equal(run(PATCH, 'uninstall', game).code, 0)
  assert.equal(sha(code(game)), live)
  assert.ok(!files(game).some(file => file.includes('private-affairs')))
})
