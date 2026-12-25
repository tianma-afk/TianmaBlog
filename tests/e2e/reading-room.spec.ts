import { expect, test } from '@playwright/test'

test('首页直接显示最近更新，文章可搜索并清空', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: '最近更新' })).toBeVisible()
  const search = page.getByRole('searchbox')
  const entries = page.locator('.entry')
  await expect(entries).toHaveCount(4)
  await search.fill('whisper')
  await expect(entries).toHaveCount(1)
  await expect(entries.first()).toContainText('3D 模型')
  await search.fill('no-results')
  await page.getByRole('button', { name: '清除搜索' }).click()
  await expect(entries).toHaveCount(4)
})

test('栏目切换、文章详情和返回导航', async ({ page }) => {
  await page.goto('/')
  for (const [title, count] of [['小说', 0], ['日志', 1], ['博客', 3]] as const) {
    await page.getByRole('navigation').getByText(title).click()
    await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible()
    await expect(page.locator('.entry')).toHaveCount(count)
  }
  await page.locator('.entry').first().click()
  await expect(page.getByRole('article')).toContainText('Whisper.cpp')
  await page.reload()
  await page.getByRole('article').getByRole('link').click()
  await expect(page).toHaveURL(/\/blog$/)
  await page.getByRole('link', { name: '首页' }).click()
  await expect(page.locator('.entry')).toHaveCount(4)
})

test('窄屏无横向溢出', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 690 })
  for (const path of ['/', '/blog', '/novels', '/journal', '/posts/experiment-report']) {
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  }
})

test('错误链接返回 404', async ({ page }) => {
  for (const path of ['/not-a-section', '/posts/not-a-post']) {
    expect((await page.goto(path))?.status()).toBe(404)
    await expect(page.getByRole('link', { name: /返回首页/ })).toBeVisible()
  }
})

test('禁用 JavaScript 时可以打开正文', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL })
  const page = await context.newPage()
  await page.goto('/')
  await page.getByText('复杂表格，分几次读').click()
  await expect(page.getByRole('article')).toContainText('TableRecognition')
  await context.close()
})
