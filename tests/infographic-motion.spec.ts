import { expect, test } from '@playwright/test'
import type { Locator, Page } from '@playwright/test'

async function seek(page: Page, slide: number, time: number) {
  await page.goto('/?at=' + time + '#slide-' + slide)
  await expect(page.locator('[data-slide="' + slide + '"]')).toBeVisible()
}

async function opacity(element: Locator) {
  return element.evaluate((node) => Number.parseFloat(getComputedStyle(node).opacity))
}

async function drawnFraction(element: Locator) {
  return element.evaluate((node) => Number.parseFloat(node.getAttribute('stroke-dasharray') ?? 'NaN'))
}

test('workflow timeline moves the aircraft, then reveals fuel, contours and population', async ({ page }) => {
  const aircraft = page.locator('[data-object="departure-aircraft"]')
  const climb = page.locator('[data-line="departure-climb"]')
  const fuel = page.locator('[data-cue="fuel"]')
  const noise = page.locator('[data-effect="noise"]')
  const residents = page.locator('[data-effect="residents"]')

  await seek(page, 7, 650)
  const earlyAircraft = await aircraft.boundingBox()
  expect(earlyAircraft).not.toBeNull()
  expect(await drawnFraction(climb)).toBeCloseTo((650 - 480) / (1880 - 480), 3)
  expect(await opacity(fuel)).toBe(0)
  expect(await opacity(noise)).toBe(0)
  expect(await opacity(residents)).toBe(0)

  await seek(page, 7, 2060)
  const aircraftAfterClimb = await aircraft.boundingBox()
  expect(aircraftAfterClimb!.x).toBeGreaterThan(earlyAircraft!.x + 400)
  expect(aircraftAfterClimb!.y).toBeLessThan(earlyAircraft!.y - 230)
  expect(await drawnFraction(climb)).toBe(1)
  expect(await opacity(fuel)).toBe(1)
  expect(await opacity(noise)).toBe(0)
  expect(await opacity(residents)).toBe(0)

  await seek(page, 7, 2620)
  expect(await opacity(noise)).toBeGreaterThan(0.5)
  expect(await opacity(residents)).toBe(0)

  await seek(page, 7, 3300)
  expect(await opacity(noise)).toBe(1)
  expect(await opacity(residents)).toBe(1)
})

test('Map 2 stays in place while the source callouts appear in order', async ({ page }) => {
  const map = page.locator('.case-map-frame img')
  const route = page.locator('[data-cue="route"]')
  const climb = page.locator('[data-cue="climb-outputs"]')
  const neighbourhood = page.locator('[data-cue="south-abhur"]')
  const exposure = page.locator('[data-cue="exposure"]')

  await seek(page, 9, 480)
  const originalBounds = await map.boundingBox()
  expect(originalBounds).not.toBeNull()
  expect(await opacity(route)).toBe(1)
  expect(await opacity(climb)).toBe(0)
  expect(await opacity(neighbourhood)).toBe(0)

  await seek(page, 9, 1450)
  expect(await map.boundingBox()).toEqual(originalBounds)
  expect(await opacity(climb)).toBe(1)
  expect(await opacity(neighbourhood)).toBe(1)
  expect(await opacity(exposure)).toBe(0)

  await seek(page, 9, 2040)
  expect(await opacity(exposure)).toBe(1)
  expect(await map.boundingBox()).toEqual(originalBounds)
  await page.setViewportSize({ width: 1280, height: 720 })
  await page.getByRole('link', { name: 'Open Map 2' }).click({ trial: true })
})

test('comparison bars retain their numeric proportions and the common route draws before its branches', async ({ page }) => {
  const common = page.locator('[data-line="shared-segment"]')
  const branches = page.locator('[data-line="route-branch"]')
  const cap = page.locator('[data-line="altitude-limited-climb"]')

  await seek(page, 10, 1120)
  expect(await drawnFraction(common)).toBeGreaterThan(0.5)
  expect(await drawnFraction(common)).toBeLessThan(1)
  expect(await drawnFraction(branches.first())).toBe(0)
  expect(await drawnFraction(cap)).toBe(0)

  await seek(page, 10, 1520)
  expect(await drawnFraction(common)).toBe(1)
  expect(await drawnFraction(branches.first())).toBeGreaterThan(0)
  expect(await drawnFraction(branches.last())).toBe(0)

  await seek(page, 10, 2860)
  await expect(branches).toHaveCount(8)
  for (const branch of await branches.all()) expect(await drawnFraction(branch)).toBe(1)
  expect(await drawnFraction(cap)).toBe(1)
  const getBarScales = (metric: string) => page.locator('[data-bar="' + metric + '"]').evaluateAll((nodes) =>
    nodes.map((node) => new DOMMatrix(getComputedStyle(node).transform).a),
  )
  const [a320Fuel, b77wFuel] = await getBarScales('fuel')
  const [a320Exposure, b77wExposure] = await getBarScales('residents')
  expect(a320Fuel).toBeCloseTo(643 / 2673, 5)
  expect(b77wFuel).toBe(1)
  expect(a320Exposure).toBeCloseTo(39000 / 104000, 5)
  expect(b77wExposure).toBe(1)
})

test('the live workflow plays once on entry and settles on the full diagram', async ({ page }) => {
  await page.goto('/#slide-7')
  const residents = page.locator('[data-effect="residents"]')
  await expect(residents).toHaveCSS('opacity', '0')
  await expect(residents).toHaveCSS('opacity', '1', { timeout: 6000 })
  expect(await drawnFraction(page.locator('[data-line="departure-climb"]'))).toBe(1)
})
