import { expect, test } from '@playwright/test'
import { mkdir } from 'node:fs/promises'

const benchmarks = [
  [1, 'cover', 'MASAR'],
  [2, 'problem', 'The problem'],
  [3, 'departure-impact', 'Why departure routes matter'],
  [4, 'glossary', 'The terms we need'],
  ['4A', 'data-sources', 'The data behind MASAR'],
  [5, 'idea', 'The idea'],
  [6, 'what-if', 'A what-if calculator for departure routes'],
  [7, 'workflow', 'How the calculator works'],
  [8, 'build', 'What we built'],
  [9, 'case-study', 'The calculator today'],
  [10, 'findings', 'What the calculator taught us'],
  [17, 'links', 'Explore the project'],
  [18, 'commitment', 'SANS Commitment to Sustainability'],
] as const

test.describe('1920 × 1080 presentation screenshots', () => {
  test.use({ reducedMotion: 'reduce' })

  for (const [number, name, heading] of benchmarks) {
    test('slide ' + number, async ({ page }) => {
      await page.goto('/#slide-' + number)
      await expect(page.getByRole('heading', { name: new RegExp(heading), level: 1 })).toBeVisible()
      await page.evaluate(async () => {
        await document.fonts.ready
        await Promise.all(Array.from(document.images, (image) => image.decode()))
        await Promise.all(Array.from(document.querySelectorAll('svg image[href]'), (element) => {
          const image = new Image()
          image.src = element.getAttribute('href')!
          return image.decode()
        }))
      })

      const frame = page.locator('.slide-frame')
      expect(await frame.boundingBox()).toEqual({ x: 0, y: 0, width: 1920, height: 1080 })
      const clippedBlocks = await page.locator('.slide').evaluate((slide) => {
        return [...slide.querySelectorAll('h1,h2,h3,p,figure,dl,table,blockquote')].filter((element) => {
          if (element.classList.contains('sr-only')) return false
          const bounds = element.getBoundingClientRect()
          return bounds.top < 0 || bounds.left < 0 || bounds.right > 1920.5 || bounds.bottom > 1080.5
        }).map((element) => element.textContent)
      })
      expect(clippedBlocks).toEqual([])
      if (number === '4A') {
        const sources = page.getByRole('list', { name: 'MASAR data layers A1 to A6' })
        await expect(sources.getByRole('listitem')).toHaveCount(6)
        await expect(sources.locator('.data-layer-code')).toHaveText(['A1', 'A2', 'A3', 'A4', 'A5', 'A6'])
        await expect(sources.getByRole('link')).toHaveCount(6)
        await expect(sources.locator('.data-source-logos img')).toHaveCount(7)
        await expect(page.locator('.data-scenario-note')).toContainText('48 what-if scenarios')
        await expect(page.locator('.data-scenario-note')).toContainText('A2 tracks and A4 weather')
      }
      if (number === 7) {
        await expect(page.locator('.workflow-callouts .stage-source')).toHaveText([
          'Map 2', 'eAIP data', 'OpenAP', 'ECAC Doc 29', 'WorldPop',
        ])
        await expect(page.locator('.workflow-factor')).toContainText('3.16')
        await expect(page.locator('[data-effect="residents"]')).toHaveCSS('opacity', '1')
        await expect(page.locator('[data-line="departure-climb"]')).toHaveCSS('stroke', 'rgb(8, 126, 145)')
      }
      if (number === 9) {
        await expect(page.locator('.case-inventory strong')).toHaveText('48')
        await expect(page.locator('.case-route-label')).toContainText('34C → ISLAM 2W · A320')
        await expect(page.locator('.case-map-frame img')).toHaveAttribute('src', /source-map-2\.webp$/)
        await expect(page.locator('.case-climb-metrics dd')).toHaveText(['643 kg', '2,033 kg'])
        await expect(page.locator('.case-ground-metric .case-ground-number')).toHaveText('70 dB')
        await expect(page.locator('.case-population-metric .case-ground-number')).toHaveText('≈39,000')
        await expect(page.locator('.case-evidence-footer')).toContainText('6.4 t fuel and 20 t CO₂')
      }
      if (number === 10) {
        await expect(page.locator('.aircraft-value p')).toHaveText(['643 kg', '≈39,000', '2,673 kg', '≈104,000'])
        await expect(page.locator('.cap-values dd')).toHaveText(['643 kg', '1,229 kg'])
        await expect(page.locator('[data-branch]')).toHaveCount(8)
        await expect(page.locator('[data-line="shared-segment"]')).toHaveCSS('stroke', 'rgb(85, 226, 223)')
        await expect(page.locator('.aircraft-evidence')).toContainText('1 October 2026')
        await expect(page.locator('.findings-evidence-footer')).toContainText('80% of maximum aircraft mass, no wind')
      }
      await mkdir('screenshots', { recursive: true })
      await frame.screenshot({
        path: 'screenshots/slide-' + String(number).padStart(2, '0') + '-' + name + '.png',
        animations: 'disabled',
        style: '.presentation-nav { visibility: hidden !important; }',
      })
    })
  }
})

test('keyboard, navigation buttons, browser history, fullscreen and viewport fit', async ({ page }) => {
  const currentSlide = (number: number | string) => page.locator('[data-slide="' + number + '"]')
  await page.goto('/')
  await expect(currentSlide(1)).toBeVisible()
  await expect(page.getByRole('button', { name: 'Previous slide' })).toBeDisabled()

  await page.keyboard.press('ArrowRight')
  await expect(currentSlide(2)).toBeVisible()
  await expect(page).toHaveURL(/#slide-2$/)
  await page.getByRole('button', { name: 'Next slide' }).click()
  await expect(currentSlide(3)).toBeVisible()

  await page.goBack()
  await expect(currentSlide(2)).toBeVisible()
  await page.keyboard.press('Home')
  await expect(currentSlide(1)).toBeVisible()
  await page.goto('/#slide-4')
  await expect(currentSlide(4)).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(currentSlide('4A')).toBeVisible()
  await expect(page).toHaveURL(/#slide-4A$/)
  await page.keyboard.press('ArrowRight')
  await expect(currentSlide(5)).toBeVisible()
  await page.goto('/#slide-10')
  await expect(currentSlide(10)).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(currentSlide(17)).toBeVisible()
  await expect(page).toHaveURL(/#slide-17$/)
  await page.keyboard.press('End')
  await expect(currentSlide(18)).toBeVisible()
  await expect(page.getByRole('button', { name: 'Next slide' })).toBeDisabled()
  await page.keyboard.press('ArrowRight')
  await expect(currentSlide(18)).toBeVisible()
  await page.keyboard.press('PageUp')
  await expect(currentSlide(17)).toBeVisible()
  await expect(page.getByRole('link', { name: 'Open Masar Copilot' })).toHaveAttribute('href', /map2-copilot\/$/)
  await expect(page.getByRole('link', { name: 'Open the Map 2 demo' })).toHaveAttribute('href', /map-2\/$/)

  await page.keyboard.press('f')
  await expect(page.getByRole('button', { name: 'Exit fullscreen' })).toBeVisible()
  await page.getByRole('button', { name: 'Exit fullscreen' }).click()
  await expect(page.getByRole('button', { name: 'Enter fullscreen' })).toBeVisible()

  await page.setViewportSize({ width: 1200, height: 850 })
  await expect.poll(async () => await page.locator('.slide-frame').boundingBox()).toEqual({
    x: 0, y: 87.5, width: 1200, height: 675,
  })
})
