import { chromium } from 'playwright'
import fs from 'node:fs'
const [,, task, outDir] = process.argv
fs.mkdirSync(outDir, { recursive: true })
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-gpu'] })
const p = await b.newPage({ viewport: { width: 800, height: 600 } })
p.on('console', (m) => { if (['error', 'warning'].includes(m.type())) console.log('[page]', m.type(), m.text().slice(0, 300)) })
p.on('pageerror', (e) => console.log('[pageerror]', String(e).slice(0, 400)))
await p.goto('http://localhost:5199/schach.html#hnkern=1', { waitUntil: 'load' })
await p.waitForFunction(() => window.ready, null, { timeout: 60000 })
const save = (name, data) => fs.writeFileSync(`${outDir}/${name}`, Buffer.from(data.split(',')[1], 'base64'))
if (task === 'chess') {
  for (const look of ['clay', 'gem']) { const d = await p.evaluate((l) => window.chessLine({ look: l }), look); save(`line_${look}.jpg`, d) }
  const d = await p.evaluate(() => window.chessLine({ look: 'plain' })); save('line_plain.jpg', d)
}
if (task === 'hn') {
  const W = await p.evaluate(() => window.engineWarm(8)); console.log('engine', JSON.stringify(W))
  const items = JSON.parse(fs.readFileSync(process.argv[4]))
  for (const it of items) { const r = await p.evaluate((x) => window.hnStill(x), it.args); save(it.name + '.jpg', r.img); console.log(it.name, r.H, r.note) }
}
await b.close()
