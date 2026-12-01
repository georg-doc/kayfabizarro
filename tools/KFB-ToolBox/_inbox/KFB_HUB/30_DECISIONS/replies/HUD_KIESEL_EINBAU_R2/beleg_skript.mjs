// Belege HUD Kiesel R2: echtes Spiel (Vite-Dev-Server der Worktree), Desktop 1280×720 und Handy quer 844×390. Aufnahme erst nach window.__kfbReady und ohne Vorhang.
import { chromium } from '/Users/georgv.westphalen/kfb-ws0/mergecheck-wt/node_modules/playwright/index.mjs'
import fs from 'node:fs'
const [, , base, out, only] = process.argv
const hash = fs.readFileSync(new URL('../hash.txt', import.meta.url), 'utf8').trim()
fs.mkdirSync(out, { recursive: true })
const log = []
const sizes = [['d', 1280, 720], ['p', 844, 390]].filter(([k]) => !only || only === k)
const browser = await chromium.launch({ headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })
for (const [dv, w, h] of sizes) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2, hasTouch: dv === 'p' })
  const errs = []
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 300)) })
  page.on('pageerror', (e) => errs.push('pageerror: ' + String(e).slice(0, 300)))
  page.on('response', (r) => { if (r.status() >= 400) errs.push('HTTP ' + r.status() + ' ' + r.url().slice(0, 200)) })
  await page.goto(base + '/' + hash, { waitUntil: 'domcontentloaded', timeout: 180000 })
  await page.waitForFunction(() => window.__kfbReady === true && !document.querySelector('[data-ui="clay-curtain"]') && !document.getElementById('kfb-prestage') && globalThis.__kfbKiesel && getComputedStyle(document.querySelector('.kfbkiesel') || document.body).opacity === '1', null, { timeout: 300000, polling: 500 })
  await page.waitForTimeout(3000)
  const K = (fn, ...a) => page.evaluate(fn, ...a)
  const curtainGone = () => K(() => !document.querySelector('[data-ui="clay-curtain"]'))
  const shot = async (n) => { await page.waitForTimeout(450); const ok = await curtainGone(); await page.screenshot({ path: `${out}/${dv}_${n}.png` }); log.push(dv + '_' + n + (ok ? '' : ' !! VORHANG')) }
  const clip = () => K(() => { const W = innerWidth, H = innerHeight, bad = []; document.querySelectorAll('.kfbkiesel [data-k]').forEach((e) => { if (e.dataset.k === 'por') return; const r = e.getBoundingClientRect(); if (r.width && (r.left < -1 || r.top < -1 || r.right > W + 1 || r.bottom > H + 1)) bad.push(e.dataset.k + ':' + [r.left, r.top, r.right, r.bottom].map(Math.round)) }); return bad })
  const por = () => K(() => { const im = document.querySelector('.kfbkiesel [data-k=por] img'), b = document.querySelector('.kfbkiesel [data-k=talk]'), t = document.querySelector('.kfbkiesel [data-k=text]'); if (!im || !b) return null; const r = im.getBoundingClientRect(), q = b.getBoundingClientRect(), x = t.getBoundingClientRect(), c = document.querySelector('.kfbkiesel [data-k=por]').getBoundingClientRect(); return { obenUeber: Math.round(q.top - r.top), linksUeber: Math.round(q.left - r.left), bildRechts: Math.round(r.right), clipRechts: Math.round(c.right), textLinks: Math.round(x.left), untenBuendig: Math.round(r.bottom - q.bottom), bildschirmLinks: Math.round(r.left) } })
  await shot('01_hud'); log.push(dv + ' clip hud: ' + JSON.stringify(await clip()))
  for (const fig of ['michelle', 'king_kayfabian', 'chief_warden']) {
    await K((f) => globalThis.__kfbKiesel.talk(f), fig); await page.waitForTimeout(700)
    const s1 = await K(() => globalThis.__kfbKiesel.snapshot().talk); await shot('02_talk_' + fig + '_stream')
    await page.keyboard.press('Space'); await page.waitForTimeout(150); const s2 = await K(() => globalThis.__kfbKiesel.snapshot().talk)
    const a1 = await K(() => !!document.querySelector('.kfbkiesel [data-k=answers]'))
    await page.keyboard.press('Space'); await page.waitForTimeout(150); await page.click('.kfbkiesel [data-k=talk]', { position: { x: 400, y: 60 } }).catch(() => {}); await page.waitForTimeout(150)
    const s4 = await K(() => globalThis.__kfbKiesel.snapshot().talk), a2 = await K(() => !!document.querySelector('.kfbkiesel [data-k=answers]'))
    await shot('03_talk_' + fig + '_answers')
    log.push(`${dv} talk ${fig}: start ${s1.shown}/${s1.len} · Space ${s2.shown}/${s2.len} Antworten=${a1} · Seite 2 per Space, Tippen auf Kasten → ${s4.shown}/${s4.len} Antworten=${a2} · Porträt ${JSON.stringify(await por())} · clip ${JSON.stringify(await clip())}`)
    if (fig === 'king_kayfabian') {   // Erzähler: Antwort 2 → Knoten „void“, erste Seite = Lorekeeper
      await page.keyboard.press('Digit2'); await page.waitForTimeout(400); await page.keyboard.press('Space'); await page.waitForTimeout(200)
      const nm = await K(() => document.querySelector('.kfbkiesel [data-k=talk] span')?.textContent)
      await shot('03b_talk_narrator_lorekeeper'); log.push(`${dv} Erzähler-Seite: Name „${nm}“, Porträt ${JSON.stringify(await por())}`)
    }
    await page.keyboard.press('Escape'); await page.waitForTimeout(300)
  }
  // Textgeschwindigkeit
  await K(() => globalThis.__kfbKiesel.openSettings('access')); await shot('06_settings_access')
  const speeds = []
  for (const sp of ['slow', 'instant', 'normal']) { await K((v) => localStorage.setItem('kfb.hud.textSpeed.v1', v), sp); await page.keyboard.press('Escape'); await K(() => globalThis.__kfbKiesel.talk('ortiz')); await page.waitForTimeout(1000); speeds.push(sp + ' ' + JSON.stringify((await K(() => globalThis.__kfbKiesel.snapshot().talk)).shown)); await page.keyboard.press('Escape'); await page.waitForTimeout(200) }
  log.push(dv + ' Text speed nach 1 s: ' + speeds.join(' · '))
  // Kayfabrication „Paint“ zweimal, dann Rucksack mit Stapel
  await K(() => window.dispatchEvent(new CustomEvent('kfb:fluff-gutschrift', { detail: { kind: 'heroic', n: 14 } }))); await page.waitForTimeout(1500)
  const fl0 = await K(() => [...document.querySelectorAll('.kfbkiesel [data-fl]')].map((e) => e.textContent).join(','))
  await page.click('.kfbkiesel [aria-label="Fluff and Kayfabrication"]'); await page.waitForTimeout(300); await shot('09_fluff_panel')
  await page.click('.kfbkiesel [data-k=fluffPanel] button:has-text("Kayfabrication")'); await page.waitForTimeout(300)
  for (let r = 0; r < 2; r++) { await page.click('.kfbkiesel button:has-text("Fill from recipe")'); await page.waitForTimeout(250); if (r === 0) await shot('10_kayfab_ready'); await page.click('.kfbkiesel [data-k=kfRes] button'); await page.waitForTimeout(1800); if (r === 0) await shot('11_kayfab_done'); if (r === 0) { await page.click('.kfbkiesel [data-k=kfRes] button:has-text("Make another")'); await page.waitForTimeout(200) } }
  const fl1 = await K(() => [...document.querySelectorAll('.kfbkiesel [data-fl]')].map((e) => e.textContent).join(','))
  await page.click('.kfbkiesel button:has-text("Open backpack")'); await page.waitForTimeout(600); await shot('04_backpack_paint')
  log.push(dv + ` Fluff vor ${fl0} → nach 2× Paint ${fl1} · Stapel ${JSON.stringify(await K(() => [...document.querySelectorAll('.kfbkiesel [data-k=stack]')].map((e) => e.textContent)))} · Kopf ${JSON.stringify(await K(() => document.querySelector('.kfbkiesel [data-k=bagWin]')?.innerText.split('\n').slice(0, 2).join(' | ')))} · clip ${JSON.stringify(await clip())}`)
  await page.click('.kfbkiesel [data-k=bagSel] button:has-text("Paint vehicle")').catch(() => {}); await page.waitForTimeout(300); await shot('04b_backpack_paint_vehicle')
  log.push(dv + ' Paint vehicle: ' + JSON.stringify(await K(() => document.querySelector('.kfbkiesel [data-k=bagSel]')?.innerText.split('\n').slice(-1)[0])))
  await page.keyboard.press('Escape'); await page.waitForTimeout(300)
  await page.click('.kfbkiesel [data-k=radioLabel]'); await shot('05_bubblefm'); log.push(dv + ' clip radio: ' + JSON.stringify(await clip()))
  await page.keyboard.press('Escape'); await page.waitForTimeout(300)
  const tb = await page.$('.kfbkiesel [data-k=bar] button[aria-label="Travel"]')
  if (tb) { const b = await tb.boundingBox(); await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.mouse.down(); await page.mouse.up(); await page.waitForTimeout(300)
    const veh = await page.$('.kfbkiesel [data-k=fan] button[aria-label="Vehicles"]'); if (veh) await veh.click(); await page.mouse.move(5, 5); await shot('07_travel_vehicles'); await page.keyboard.press('Escape') }
  log.push(dv + ' Konsolenfehler: ' + errs.length + (errs.length ? ' · ' + [...new Set(errs)].slice(0, 8).join(' || ') : ''))
  await page.close()
}
await browser.close()
fs.writeFileSync(out + '/log.txt', log.join('\n') + '\n')
console.log(log.join('\n'))
