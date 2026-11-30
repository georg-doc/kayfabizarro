const WT = process.env.HOME + '/kfb-ws0/mergecheck-wt'
const { chromium } = await import(WT + '/node_modules/playwright/index.mjs')
const D = process.argv[2]
const br = await chromium.launch({ channel: 'chromium' }); const p = await br.newPage({ viewport: { width: 1600, height: 1800 } })
await p.goto('file://' + D + '/karte.html')
for (const id of ['baum', 'wurzel']) await p.locator('#' + id).screenshot({ path: D + '/' + id + '.jpg', quality: 85 })
await br.close()
