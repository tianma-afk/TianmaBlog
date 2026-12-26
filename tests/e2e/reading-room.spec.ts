import { expect, test } from '@playwright/test'

test('首页按 homepage-v5 布局展示简介、近期活动与关于主页且无报错', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', (message) => {
    if (/hydration/i.test(message.text())) errors.push(message.text())
  })

  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('天马')
  for (const label of ['介绍', '近期活动', '关于主页']) {
    await expect(page.getByRole('heading', { level: 2, name: label })).toBeVisible()
  }
  expect(errors).toEqual([])
})

test('文章页无分类筛选且按 homepage-v5 网格呈现，可阅读正文并返回', async ({ page }) => {
  await page.goto('/article')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('天马的书房')
  await expect(page.locator('.filter-tab')).toHaveCount(0)

  const cards = page.locator('.article-card')
  await expect(cards).toHaveCount(1)
  await expect(cards.first()).toContainText('把书房改成了一个博客')

  await cards.first().click()
  await expect(page.getByRole('article')).toContainText('原来的首页有一幅酒红色幕布')
  await page.reload()
  await page.locator('.back-link').click()
  await expect(page).toHaveURL(/\/article$/)
})

test('项目页按 homepage-v5 风格展示 6 个开源仓库', async ({ page }) => {
  await page.goto('/project')
  const projectCards = page.locator('.project')
  await expect(projectCards).toHaveCount(6)

  for (const [title, repo] of [
    ['OpenMHS', 'tianma-afk/OpenMHS'],
    ['touchDB', 'tianma-afk/touchDB'],
    ['EchoCampus', 'tianma-afk/EchoCampus'],
    ['TianmaBlog', 'tianma-afk/TianmaBlog'],
    ['SCUTWiki', 'SCUTWiki/SCUTWiki'],
    ['bigbro-design-skill', 'SCUT-ESA/bigbro-design-skill'],
  ] as const) {
    const card = projectCards.filter({ hasText: title }).first()
    await expect(card).toBeVisible()
    await expect(card).toHaveAttribute('href', `https://github.com/${repo}`)
  }

  for (const removed of ['TableRecognition', 'Carwin', 'DesignOfExpert']) {
    await expect(page.locator('.project-list')).not.toContainText(removed)
  }
})

test('日志页按 homepage-v5 时间线风格展示精简关键节点', async ({ page }) => {
  await page.goto('/log')
  const items = page.locator('.timeline-item')
  await expect(items).toHaveCount(5)
  await expect(items.first()).toContainText('homepage-v5')
})

test('主题切换支持浅色、深色与跟随系统并持久化', async ({ page }) => {
  await page.goto('/')
  const toggleBtn = page.locator('#toggle-sidebar')
  if (await toggleBtn.isVisible()) {
    await toggleBtn.click()
  }

  await page.getByRole('button', { name: '深色模式' }).click()
  await expect(page.locator('html')).toHaveClass(/\bdark\b/)
  await page.reload()
  await expect(page.locator('html')).toHaveClass(/\bdark\b/)

  if (await toggleBtn.isVisible()) {
    await toggleBtn.click()
  }
  await page.getByRole('button', { name: '浅色模式' }).click()
  await expect(page.locator('html')).toHaveClass(/\blight\b/)

  await page.getByRole('button', { name: '跟随系统' }).click()
  await expect(page.locator('html')).not.toHaveClass(/\b(light|dark)\b/)
})

test('窄屏抽屉可开合且所有页面无横向溢出', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 690 })
  for (const path of ['/', '/article', '/project', '/log', '/posts/reading-room']) {
    await page.goto(path)
    await expect(page.locator('main')).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  }

  await page.goto('/')
  await page.locator('#toggle-sidebar').click()
  await expect(page.locator('#z-sidebar')).toHaveClass(/\bshow\b/)
  await page.getByRole('button', { name: '关闭侧边栏' }).click()
  await expect(page.locator('#z-sidebar')).not.toHaveClass(/\bshow\b/)
})

test('错误链接返回 404', async ({ page }) => {
  for (const path of ['/not-a-page', '/posts/not-a-post']) {
    expect((await page.goto(path))?.status()).toBe(404)
    await expect(page.getByRole('link', { name: /返回首页/ })).toBeVisible()
  }
})

test('禁用 JavaScript 时可以浏览文章并打开正文', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL })
  const page = await context.newPage()
  await page.goto('/article')
  await page.getByText('把书房改成了一个博客').click()
  await expect(page.getByRole('article')).toContainText('原来的首页有一幅酒红色幕布')
  await context.close()
})
