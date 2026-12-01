// Belege HUD Kiesel R3 (Claude Design R10d): echtes Spiel, Desktop 1280×720 und Handy quer 844×390, erst nach __kfbReady und ohne Vorhang.
// Einzelbild je Modus, Handy mit Safe-Area-Prüfbild; ein Video je Gerät, Abschnitte (Zeitmarken) für Moduswechsel, Countdown, Stamina.
import { chromium } from '/Users/georgv.westphalen/kfb-ws0/mergecheck-wt/node_modules/playwright/index.mjs'
import fs from 'node:fs'
const [, , base, out, only] = process.argv
const hash = fs.readFileSync(new URL('../hash.txt', import.meta.url), 'utf8').trim()
fs.mkdirSync(out + '/video', { recursive: true })
const log = [], marks = {}
const sizes = [['d', 1280, 720], ['p', 844, 390]].filter(([k]) => !only || only === k)
const browser = await chromium.launch({ headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })
const PERKS = [{ n: 'Mirror Neurons', eff: 'Your next three hits copy the last move an enemy used on you.', tag: 'Forget Utopia', tagCol: '#d97c3a' }, { n: 'Jetpack Overdrive', eff: 'Jetpack flights last twice as long. Landing knocks enemies back.', tag: 'Hero', tagCol: '#5A3A20' }, { n: 'The Compounding', eff: 'Every fluff you collect adds 1 % damage until the end of the stage.', tag: 'Protopia Sketchbook', tagCol: '#7a8d4a' }]   // Platzhalter-Perks aus Claude Design R10 (kein Spiel-Besitzer)
for (const [dv, w, h] of sizes) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, hasTouch: dv === 'p', recordVideo: { dir: out + '/video/raw_' + dv, size: { width: w, height: h } } })
  const page = await ctx.newPage(), t0 = Date.now(), mk = (k) => { marks[dv + '_' + k] = (Date.now() - t0) / 1000 }
  const errs = []
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 300)) })
  page.on('pageerror', (e) => errs.push('pageerror: ' + String(e).slice(0, 300)))
  page.on('response', (r) => { if (r.status() >= 400) errs.push('HTTP ' + r.status() + ' ' + r.url().slice(0, 200)) })
  await page.goto(base + '/' + hash, { waitUntil: 'domcontentloaded', timeout: 180000 })
  await page.waitForFunction(() => window.__kfbReady === true && !document.querySelector('[data-ui="clay-curtain"]') && !document.getElementById('kfb-prestage') && globalThis.__kfbKiesel && getComputedStyle(document.querySelector('.kfbkiesel') || document.body).opacity === '1', null, { timeout: 300000, polling: 500 })
  await page.waitForTimeout(3000)
  const K = (fn, ...a) => page.evaluate(fn, ...a), KZ = (code) => K(code)
  const shot = async (n, safe = dv === 'p') => { await K((s) => globalThis.__kfbKiesel.safeOverlay(s), safe); await page.waitForTimeout(500); const ok = await K(() => !document.querySelector('[data-ui="clay-curtain"]')); await page.screenshot({ path: `${out}/${dv}_${n}.png` }); log.push(dv + '_' + n + (ok ? '' : ' !! VORHANG')) }
  const rects = () => K(() => { const o = {}; document.querySelectorAll('.kfbkiesel [data-k]').forEach((e) => { const r = e.getBoundingClientRect(); if (r.width) o[e.dataset.k] = [r.left, r.top, r.right, r.bottom].map(Math.round) }); const b = document.querySelector('[data-ui="buehne-panel-knopf"]'); if (b) { const r = b.getBoundingClientRect(); o.buehneJ = [r.left, r.top, r.right, r.bottom].map(Math.round) } return o })
  const safeCheck = async () => { if (dv !== 'p') return []; const R = await rects(), bad = []; for (const [k, [l, t, r, b]] of Object.entries(R)) { if (['por', 'buehneJ', 'joy'].includes(k)) continue; if (l < 47 - 1 || r > w - 47 + 1 || b > h - 21 + 1) bad.push(k + ':' + [l, t, r, b]) } return bad }
  const sta = () => K(() => { const e = document.querySelector('.kfbkiesel [data-k=stamina] div'); return e ? e.style.width : 'aus' })
  // 1 Offene Welt (gehen)
  mk('welt'); await shot('01_welt'); log.push(dv + ' Welt: Safe-Area-Verstöße ' + JSON.stringify(await safeCheck()) + ' · Rechtecke ' + JSON.stringify(await rects()))
  // 2 Welt Kampf mit Stamina: Waffe 1 ausrüsten, schießen (Klicks in die Welt), Platzhaltermodell zählt die Schüsse
  mk('stamina'); await page.keyboard.press('Digit2'); await page.waitForTimeout(400)
  const s0 = await sta(); for (let i = 0; i < 6; i++) { await page.mouse.click(w * 0.5, h * 0.45); await page.waitForTimeout(160) }
  const C = await K(() => (globalThis.__kfbKiesel && document.querySelector('.kfbkiesel [data-k=stamina]') ? 1 : 0))
  let s1 = await sta(); if (s1 === 'aus' || s1 === '100%') { for (let i = 0; i < 6; i++) { await page.click('.kfbkiesel [aria-label="' + (dv === 'p' ? 'Fist' : 'Fist') + '"]', { timeout: 1000 }).catch(() => {}); await page.waitForTimeout(120) } s1 = await sta() }
  await shot('02_welt_kampf_stamina'); await page.waitForTimeout(2500); const s2 = await sta(); mk('stamina_ende')
  log.push(`${dv} Stamina: vorher ${s0} → nach Angriffen ${s1} → 2,5 s später ${s2} (Leiste sichtbar=${C})`)
  // 3 Dungeon (Modus-Datenplatz)
  mk('wechsel'); await K(() => globalThis.__kfbKiesel.mode('dungeon')); await shot('03_dungeon'); log.push(dv + ' Dungeon: Safe ' + JSON.stringify(await safeCheck()))
  // 4 Kickoff Start
  await K(() => { globalThis.__kfbKiesel.mode(null); globalThis.__kfbKiesel.kickoff({ phase: 'lobby', title: 'Kickoff', b: 0, o: 0, clock: 300, boost: 33, cam: true }) }); await shot('04_kickoff_start'); log.push(dv + ' Kickoff Start: Safe ' + JSON.stringify(await safeCheck()))
  // 5 Countdown 3/2/1/Go!, dann Match
  mk('countdown'); for (const c of ['3', '2', '1', 'Go!']) { await K((x) => globalThis.__kfbKiesel.kickoff({ phase: 'play', count: x }), c); await page.waitForTimeout(800); if (c === '2') await shot('05_kickoff_countdown') }
  await K(() => globalThis.__kfbKiesel.kickoff({ count: null, b: 2, o: 1, clock: 221, boost: 64 })); mk('countdown_ende'); await shot('06_kickoff_match'); log.push(dv + ' Kickoff Match: Safe ' + JSON.stringify(await safeCheck()) + ' · ' + JSON.stringify(await rects()))
  await K(() => globalThis.__kfbKiesel.kickoff({ ev: 'goal', evTeam: 'blue', b: 3 })); await page.waitForTimeout(400); await shot('07_kickoff_goal'); await K(() => globalThis.__kfbKiesel.kickoff({ ev: null }))
  // 8 Kickoff Combat
  await K(() => globalThis.__kfbKiesel.kickoff({ combat: true, ev: null })); await shot('08_kickoff_combat'); log.push(dv + ' Kickoff Combat: Safe ' + JSON.stringify(await safeCheck()) + ' · Stamina ' + await sta())
  await K(() => globalThis.__kfbKiesel.kickoff(null)); mk('wechsel_ende'); await page.waitForTimeout(400)
  // 9 Gespräch (Safe Area), 10 Rucksack Seite 1 und gesperrte Seite, 11 Kayfab +20 slots, 12 Garage, 13 Perks
  await K(() => globalThis.__kfbKiesel.talk('michelle')); await page.waitForTimeout(2600); await shot('09_gespraech'); log.push(dv + ' Gespräch: Safe ' + JSON.stringify(await safeCheck()) + ' · por ' + JSON.stringify((await rects()).por) + ' text ' + JSON.stringify((await rects()).text)); await page.keyboard.press('Escape'); await page.waitForTimeout(300)
  await K(() => globalThis.__kfbKiesel.openChest()); await shot('10_rucksack'); await page.click('.kfbkiesel [data-k=bagWin] button:has-text("Items")'); await page.waitForTimeout(300); await page.click('.kfbkiesel [aria-label="Page 2 (locked)"]'); await shot('11_rucksack_gesperrt'); log.push(dv + ' Rucksack: ' + JSON.stringify(await K(() => document.querySelector('.kfbkiesel [data-k=bagWin]')?.innerText.split('\n').slice(0, 2).join(' | '))) + ' · Safe ' + JSON.stringify(await safeCheck()))
  await page.click('.kfbkiesel [data-k=bagSel] button:has-text("Open Kayfabrication")'); await page.waitForTimeout(400); await shot('12_kayfab_slots'); await page.keyboard.press('Escape'); await page.waitForTimeout(300)
  await K(() => globalThis.__kfbKiesel.openGarage()); await shot('13_garage'); log.push(dv + ' Garage: Safe ' + JSON.stringify(await safeCheck())); await page.keyboard.press('Escape'); await page.waitForTimeout(300)
  await K((L) => globalThis.__kfbKiesel.perks(L, () => {}), PERKS); await shot('14_perks'); await K(() => globalThis.__kfbKiesel.perks(null)); await page.waitForTimeout(300)
  // Bühne (J) gegen Rucksack/Kopf (Merge-Bericht)
  const R = await rects(); if (R.buehneJ) { const ov = (a, b) => a && b && a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1]; log.push(`${dv} Bühne (J) ${JSON.stringify(R.buehneJ)} · Rucksack ${JSON.stringify(R.bag)} überlappt=${ov(R.buehneJ, R.bag)} · Kopf ${JSON.stringify(R.head)} überlappt=${ov(R.buehneJ, R.head)}`) } else log.push(dv + ' Bühne (J): Knopf nicht im Bild (buehne-panel fehlt in diesem Hash)')
  log.push(dv + ' Konsolenfehler: ' + errs.length + (errs.length ? ' · ' + [...new Set(errs)].slice(0, 8).join(' || ') : ''))
  const vp = await page.video().path(); await ctx.close(); fs.renameSync(vp, out + '/video/raw_' + dv + '.webm')
}
await browser.close()
fs.writeFileSync(out + '/marks.json', JSON.stringify(marks, null, 1))
fs.writeFileSync(out + '/log.txt', log.join('\n') + '\n')
console.log(log.join('\n')); console.log(JSON.stringify(marks))
