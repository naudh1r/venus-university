import { createHash } from 'node:crypto'
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'
import { zipSync } from 'fflate'

/**
 * Builds the core patch: a zip that puts the patched code over one version of Venus
 * Extracurriculars. `--release` is that version's own no-exe download, unpacked, `--stock` an `out`
 * built from the same version's source, and `--build` the `out` of the patched source. Only code may
 * differ: anything else stops the build.
 */
const HERE = dirname(fileURLToPath(import.meta.url))
const arg = (name) => { const at = process.argv.indexOf(`--${name}`); if (at < 0) throw new Error(`--${name} is missing`); return process.argv[at + 1] }
const CODE = /\.(js|css|html)$/
const sha = (bytes) => createHash('sha256').update(bytes).digest('hex')
const tree = (root) => new Map(readdirSync(root, { recursive: true, withFileTypes: true }).filter((e) => e.isFile())
  .map((e) => { const path = join(e.parentPath, e.name); return [`out/${relative(root, path).replace(/\\/g, '/')}`, path] }))

const release = JSON.parse(readFileSync(join(arg('release'), 'payload/expected.json'), 'utf8'))
const shipped = tree(join(arg('release'), 'payload/files/out'))
const stock = tree(arg('stock'))
const ours = tree(arg('build'))

// The player's files: what the release put in, and the official ones it left alone.
const has = new Map(shipped)
for (const [rel, path] of stock) if (!shipped.has(rel) && !CODE.test(rel)) has.set(rel, path)
const official = new Set([...stock.keys()].filter((rel) => CODE.test(rel) && !shipped.has(rel)))

const put = [], remove = [], base = {}
for (const [rel, path] of ours) {
  const same = has.has(rel) && sha(readFileSync(has.get(rel))) === sha(readFileSync(path))
  if (same) continue
  if (!CODE.test(rel)) { if (has.has(rel) || !/\.txt$/.test(rel)) throw new Error(`${rel} is not code and differs`); continue }
  put.push(rel)
}
for (const rel of shipped.keys()) if (!ours.has(rel)) { if (!CODE.test(rel)) throw new Error(`${rel} is gone and is not code`); remove.push(rel) }
for (const rel of [...put, ...remove]) if (shipped.has(rel)) base[rel] = sha(readFileSync(shipped.get(rel)))
console.log(`put ${put.length}, remove ${remove.length}, checked ${Object.keys(base).length}, stock code names not in the release ${official.size}`)

const name = 'Private Affairs core patch', version = arg('version'), source = arg('source')
const DIST = join(HERE, 'dist'), folder = `Private-Affairs-Core-Patch-VE-${release.buildVersion}`, root = join(DIST, folder)
rmSync(DIST, { recursive: true, force: true })
mkdirSync(join(root, 'payload'), { recursive: true })
for (const rel of put) { const to = join(root, 'payload/files', rel); mkdirSync(dirname(to), { recursive: true }); cpSync(ours.get(rel), to) }
writeFileSync(join(root, 'payload/expected.json'), JSON.stringify({ build: name, buildVersion: version, over: release.build, overVersion: release.buildVersion, gameVersion: release.gameVersion, source, base, put, remove }, null, 2))
await build({ entryPoints: [join(HERE, 'patch.mjs')], outfile: join(root, 'patch.mjs'), bundle: true, platform: 'node', format: 'esm', target: 'node18', external: ['original-fs'],
  banner: { js: "import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url);" }, logLevel: 'warning' })
for (const file of readdirSync(join(HERE, 'files'))) {
  const text = readFileSync(join(HERE, 'files', file), 'utf8').replaceAll('{{NAME}}', name).replaceAll('{{VERSION}}', version).replaceAll('{{OVER_VERSION}}', release.buildVersion)
    .replaceAll('{{OVER}}', release.build).replaceAll('{{GAME_VERSION}}', release.gameVersion).replaceAll('{{SOURCE}}', source).replace(/\r?\n/g, '\r\n')
  writeFileSync(join(root, file), text)
}
if (existsSync(arg('license'))) cpSync(arg('license'), join(root, 'LICENSE.txt'))
const mtime = new Date('2026-01-01T00:00:00Z')
const zip = zipSync(Object.fromEntries([...tree(root)].map(([rel, path]) => [`${folder}/${rel.slice(4)}`, [readFileSync(path), { mtime }]]).sort(([a], [b]) => a < b ? -1 : 1)), { level: 9 })
writeFileSync(join(DIST, `${folder}.zip`), zip)
console.log(`${folder}.zip ${zip.length} ${sha(zip)}`)
