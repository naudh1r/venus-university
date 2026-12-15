// Keeps the game open and takes commands over a local HTTP port: /eval, /click, /fill, /press, /shot, /wait, /quit.
import { createRequire } from 'module'
import { createServer } from 'http'
import { appendFileSync } from 'fs'
const { _electron: electron } = createRequire('/opt/node22/lib/node_modules/')('playwright')
const root = process.argv[2], data = process.argv[3], log = process.argv[4]
const app = await electron.launch({ executablePath: root + '/node_modules/electron/dist/electron', args: ['--no-sandbox', '--proxy-server=' + process.env.HTTPS_PROXY, '--proxy-bypass-list=127.0.0.1;localhost', root], env: { ...process.env, VU_DATA_PATH: data, NODE_USE_ENV_PROXY: '1', NO_PROXY: '127.0.0.1,localhost', no_proxy: '127.0.0.1,localhost', NODE_EXTRA_CA_CERTS: '/root/.ccr/ca-bundle.crt' } })
let page = await app.firstWindow()
await app.evaluate(({}, file) => {
  const { appendFileSync } = process.mainModule.require('fs')
  const real = globalThis.fetch
  globalThis.fetch = async (input, init) => {
    const url = String(input?.url ?? input), started = Date.now()
    let what = ''
    try { const b = JSON.parse(init?.body ?? 'null'); if (b?.messages) what = (b.model + ' :: ' + JSON.stringify(b.messages.at(-1)?.content ?? '')).replace(/\s+/g, ' ').slice(0, 140) } catch {}
    const tag = url.includes('openrouter') ? 'AI' : url.includes('8188') ? 'COMFY' : 'NET'
    try { const r = await real(input, init); appendFileSync(file, `${new Date(started).toISOString().slice(11,23)} +${Date.now()-started}ms ${r.status} ${tag} ${url.replace(/^https?:\/\/[^/]+/, '').slice(0,80)} ${what}\n`); return r }
    catch (e) { appendFileSync(file, `${new Date(started).toISOString().slice(11,23)} FAIL ${tag} ${url} ${e}\n`); throw e }
  }
}, log.replace('console.log', 'net.log'))
const hook = p => { p.on('console', m => { if (!/is missing — that sound/.test(m.text())) appendFileSync(log, new Date().toISOString().slice(11,23) + ' [' + m.type() + '] ' + m.text().slice(0, 600) + '\n') }); p.on('pageerror', e => appendFileSync(log, '[pageerror] ' + e.message + '\n')) }
hook(page)
createServer(async (req, res) => {
  let body = ''; for await (const c of req) body += c
  let a = {}; try { a = JSON.parse(body || '{}') } catch {}
  const cmd = req.url.slice(1)
  try {
    let out = null
    if (cmd === 'eval') out = await page.evaluate(new Function(a.js))
    else if (cmd === 'click') await page.click(a.sel, { timeout: a.timeout ?? 5000 })
    else if (cmd === 'fill') await page.fill(a.sel, a.text, { timeout: 5000 })
    else if (cmd === 'press') await page.keyboard.press(a.key)
    else if (cmd === 'shot') await page.screenshot({ path: a.path })
    else if (cmd === 'wait') await page.waitForTimeout(a.ms ?? 1000)
    else if (cmd === 'quit') { res.end('{"ok":true}'); await app.close(); process.exit(0) }
    res.end(JSON.stringify({ ok: true, out }))
  } catch (e) { res.end(JSON.stringify({ ok: false, err: String(e).slice(0, 400) })) }
}).listen(7311, () => console.log('ready'))
