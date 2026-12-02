// Prüflink: Pack wie veröffentlicht (Shim, Bündel) über lokalen Server laden; je Voreinstellung bereit-Zeit, Fehler, 404er, Shim-Wege (window.__kfbPack), Bild.
// node scripts/pruef/verify.mjs <pack> <outdir> <preset...>   (Port PORT, Standard 4797; WAIT ms nach „bereit“, Standard 12000)
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'
import { chromium } from 'playwright'
const [DIR, OUT, ...PRE] = process.argv.slice(2), ROOT = path.resolve(DIR), miss = []
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.wasm': 'application/wasm', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.m4a': 'audio/mp4', '.txt': 'text/plain', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf' }
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(ROOT, p)
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { miss.push(p); r.writeHead(404); r.end(); return }
  r.writeHead(200, { 'content-type': MIME[path.extname(f).toLowerCase()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r) }).listen(+(process.env.PORT || 4797), '127.0.0.1')
const br = await chromium.launch({ channel: 'chromium', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] }), res = {}
for (const k of PRE) {
  const page = await br.newPage({ viewport: { width: 1280, height: 800 }, ...(process.env.MOBIL ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36' } : {}) }), errs = []; miss.length = 0
  page.on('pageerror', (e) => errs.push('PE ' + e.message.slice(0, 160))); page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 160)) })
  const t0 = Date.now(); await page.goto(`http://127.0.0.1:${process.env.PORT || 4797}/` + (k === 'start' ? '' : '#' + k), { waitUntil: 'commit' })
  let ok = false; for (let i = 0; i < 180 && !ok; i++) { await page.waitForTimeout(500); ok = await page.evaluate(() => !!window.__kfbReady).catch(() => false) }
  const tReady = Date.now() - t0; await page.waitForTimeout(+process.env.WAIT || 12000)
  const info = await page.evaluate(() => ({ preset: window.__kfbPreset, hudkit: (/hudkit=\w+/.exec(location.hash) || [''])[0], apex: (/apex=[\w+]+/.exec(location.hash) || [''])[0], dungeon: window.__kfbDungeonR4?.dungeonInfo?.()?.ready ?? null, kiesel: !!document.querySelector('[class*=kiesel],[id*=kiesel]'), pack: window.__kfbPack ?? null })).catch((e) => String(e))
  await page.screenshot({ path: `${OUT}/${k}.jpg`, quality: 78 })
  res[k] = { ready: ok, tReadyMs: tReady, info, errs: errs.filter((e) => !/404/.test(e)), n404: errs.filter((e) => /404/.test(e)).length, miss: [...new Set(miss)] }
  console.log(k, JSON.stringify(res[k]).slice(0, 900)); await page.close()
}
fs.writeFileSync(OUT + '/verify.json', JSON.stringify(res, null, 1)); await br.close(); srv.close()
