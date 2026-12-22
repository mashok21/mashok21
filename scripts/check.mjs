import { chromium } from 'playwright'
import AxeBuilder from '@axe-core/playwright'
import { routeMeta } from '../src/routeMeta.js'
import { models } from '../src/data/models.js'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const host = process.env.CHECK_URL || 'http://localhost:4193'
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'msedge' })
fs.mkdirSync('.qa', { recursive: true })
const issues = new Set()
for (const width of [1360, 390, 320]) {
  const context = await browser.newContext({
    viewport: { width, height: 850 },
    colorScheme: width === 320 ? 'dark' : 'light',
  })
  const page = await context.newPage()
  page.on('pageerror', (e) => issues.add(e.message))
  page.on('response', (res) => {
    if (res.url().startsWith(host) && res.status() >= 400 && !res.url().includes('_vercel'))
      issues.add(res.url())
  })
  for (const path of Object.keys(routeMeta)) {
    await page.goto(host + path, { waitUntil: 'domcontentloaded' })
    await page.waitForSelector('html.js', { timeout: 5000 })
    await page.evaluate(() => document.fonts.ready)
    const result = await page.evaluate(() => [
      document.documentElement.scrollWidth,
      document.querySelectorAll('h1').length,
      document.querySelector('link[rel=canonical]')?.href,
      Array.from(document.querySelectorAll('a[href^="/"]')).map((a) => a.getAttribute('href')),
    ])
    if (result[0] > width + 1 || result[1] !== 1 || result[2] !== 'https://mashok21.com' + path)
      issues.add(path + ' ' + width + ' ' + result.slice(0, 3))
    for (const href of result[3]) {
      const url = href.split('#')[0]
      if (!routeMeta[url] && !fs.existsSync('dist' + url))
        issues.add('Dead link ' + path + ' -> ' + href)
    }
    if (['/', '/lab', '/research', '/teaching'].includes(path))
      await page.screenshot({ path: '.qa/' + (path.slice(1) || 'index') + width + '.jpg', quality: 83 })
    if (width === 390 && path === '/') {
      await page.click('#menu')
      assert(await page.isVisible('nav a[href="/research"]'))
      await page.keyboard.press('Escape')
      assert(!(await page.isVisible('nav a[href="/research"]')))
    }
    if (path === '/lab')
      for (const m of models) {
        const range = page.locator('#' + m.key + '-value')
        await range.press('End')
        assert.equal(await range.inputValue(), String(m.max))
        assert.equal(await page.locator('#' + m.key + ' tbody tr').count(), m.n + 1)
      }
    if (width === 1360 || (width === 320 && ['/', '/lab', '/research'].includes(path))) {
      const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
      for (const v of audit.violations)
        issues.add(path + ' ' + v.id + ' ' + v.nodes[0].target.join(' '))
    }
  }
  await context.close()
  console.log(width, [...issues])
}
await browser.close()
assert.equal(issues.size, 0)
