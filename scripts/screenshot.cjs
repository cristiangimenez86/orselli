const { chromium } = require('playwright')
const path = require('path')

;(async () => {
  const browser = await chromium.launch()
  const context = await browser.newContext({
    viewport: { width: 1448, height: 1086 },
    deviceScaleFactor: 1,
  })
  const page = await context.newPage()
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(500)
  const out = path.join(__dirname, '..', 'public', 'assets', '_screenshot.png')
  await page.screenshot({ path: out, fullPage: false })
  console.log('saved', out)
  await browser.close()
})().catch((e) => {
  console.error(e)
  process.exit(1)
})
