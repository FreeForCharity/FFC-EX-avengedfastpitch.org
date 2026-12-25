import { test, expect } from '@playwright/test'

// What the WordPress server used to do and the copy now does by itself.

test('search lists matching pages', async ({ page }) => {
  await page.goto('/search/?s=coach')
  await expect(page.locator('#ffc-results article').first()).toBeVisible()
  await expect(page.locator('#ffc-results article a').first()).toHaveAttribute('href', /^\.\.\//)
})

test('search says so when nothing matches', async ({ page }) => {
  await page.goto('/search/?s=zzqqxx')
  await expect(page.locator('#ffc-results')).toContainText('No Results Found')
})

test('an unknown address leads back home', async ({ page }) => {
  await page.goto('/404.html')
  await expect(page.locator('#main-content a').first()).toBeVisible()
  await expect(page.locator('#ffc-standard-footer')).toHaveCount(1)
})

test('an unknown deep address keeps its styling', async ({ page }) => {
  await page.goto('/no/such/page/')
  await expect(page.locator('#ffc-standard-footer')).toHaveCSS(
    'background-color',
    'rgb(255, 255, 255)'
  )
  const relative = await page.evaluate(() =>
    [...document.querySelectorAll('[href],[src]')]
      .map((el) => el.getAttribute('href') ?? el.getAttribute('src') ?? '')
      .filter((address) => address.startsWith('.'))
  )
  expect(relative).toEqual([])
})

test('added pages show their text on white', async ({ page }) => {
  for (const path of ['/privacy-policy/', '/team-login/']) {
    await page.goto(path)
    await expect(page.locator('#ffc-policy-content')).toHaveCSS(
      'background-color',
      'rgb(255, 255, 255)'
    )
  }
})

test('the saved schedule shows until a GameChanger widget is set', async ({ page }) => {
  await page.route('**/ffc-schedule.js', async (route) => {
    const response = await route.fetch()
    const body = (await response.text()).replace(/var widgetId = '[^']*'/, "var widgetId = ''")
    await route.fulfill({ response, body })
  })
  for (const path of ['/', '/schedule/']) {
    await page.goto(path)
    await expect(page.locator('.avs-calendar')).toBeVisible()
    await expect(page.locator('#ffc-live-schedule')).toHaveCount(0)
  }
})

test('a GameChanger widget replaces the saved schedule, and falls back to it', async ({ page }) => {
  let reachable = true
  await page.route('**/ffc-schedule.js', async (route) => {
    const response = await route.fetch()
    const body = (await response.text()).replace(
      /var widgetId = '[^']*'/,
      "var widgetId = 'test-id'"
    )
    await route.fulfill({ response, body })
  })
  await page.route('https://widgets.gc.com/**', (route) =>
    reachable
      ? route.fulfill({
          contentType: 'text/javascript',
          body: 'window.GC={scoreboard:{init:function(o){document.querySelector(o.target).textContent="live "+o.widgetId}}}',
        })
      : route.abort()
  )
  for (const path of ['/', '/schedule/']) {
    reachable = true
    await page.goto(path)
    await expect(page.locator('#ffc-live-schedule')).toHaveText('live test-id')
    await expect(page.locator('.avs-calendar')).toBeHidden()

    reachable = false
    await page.goto(path)
    await expect(page.locator('#ffc-live-schedule')).toHaveCount(0)
    await expect(page.locator('.avs-calendar')).toBeVisible()
  }
})
