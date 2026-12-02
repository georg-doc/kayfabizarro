// Beleg Rucksack-Zählung (02.12.): innerer Rucksack (HudR5f.addItem) voll bei 20 Plätzen (Waffen + Stapel), nicht bei 20 Items. Start mit SLICE1_HASH + debug.
import { chromium } from '/Users/georgv.westphalen/kfb-ws0/kfb-mvp/node_modules/playwright/index.mjs'
import fs from 'node:fs'
const [, , base, out, wt] = process.argv
const { SLICE1_HASH } = await import(wt + '/src/siteHash.js')
const hash = SLICE1_HASH + ',debug'
fs.mkdirSync(out, { recursive: true })
const log = ['Hash: SLICE1_HASH + ",debug"'], errs = []
const browser = await chromium.launch({ headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })
const page = await (await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 })).newPage()
page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 300)) })
page.on('response', (r) => { if (r.status() === 404) errs.push('404 ' + r.url().replace(base, '')) }); page.on('pageerror', (e) => errs.push('pageerror: ' + String(e).slice(0, 300)))
const K = (fn, ...a) => page.evaluate(fn, ...a)
await page.goto(base + '/' + hash, { waitUntil: 'domcontentloaded', timeout: 180000 })
await page.evaluate(() => localStorage.clear()); await page.reload({ waitUntil: 'domcontentloaded' })
await page.waitForFunction(() => window.__kfbReady === true && !document.querySelector('[data-ui="clay-curtain"]') && window.__kfbFluffKonto?.hud?.()?.addItem, null, { timeout: 300000, polling: 500 })
await page.waitForFunction(() => (window.__kfbFluffKonto.hud().weapons?.() || []).length >= 4, null, { timeout: 60000, polling: 500 }).catch(() => log.push('Hinweis: weniger als 4 Waffen geladen'))
await page.waitForTimeout(2000)
const r = await K(() => {
  const h = __kfbFluffKonto.hud(), S = ['tragic', 'comic', 'absurd', 'heroic', 'mystical', 'forbidden'], key = (x) => x.key ?? x.id
  const belegt = () => h.weapons().length + new Set(h.items().map(key)).size
  const lack = (s) => ({ id: 'paint_' + s, key: 'paint:' + s, n: 'Paint', k: 'Kayfabricated', icon: 'flask', paint: S.indexOf(s) })
  const o = { waffen: h.weapons().length, startItems: h.items().length }
  for (let i = 0; i < 10; i++) h.addItem(lack(S[i % 6]))
  o.nach10Glaesern = { items: h.items().length, belegt: belegt() }
  let ja = 0; for (let i = 0; i < 20; i++) if (h.addItem(lack(S[i % 6]))) ja++
  o.weitere20GlaeserInVorhandeneStapel = { angenommen: ja, dinge: h.weapons().length + h.items().length, belegt: belegt() }
  let neu = 0, abgelehntBei = null; for (let i = 0; i < 30; i++) { if (h.addItem({ id: 'fund_' + i, key: 'fund_' + i, n: 'Find ' + i, k: 'Find', icon: 'spark' })) neu++; else { abgelehntBei = belegt(); break } }
  o.neueStapelBisVoll = { angenommen: neu, abgelehntBeiBelegt: abgelehntBei, dinge: h.weapons().length + h.items().length }
  o.vorhandenerStapelBeiVoll = h.addItem(lack('heroic'))
  o.plaetzeLautSpielstand = __kfbFluffKonto.seiten() * 20
  o.addBackpackPage = __kfbFluffKonto.addBackpackPage()
  o.neuerStapelNachPlus20 = h.addItem({ id: 'fund_nach_seite', key: 'fund_nach_seite', n: 'Find', k: 'Find', icon: 'spark' })
  o.belegtEnde = belegt(); o.plaetzeEnde = __kfbFluffKonto.seiten() * 20
  return o
})
for (const [k, v] of Object.entries(r)) log.push(k + ' ' + JSON.stringify(v))
await K(() => __kfbFluffKonto.hud().openBag?.()); await page.waitForTimeout(800); await page.screenshot({ path: out + '/beleg_rucksack_zaehlung.png' })
log.push('Konsolenfehler ' + errs.length + (errs.length ? ': ' + JSON.stringify(errs.slice(0, 5)) : ''))
fs.writeFileSync(out + '/log.txt', log.join('\n') + '\n'); console.log(log.join('\n'))
await browser.close()
