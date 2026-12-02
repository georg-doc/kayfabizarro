// Prüflink-Bedarf (aus Spenderwelt R1): welche dist-Dateien lädt ein Spielstand wirklich? Server auf dist, frisches Profil, 10 s laufen + 10 s fahren (KEYS=x: Tasten vorher).
// node scripts/pruef/bedarf.mjs <dist> <hash> <out.json>
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'
import { chromium } from 'playwright'
const [DIST, hash, OUT] = process.argv.slice(2), got = new Set(), miss = new Set()
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.wasm': 'application/wasm', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.mp4': 'video/mp4', '.ktx2': 'image/ktx2' }
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(DIST, p)
  if (!f.startsWith(DIST) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { miss.add(p); r.writeHead(404); r.end(); return }
  got.add(p); r.writeHead(200, { 'content-type': MIME[path.extname(f).toLowerCase()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r) }).listen(4795)
const br = await chromium.launch({ channel: 'chromium', args: ['--use-angle=metal', '--enable-gpu', '--mute-audio'] }), page = await br.newPage({ viewport: { width: 1280, height: 720 }, ...(process.env.MOBIL ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36' } : {}) })
const errs = []; page.on('pageerror', (e) => errs.push(e.message.slice(0, 160)))
await page.goto('http://127.0.0.1:4795/index.html' + hash, { waitUntil: 'commit' })
let ok = false; for (let i = 0; i < 160 && !ok; i++) { await page.waitForTimeout(500); ok = await page.evaluate(() => !!window.__kfbReady).catch(() => false) }
await page.waitForTimeout(4000); if (process.env.KEYS) for (const k of process.env.KEYS.split(',')) { await page.keyboard.press(k); await page.waitForTimeout(3000) } await page.keyboard.down('w'); await page.waitForTimeout(8000); await page.keyboard.up('w'); await page.keyboard.press('v'); await page.waitForTimeout(3000)
fs.writeFileSync(OUT, JSON.stringify({ hash, ready: ok, got: [...got], miss: [...miss], errs }, null, 1)); console.log(hash, 'ready', ok, 'Dateien', got.size, 'fehlt', [...miss].slice(0, 6), 'Fehler', errs.slice(0, 3))
await br.close(); srv.close()
