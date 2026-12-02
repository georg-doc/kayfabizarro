// Handy-Lage R1 Beleg: Handy hochkant 390×844 (Touch) und quer 844×390 (Touch), Desktop 1920×1080 unverändert. Aufruf: node lage_beleg.mjs <out>
import { chromium } from '/Users/georgv.westphalen/kfb-ws0/kfb-mvp/node_modules/playwright/index.mjs'
import fs from 'node:fs'
const [, , OUT, NUR] = process.argv
fs.mkdirSync(OUT, { recursive: true })
const url = fs.readFileSync(new URL('../url_lage.txt', import.meta.url), 'utf8').trim()
const b = await chromium.launch({ headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })
const UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36'
const sizes = [['handy_hochkant', 390, 844, 2, true], ['handy_quer', 844, 390, 2, true], ['desktop', 1920, 1080, 1, false]].filter((x) => !NUR || NUR.split(',').includes(x[0]))
for (const [nm, w, h, dsf, mob] of sizes) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dsf, ...(mob ? { isMobile: true, hasTouch: true, userAgent: UA } : {}) })
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e).slice(0, 200))); p.on('console', (m) => { if (m.type() === 'error' && !/card-packs|404|Failed to load resource/.test(m.text())) errs.push(m.text().slice(0, 160)) })
  await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 180000 })
  await p.waitForFunction(() => window.__kfbReady === true && !document.querySelector('[data-ui="clay-curtain"]') && globalThis.__kfbKiesel, null, { timeout: 400000, polling: 500 })
  for (let i = 0; i < 40; i++) { const s = await p.evaluate(() => globalThis.__kfbStarthub?.status?.()?.auftritt?.phase); if (!s || s === 'fertig') break; await p.waitForTimeout(1000) }
  await p.addStyleTag({ content: '[data-ui="buehne-panel-knopf"]{display:none!important}' })
  await p.waitForTimeout(5000)
  if (nm === 'handy_hochkant') await p.waitForTimeout(1300)   // Kopf steht nach der Drehung (Schleife 3,2 s)
  await p.screenshot({ path: `${OUT}/${nm}.png` })
  // Überlappung messen: sichtbare HUD-Teile (data-k / data-slot) paarweise, nur oberste Ebene je Teil
  const info = await p.evaluate(() => {
    const d = document.querySelector('[data-k=drehHinweis]')
    const parts = [...document.querySelectorAll('.kfbkiesel > [data-k], .kfbkiesel [data-slot]')].map((e) => { const r = e.getBoundingClientRect(); return { k: e.dataset.k || e.dataset.slot, x: r.x, y: r.y, w: r.width, h: r.height } }).filter((r) => r.w > 2 && r.h > 2)
    const hits = []; for (let i = 0; i < parts.length; i++) for (let j = i + 1; j < parts.length; j++) { const a = parts[i], c = parts[j]; const ox = Math.min(a.x + a.w, c.x + c.w) - Math.max(a.x, c.x), oy = Math.min(a.y + a.h, c.y + c.h) - Math.max(a.y, c.y); if (ox > 2 && oy > 2) hits.push(a.k + '×' + c.k + ' ' + Math.round(ox) + '×' + Math.round(oy)) }
    const out = parts.filter((r) => r.x < -1 || r.y < -1 || r.x + r.w > innerWidth + 1 || r.y + r.h > innerHeight + 1).map((r) => r.k)
    return { dreh: d ? getComputedStyle(d).display !== 'none' : 'fehlt', text: d?.querySelector('span')?.textContent, P: globalThis.__kfbKiesel.snapshot()?.P, parts: parts.length, hits, out }
  })
  console.log(nm, JSON.stringify(info))
  console.log(nm, 'fehler', errs.length, errs.slice(0, 3).join(' | '))
  await ctx.close()
}
await b.close()
