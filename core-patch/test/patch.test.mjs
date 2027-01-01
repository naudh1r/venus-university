import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync, appendFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { before, test } from 'node:test'
import * as asar from '@electron/asar'

const { RELEASE, STOCK, BUILT, PATCH } = process.env
const sha = (path) => createHash('sha256').update(readFileSync(path)).digest('hex')
const CODE = /\.(js|css|html)$/
let seed
/** A game with the release in it, as its own installer leaves one. */
before(async () => {
  seed = mkdtempSync(join(tmpdir(), 'pa-seed-'))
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
test("keeps the release's own uninstaller from harming a patched game, and clears up after an update", () => {
  const game = fresh(); run(PATCH, 'install', game); const patched = sha(code(game))
  const theirs = run(RELEASE, 'uninstall', game); assert.equal(theirs.code, 1); assert.equal(sha(code(game)), patched)
  cpSync(code(fresh()), code(game))
  const r = run(PATCH, 'uninstall', game); assert.equal(r.code, 0, r.out); assert.ok(!files(game).some((f) => f.includes('private-affairs')))
  assert.equal(run(PATCH, 'install', game).code, 0)
  appendFileSync(code(game), 'x'); const unsure = run(PATCH, 'uninstall', game); assert.equal(unsure.code, 1); assert.ok(existsSync(join(game, 'resources/app.asar.private-affairs-backup')))
})
