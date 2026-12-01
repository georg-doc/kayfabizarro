// Belege HUD Kiesel R1: echtes Spiel (Vite-Dev-Server der Worktree), Desktop 1280×720 und Handy quer 844×390
import { chromium } from '/Users/georgv.westphalen/kfb-ws0/mergecheck-wt/node_modules/playwright/index.mjs'
import fs from 'node:fs'
const [, , base, out, only] = process.argv
const hash = fs.readFileSync(new URL('../hash.txt', import.meta.url), 'utf8').trim()
fs.mkdirSync(out, { recursive: true })
const log = []
const sizes = [['d', 1280, 720], ['p', 844, 390]].filter(([k]) => !only || only === k)
const browser = await chromium.launch({ headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] })
for (const [dv, w, h] of sizes) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2, hasTouch: dv === 'p' })
  const errs = []
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 300)) })
  page.on('pageerror', (e) => errs.push('pageerror: ' + String(e).slice(0, 300)))
  page.on('response', (r) => { if (r.status() >= 400) errs.push('HTTP ' + r.status() + ' ' + r.url().slice(0, 200)) })
  await page.goto(base + '/' + hash, { waitUntil: 'domcontentloaded', timeout: 180000 })
  await page.waitForFunction(() => globalThis.__kfbKiesel && !document.getElementById('kfb-prestage') && getComputedStyle(document.querySelector('.kfbkiesel') || document.body).opacity === '1', null, { timeout: 300000, polling: 500 })
  await page.waitForTimeout(2500)
  const K = (fn, ...a) => page.evaluate(fn, ...a)
  const shot = async (n) => { await page.waitForTimeout(450); await page.screenshot({ path: `${out}/${dv}_${n}.png` }); log.push(dv + '_' + n) }
  const clip = () => K(() => { const W = innerWidth, H = innerHeight, bad = []; document.querySelectorAll('.kfbkiesel [data-k]').forEach((e) => { const r = e.getBoundingClientRect(); if (r.width && (r.left < -1 || r.top < -1 || r.right > W + 1 || r.bottom > H + 1)) bad.push(e.dataset.k + ':' + [r.left, r.top, r.right, r.bottom].map(Math.round)) }); return bad })
  const glyphs = () => K(() => [...document.querySelectorAll('.kfbkiesel [data-k=radio] img, .kfbkiesel [data-k=radioPanel] button img[src*="k2w"]')].map((i) => Math.round(i.getBoundingClientRect().width) + 'x' + Math.round(i.getBoundingClientRect().height)))
  await shot('01_hud'); log.push(dv + ' clip hud: ' + JSON.stringify(await clip()) + ' glyphs: ' + JSON.stringify(await glyphs()))
  // Gespräch mit drei Figuren: Stream läuft, Skip zeigt ganzen Text, dann nächste Seite, Antworten erst bei vollem Text
  for (const fig of ['king_kayfabian', 'man_in_black', 'michelle']) {
    await K((f) => globalThis.__kfbKiesel.talk(f), fig)
    await page.waitForTimeout(700)
    const s1 = await K(() => globalThis.__kfbKiesel.snapshot().talk)
    await shot('02_talk_' + fig + '_stream')
    await page.keyboard.press('Space'); await page.waitForTimeout(150)
    const s2 = await K(() => globalThis.__kfbKiesel.snapshot().talk)
    const ans1 = await K(() => !!document.querySelector('.kfbkiesel [data-k=answers]'))
    await page.keyboard.press('Space'); await page.waitForTimeout(150)
    const s3 = await K(() => globalThis.__kfbKiesel.snapshot().talk)
    await page.keyboard.press('Enter'); await page.waitForTimeout(100)
    const s4 = await K(() => globalThis.__kfbKiesel.snapshot().talk)
    const ans2 = await K(() => !!document.querySelector('.kfbkiesel [data-k=answers]'))
    await shot('03_talk_' + fig + '_answers')
    const por = await K(() => { const im = document.querySelector('.kfbkiesel [data-k=por] img'), b = document.querySelector('.kfbkiesel [data-k=talk]'); if (!im || !b) return null; const r = im.getBoundingClientRect(), q = b.getBoundingClientRect(); return { imgTop: Math.round(r.top), boxTop: Math.round(q.top), overhang: Math.round(q.top - r.top), bottomFlush: Math.round(r.bottom - q.bottom), left: Math.round(r.left - q.left) } })
    log.push(`${dv} talk ${fig}: start ${s1.shown}/${s1.len} · nach Space ${s2.shown}/${s2.len} done=${s2.done} answers=${ans1} · Seite ${s3.page} (${s3.shown}/${s3.len}) · nach Enter ${s4.shown}/${s4.len} answers=${ans2} · Porträt ${JSON.stringify(por)} · clip ${JSON.stringify(await clip())}`)
    await page.keyboard.press('Escape'); await page.waitForTimeout(300)
    log.push(`${dv} talk ${fig} nach Esc offen=${await K(() => globalThis.__kfbKiesel.talkOpen())}`)
  }
  // Rucksack
  await K(() => globalThis.__kfbKiesel.openChest()); await shot('04_backpack'); log.push(dv + ' clip bag: ' + JSON.stringify(await clip()))
  await page.keyboard.press('Escape'); await page.waitForTimeout(300)
  // Bubble FM
  await page.click('.kfbkiesel [data-k=radioLabel]'); await shot('05_bubblefm'); log.push(dv + ' clip radio: ' + JSON.stringify(await clip()) + ' glyphs: ' + JSON.stringify(await glyphs()))
  log.push(dv + ' radio title: ' + await K(() => document.querySelector('.kfbkiesel [data-k=radioPanel]')?.innerText.split('\n').slice(0, 4).join(' | ')))
  await page.keyboard.press('Escape'); await page.waitForTimeout(300)
  // Einstellungen
  await K(() => globalThis.__kfbKiesel.openSettings('audio')); await shot('06_settings'); log.push(dv + ' clip set: ' + JSON.stringify(await clip()))
  await page.keyboard.press('Escape'); await page.waitForTimeout(300)
  // Reisen: Fahrzeuge
  const tb = await page.$('.kfbkiesel [data-k=bar] button[aria-label="Travel"]')
  if (tb) { const b = await tb.boundingBox(); await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.mouse.down(); await page.mouse.up(); await page.waitForTimeout(300)
    const veh = await page.$('.kfbkiesel [data-k=fan] button[aria-label="Vehicles"]'); if (veh) await veh.click(); await shot('07_travel_vehicles')
    log.push(dv + ' fan: ' + await K(() => [...document.querySelectorAll('.kfbkiesel [data-k=fan] button')].map((b) => b.getAttribute('aria-label')).join(', ')))
    await page.keyboard.press('Escape'); await page.waitForTimeout(200)
    const b2 = await (await page.$('.kfbkiesel [data-k=bar] button[aria-label="Travel"]'))?.boundingBox(); if (b2) { await page.mouse.move(b2.x + b2.width / 2, b2.y + b2.height / 2); await page.mouse.down(); await page.mouse.up(); await page.waitForTimeout(300) }
    const jet = await page.$('.kfbkiesel [data-k=fan] button[aria-label="Jetpack"]'); if (jet) await jet.click(); await shot('08_travel_jetpack')
    await page.keyboard.press('Escape') }
  log.push(dv + ' Konsolenfehler: ' + errs.length + (errs.length ? ' · ' + errs.slice(0, 8).join(' || ') : ''))
  await page.close()
}
await browser.close()
fs.writeFileSync(out + '/log.txt', log.join('\n') + '\n')
console.log(log.join('\n'))
