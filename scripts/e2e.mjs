// Tests navigateur sur le site construit : `npm run build`, `npm run preview`, puis `npm run test:e2e`.
import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import AxeBuilder from '@axe-core/playwright'

const URL = process.env.SITE_URL ?? 'http://localhost:4173/Portfolio/'
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL ?? 'chrome' })
try {
  for (const [width, height] of [[360, 740], [768, 1024], [1440, 900]]) {
    const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' })
    const page = await context.newPage()
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    await page.goto(`${URL}?static`, { waitUntil: 'load' })
    await page.getByRole('heading', { level: 1 }).waitFor()
    assert.ok(await page.getByText('Avril à juillet 2027', { exact: true }).isVisible(), 'stage visible')
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0, `débordement à ${width}px`)

    // axe : la page, puis chaque fenêtre (les logos tiers et les pastiches sont inclus).
    const check = async (label) => {
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze()
      assert.deepEqual(violations.map((v) => `${v.id}: ${v.nodes[0].target}`), [], `${label} à ${width}px`)
    }
    await check('page')

    const card = page.getByRole('button', { name: /Lire l’étude de cas\s+Kaiju/ })
    await card.click()
    await page.getByRole('dialog').getByText('Points techniques').waitFor()
    await check('étude de cas')
    await page.keyboard.press('Escape')
    await page.getByRole('dialog').waitFor({ state: 'detached' })

    const games = page.getByRole('button', { name: /Jeux vidéo/ })
    await games.click()
    for (let i = 0; i < 30; i++) await page.keyboard.press('Tab')
    assert.ok(await page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]')), 'focus gardé dans la fenêtre')
    await page.keyboard.press('Escape')
    assert.ok(await games.evaluate((el) => el === document.activeElement), 'focus rendu')

    assert.deepEqual(errors, [], 'erreurs JavaScript')
    console.log(`ok ${width}×${height}`)
    await context.close()
  }
} finally {
  await browser.close()
}
