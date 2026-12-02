// Almanach am Handy quer: früh (Kartenrücken) und nach dem Kartenbild. Aufruf: node alm_beleg.mjs <out>
import { chromium } from '/Users/georgv.westphalen/kfb-ws0/kfb-mvp/node_modules/playwright/index.mjs'
import fs from 'node:fs'
const [, , OUT] = process.argv; fs.mkdirSync(OUT, { recursive: true })
const url = fs.readFileSync(new URL('../url_lage.txt', import.meta.url), 'utf8').trim()
const b = await chromium.launch({ headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })
const UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36'
const ctx = await b.newContext({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: UA })
const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e).slice(0, 200)))
await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 180000 })
await p.waitForFunction(() => window.__kfbReady === true && !document.querySelector('[data-ui="clay-curtain"]') && globalThis.__kfbKiesel, null, { timeout: 400000, polling: 200 })
await p.addStyleTag({ content: '[data-ui="buehne-panel-knopf"]{display:none!important}' })
const st = () => p.evaluate(() => [...document.querySelectorAll('.kfbkiesel [data-k=alm] img')].map((i) => (i.getAttribute('src') || '').slice(0, 22)))
await p.waitForTimeout(1500); console.log('frueh', JSON.stringify(await st())); await p.screenshot({ path: OUT + '/almanach_frueh.png' })
await p.waitForFunction(() => [...document.querySelectorAll('.kfbkiesel [data-k=alm] img')].some((i) => (i.getAttribute('src') || '').startsWith('data:')), null, { timeout: 120000, polling: 200 })
await p.waitForTimeout(1500); console.log('spaet', JSON.stringify(await st())); await p.screenshot({ path: OUT + '/handy_quer_almanach.png' })
console.log('fehler', errs.length, errs.join(' | '))
await b.close()
