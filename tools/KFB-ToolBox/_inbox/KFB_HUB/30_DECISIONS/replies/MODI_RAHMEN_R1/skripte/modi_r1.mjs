// MODI_RAHMEN_R1: echte Aufnahmen der Rahmen-Stufen (Laden, Start, Config, HUD, Rückweg, God-Mode) aus dem Stamm 02fd2bb3.
// Aufruf (cwd = Worktree): lockf -t 900 /tmp/kfb_gpu.lock node <dieses Skript> <out> <lauf>
// Läufe: slice (Georg-Sicht, ohne debug) · kiesel (hudkit=kiesel, debug clean: Welt, Settings, Kicker, Dungeon rein/raus) · intro (Puppentheater R7) · dev (debug, buehne=r1: Entwickler-Tafeln)
import { chromium } from '/Users/georgv.westphalen/kfb-ws0/mergecheck-wt/node_modules/playwright/index.mjs'
import { createServer } from '/Users/georgv.westphalen/kfb-ws0/mergecheck-wt/node_modules/vite/dist/node/index.js'
import fs from 'node:fs'; import path from 'node:path'
const [, , OUT, LAUF] = process.argv
fs.mkdirSync(OUT, { recursive: true })
const { SLICE1_HASH } = await import(path.resolve('src/siteHash.js'))
const ZEIT = 'hour=12,tagmin=100000,weather=klar'
const H = {
  slice: SLICE1_HASH + ',drivepanel=0',
  kiesel: SLICE1_HASH.replace('hudkit=clay', 'hudkit=kiesel') + ',dungeon=r4,debug,clean,drivepanel=0,' + ZEIT,
  intro: SLICE1_HASH + ',intro=r1,drivepanel=0',
  dev: SLICE1_HASH.replace('hudkit=clay', 'hudkit=kiesel') + ',buehne=r1,dungeon=r4,debug,' + ZEIT,
}[LAUF]
const log = [], T = {}
const v = await createServer({ configFile: path.resolve('vite.config.js'), logLevel: 'error', server: { port: 0, host: '127.0.0.1' } }); await v.listen()
const base = `http://127.0.0.1:${v.httpServer.address().port}/`
const browser = await chromium.launch({ headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })
const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 })
const page = await ctx.newPage(), errs = []
page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 200)) })
page.on('pageerror', (e) => errs.push('pageerror: ' + String(e).slice(0, 200)))
const K = (fn, a) => page.evaluate(fn, a), wait = (ms) => page.waitForTimeout(ms)
const vorhang = () => K(() => !!document.querySelector('[data-ui="clay-curtain"],[data-ui="puppentheater"],#kfb-prestage,.kfb-start'))
const bereit = () => K(() => window.__kfbReady === true)
const shot = async (n) => { await page.screenshot({ path: `${OUT}/${LAUF}_${n}.jpg`, type: 'jpeg', quality: 82 }); log.push(`${LAUF}_${n}`) }
const t0 = Date.now()
await page.goto(base + H, { waitUntil: 'domcontentloaded', timeout: 180000 })
// (a) Laden: alle 3 s ein Bild, bis Spiel bereit und Vorhang weg
let i = 0, tReady = null, tFrei = null
while (Date.now() - t0 < 240000) {
  const r = await bereit().catch(() => false), c = await vorhang().catch(() => true)
  if (r && tReady == null) tReady = (Date.now() - t0) / 1000
  if (r && !c) { tFrei = (Date.now() - t0) / 1000; break }
  if (i < 12 && (Date.now() - t0) > i * 3000) { await shot(`a_laden_${String(i).padStart(2, '0')}_${Math.round((Date.now() - t0) / 1000)}s`); i++ }
  await wait(400)
}
T.bereit_s = tReady; T.vorhangWeg_s = tFrei
log.push(`bereit ${tReady}s · Vorhang weg ${tFrei}s (Entwicklungsserver, warm nach erstem Lauf)`)
await wait(5000); await shot('d_hud_welt')
const dom = (sel) => K((sel) => [...document.querySelectorAll(sel)].map((e) => (e.getAttribute('aria-label') || e.textContent || '').trim().slice(0, 40)).filter(Boolean), sel)
if (LAUF === 'slice') {
  // Georg-Sicht: Esc und Settings-Zahnrad, wie das Spiel sie zeigt
  await page.keyboard.press('Escape'); await wait(1200); await shot('c_esc')
  log.push('Knöpfe nach Esc: ' + JSON.stringify((await dom('button')).slice(0, 40)))
  await page.keyboard.press('Escape'); await wait(600)
}
if (LAUF === 'kiesel' || LAUF === 'dev') {
  await K(() => globalThis.__kfbKiesel?.openSettings?.()); await wait(800); await shot('c_settings')
  log.push('Settings-Reiter: ' + JSON.stringify(await dom('.kfbkiesel .kzh-tab')))
  const tabs = await K(() => [...document.querySelectorAll('.kfbkiesel .kzh-tab')].length)
  for (let k = 0; k < tabs; k++) { await K((k) => document.querySelectorAll('.kfbkiesel .kzh-tab')[k]?.click(), k); await wait(500); const nm = (await dom('.kfbkiesel .kzh-tab'))[k] || k; await shot(`c_settings_${String(k + 1).padStart(2, '0')}_${String(nm).replace(/\W+/g, '')}`); log.push(`Settings ${nm}: ` + JSON.stringify((await dom('.kfbkiesel label, .kfbkiesel [role=switch], .kfbkiesel button')).slice(0, 50))) }
  await page.keyboard.press('Escape'); await wait(300); await K(() => globalThis.__kfbKiesel?.closeLayer?.()); await wait(400)
}
if (LAUF === 'dev') {
  await shot('g_dev_welt')   // drivepanel + Entwicklertexte
  await page.keyboard.press('KeyJ'); await wait(900); await shot('g_buehnepanel_j')
  log.push('Bühnen-Panel: ' + JSON.stringify((await dom('[data-ui*=buehne] button, [class*=buehne] button')).slice(0, 40)))
  await page.keyboard.press('KeyJ'); await wait(400)
  const sp = await K(() => globalThis.__kfbSprung?.liste?.().map((z) => z.id + (z.sichtbar === 'debug' ? '*' : '')) ?? null)
  log.push('Sprungziele (' + (sp?.length ?? 0) + '): ' + JSON.stringify(sp?.filter((s) => !s.startsWith('szene:') && !s.startsWith('diorama:'))) + ' + Szenen ' + (sp?.filter((s) => s.startsWith('szene:')).length) + ' + Dioramen ' + (sp?.filter((s) => s.startsWith('diorama:')).length))
  const exp = await K(() => Object.keys(globalThis).filter((k) => k.startsWith('__kfb')).sort())
  log.push('window.__kfb* (' + exp.length + '): ' + exp.join(' '))
}
if (LAUF === 'kiesel') {
  // Kicker: Sprung zur Kicker-Bühne (Übergang = Teleport), HUD dort, kein eigenes Start-/Config-Menü
  const t1 = Date.now(); await K(() => globalThis.__kfbSprung?.springe('buehne:kicker'))
  for (let k = 0; k < 6; k++) { await wait(1500); await shot(`kicker_a_${k}`) }
  log.push('Kicker Sprung bis Bild 6: ' + (Date.now() - t1) / 1000 + ' s')
  await wait(4000); await shot('kicker_d_hud')
  await K(() => globalThis.__kfbKiesel.kickoff({ phase: 'lobby', title: 'Kickoff', b: 0, o: 0, clock: 300, boost: 33, cam: true })); await wait(600); await shot('kickoff_b_lobby_platzhalter')
  await K(() => globalThis.__kfbKiesel.kickoff(null)); await wait(400)
  // Dungeon R4: Luke → Portal → Raum → Zurück zur Luke
  await K(() => globalThis.__kfbSprung?.springe('dungeon:luke')); await wait(9000); await shot('dungeon_a0_luke')
  log.push('Dungeon vorher: ' + JSON.stringify(await K(() => globalThis.__kfbDungeonR4?.dungeonInfo?.() ?? null))?.slice(0, 240))
  const t2 = Date.now(); const ok = await K(() => globalThis.__kfbDungeonR4?.dungeonBetreten?.())
  for (let k = 0; k < 8; k++) { await wait(700); await shot(`dungeon_a${k + 1}_rein`) }
  let tin = null; for (let k = 0; k < 60; k++) { const inf = await K(() => globalThis.__kfbDungeonR4?.dungeonInfo?.()); if (inf?.inside && !inf?.portalBusy) { tin = (Date.now() - t2) / 1000; break } await wait(250) }
  log.push(`Dungeon betreten ok=${ok}, drin nach ${tin} s`)
  await wait(2500); await shot('dungeon_d_hud_drin')
  await K(() => globalThis.__kfbKiesel.mode('dungeon')); await wait(500); await shot('dungeon_d_hud_modus_dungeon'); await K(() => globalThis.__kfbKiesel.mode(null)); await wait(300)
  const t3 = Date.now(); const ok2 = await K(() => globalThis.__kfbDungeonR4?.dungeonZurueck?.())
  for (let k = 0; k < 8; k++) { await wait(700); await shot(`dungeon_e${k + 1}_raus`) }
  let tout = null; for (let k = 0; k < 60; k++) { const inf = await K(() => globalThis.__kfbDungeonR4?.dungeonInfo?.()); if (inf && !inf.inside && !inf.portalBusy) { tout = (Date.now() - t3) / 1000; break } await wait(250) }
  log.push(`Dungeon zurück ok=${ok2}, draußen nach ${tout} s`); T.dungeon_rein_s = tin; T.dungeon_raus_s = tout
  await wait(2000); await shot('dungeon_e9_welt')
}
log.push('Konsolenfehler: ' + errs.length + (errs.length ? ' · ' + [...new Set(errs)].slice(0, 6).join(' || ') : ''))
await browser.close(); await v.close()
fs.writeFileSync(`${OUT}/${LAUF}_log.txt`, log.join('\n') + '\n' + JSON.stringify(T) + '\n')
console.log(log.join('\n')); console.log(JSON.stringify(T))
