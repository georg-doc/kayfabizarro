import { chromium } from 'playwright'
import fs from 'node:fs'
const [,, task, outDir, arg] = process.argv
fs.mkdirSync(outDir, { recursive: true })
const gpu = process.env.GPU === '1'
const b = await chromium.launch({ args: gpu ? ['--use-angle=metal', '--ignore-gpu-blocklist'] : ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-gpu'] })
const p = await b.newPage({ viewport: { width: 800, height: 600 } })
p.on('console', (m) => { if (m.type() === 'error') console.log('[page]', m.text().slice(0, 300)) })
p.on('pageerror', (e) => console.log('[pageerror]', String(e).slice(0, 400)))
await p.goto('http://localhost:5199/schach.html#hnkern=1', { waitUntil: 'load' })
await p.waitForFunction(() => window.ready, null, { timeout: 120000 })
console.log('renderer', await p.evaluate(() => { const c = document.createElement('canvas').getContext('webgl2'); const e = c.getExtension('WEBGL_debug_renderer_info'); return e ? c.getParameter(e.UNMASKED_RENDERER_WEBGL) : 'n/a' }))
const save = (name, data) => fs.writeFileSync(`${outDir}/${name}`, Buffer.from(data.split(',')[1], 'base64'))
if (task === 'info') for (const s of ['grab3d','classic','tiny','polyhaven']) console.log(s, JSON.stringify(await p.evaluate((x) => window.setInfo(x), s)))
if (task === 'sets') for (const s of ['grab3d','classic','tiny','polyhaven']) for (const l of ['clay','gem','plain']) save(`${s}_${l}.jpg`, await p.evaluate((a) => window.setLine(a), { set: s, look: l }))
if (task === 'hn') { console.log('engine', JSON.stringify((await p.evaluate(() => window.engineWarm(10))).uploads)); for (const it of JSON.parse(fs.readFileSync(arg))) { const r = await p.evaluate((x) => window.hnStill(x), it.args); save(it.name + '.jpg', r.img); console.log(it.name, r.H, r.note) } }
await b.close()
