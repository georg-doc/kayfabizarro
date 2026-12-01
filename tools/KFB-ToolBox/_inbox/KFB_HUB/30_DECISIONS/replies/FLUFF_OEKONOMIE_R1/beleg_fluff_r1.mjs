// Beleg Fluff-Ökonomie R1: Kiesel-HUD im echten Spiel, 2× Paint und „+20 slots“, dann Neuladen – Fluff je Sorte, Flaschen und Seiten bleiben.
import { chromium } from '/Users/georgv.westphalen/kfb-ws0/kfb-mvp/node_modules/playwright/index.mjs'
import fs from 'node:fs'
const [, , base, out] = process.argv
const hash = '#m1,harvest,look=terrain3,world=endless,hud=v6,hudkit=kiesel,debug,drivepanel=0'
fs.mkdirSync(out, { recursive: true })
const log = [], errs = []
const browser = await chromium.launch({ headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })
const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 })
const page = await ctx.newPage()
page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 300)) })
page.on('pageerror', (e) => errs.push('pageerror: ' + String(e).slice(0, 300)))
const K = (fn, ...a) => page.evaluate(fn, ...a)
const ready = async () => { await page.waitForFunction(() => window.__kfbReady === true && !document.querySelector('[data-ui="clay-curtain"]') && globalThis.__kfbKiesel && getComputedStyle(document.querySelector('.kfbkiesel') || document.body).opacity === '1', null, { timeout: 300000, polling: 500 }); await page.waitForTimeout(3000) }
const fl = () => K(() => [...document.querySelectorAll('.kfbkiesel [data-fl]')].map((e) => e.textContent).join(','))
const saved = () => K(() => { const s = JSON.parse(localStorage.getItem('kfb.save') || 'null'), p = JSON.parse(localStorage.getItem('kfb.spielstand') || 'null'); const r = p?.profile?.[p.aktiv]?.teile?.rucksack; return { fluff: s?.fluff, total: s?.fluffTotal, seiten: r?.seiten, items: r?.items?.map((i) => i.key) } })
const shot = async (n) => { await page.waitForTimeout(400); await page.screenshot({ path: `${out}/${n}.png` }); log.push('Bild ' + n) }
await page.goto(base + '/' + hash, { waitUntil: 'domcontentloaded', timeout: 180000 }); await ready()
log.push('Start Fluff ' + await fl() + ' · gespeichert ' + JSON.stringify(await saved()))
await K(() => { for (const [kind, n] of [['heroic', 14], ['tragic', 3], ['comic', 3], ['mystical', 3], ['forbidden', 3]]) window.dispatchEvent(new CustomEvent('kfb:fluff-gutschrift', { detail: { kind, n } })) }); await page.waitForTimeout(1500)
log.push('Nach Gutschrift ' + await fl() + ' · gespeichert ' + JSON.stringify(await saved()))
await page.click('.kfbkiesel [aria-label="Fluff and Kayfabrication"]'); await page.waitForTimeout(300)
await page.click('.kfbkiesel [data-k=fluffPanel] button:has-text("Kayfabrication")'); await page.waitForTimeout(300)
for (let r = 0; r < 2; r++) { await page.click('.kfbkiesel button:has-text("Fill from recipe")'); await page.waitForTimeout(250); await page.click('.kfbkiesel [data-k=kfRes] button'); await page.waitForTimeout(1800); if (r === 0) { await page.click('.kfbkiesel [data-k=kfRes] button:has-text("Make another")'); await page.waitForTimeout(200) } }
await page.waitForTimeout(500)
log.push('Nach 2× Paint ' + await fl() + ' · gespeichert ' + JSON.stringify(await saved()))
// Rezept „+20 slots“: in game/integration-r2 hat das Kiesel-HUD erst R2 (nur Paint); Ablauf wie Kiesel R3: host.addBackpackPage(), dann Abbuchung je Sorte
log.push('Kosten Seite 2 ' + JSON.stringify(await K(() => __kfbFluffKonto.host.kosten('backpack_page'))) + ' · kann ' + await K(() => __kfbFluffKonto.host.kann('backpack_page')))
log.push('addBackpackPage ' + await K(() => { const ok = __kfbFluffKonto.addBackpackPage(); if (ok) __kfbFluffKonto.host.kosten('backpack_page', { seiten: 1 }).forEach((n, i) => n && __kfbFluffKonto.host.spend(['tragic', 'comic', 'absurd', 'heroic', 'mystical', 'forbidden'][i], n)); return ok + ' · Seiten ' + __kfbFluffKonto.seiten() }))
await page.waitForTimeout(500)
log.push('Nach +20 slots gespeichert ' + JSON.stringify(await saved()))
await page.waitForTimeout(800)
await page.click('.kfbkiesel button:has-text("Open backpack")').catch(() => {}); await page.waitForTimeout(600); await shot('02_vor_neuladen_rucksack')
log.push('Vor Neuladen gespeichert ' + JSON.stringify(await saved()))
await page.reload({ waitUntil: 'domcontentloaded' }); await ready()
log.push('Nach Neuladen Fluff ' + await fl() + ' · gespeichert ' + JSON.stringify(await saved()))
log.push('Rucksack im Spiel nach Neuladen ' + JSON.stringify(await K(() => (__kfbFluffKonto.items() || []).map((i) => i.key))) + ' · Seiten ' + await K(() => __kfbFluffKonto.seiten()) + ' · Kosten nächste Seite ' + JSON.stringify(await K(() => __kfbFluffKonto.host.kosten('backpack_page'))))
await page.click('.kfbkiesel [aria-label="Backpack"]').catch(() => {}); await page.waitForTimeout(800); await shot('03_nach_neuladen_rucksack')
log.push('Stapel nach Neuladen ' + JSON.stringify(await K(() => [...document.querySelectorAll('.kfbkiesel [data-k=stack]')].map((e) => e.textContent))))
log.push('Konsolenfehler ' + errs.length + (errs.length ? ': ' + JSON.stringify(errs.slice(0, 5)) : ''))
fs.writeFileSync(out + '/log.txt', log.join('\n') + '\n'); console.log(log.join('\n'))
await browser.close()
