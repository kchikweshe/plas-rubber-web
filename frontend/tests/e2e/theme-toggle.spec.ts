import { test, expect } from '@playwright/test'

test.describe('Theme Toggle', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000')
  })

  test('should display theme toggle button in header', async ({ page }) => {
    const themeToggle = page.getByRole('button', { name: /toggle theme/i })
    await expect(themeToggle).toBeVisible()
  })

  test('should start in dark mode by default', async ({ page }) => {
    const html = page.locator('html')
    await expect(html).toHaveClass(/dark/)
  })

  test('should show sun icon in dark mode', async ({ page }) => {
    const themeToggle = page.getByRole('button', { name: /toggle theme/i })

    // Check that sun icon is visible (indicates we're in dark mode)
    const sunIcon = themeToggle.locator('svg').first()
    await expect(sunIcon).toBeVisible()
  })

  test('should toggle to light mode when clicked', async ({ page }) => {
    const themeToggle = page.getByRole('button', { name: /toggle theme/i })

    // Click to switch to light mode
    await themeToggle.click()

    // Verify HTML has light class or doesn't have dark class
    const html = page.locator('html')
    await expect(html).not.toHaveClass(/dark/)
    await expect(html).toHaveClass(/light/)
  })

  test('should toggle back to dark mode when clicked again', async ({ page }) => {
    const themeToggle = page.getByRole('button', { name: /toggle theme/i })

    // First click - switch to light
    await themeToggle.click()
    await expect(page.locator('html')).toHaveClass(/light/)

    // Second click - switch back to dark
    await themeToggle.click()
    await expect(page.locator('html')).toHaveClass(/dark/)
  })

  test('should persist theme preference in localStorage', async ({ page }) => {
    const themeToggle = page.getByRole('button', { name: /toggle theme/i })

    // Switch to light mode
    await themeToggle.click()

    // Check localStorage
    const theme = await page.evaluate(() => localStorage.getItem('theme'))
    expect(theme).toBe('light')

    // Reload page
    await page.reload()

    // Should still be in light mode
    await expect(page.locator('html')).toHaveClass(/light/)
  })

  test('should update background colors when theme changes', async ({ page }) => {
    const body = page.locator('body')

    // Dark mode - should have dark background
    const darkBg = await body.evaluate((el) =>
      window.getComputedStyle(el).backgroundColor
    )

    // Switch to light mode
    const themeToggle = page.getByRole('button', { name: /toggle theme/i })
    await themeToggle.click()

    // Light mode - should have different background
    const lightBg = await body.evaluate((el) =>
      window.getComputedStyle(el).backgroundColor
    )

    expect(darkBg).not.toBe(lightBg)
  })

  test('should update button title attribute based on current theme', async ({ page }) => {
    const themeToggle = page.getByRole('button', { name: /toggle theme/i })

    // In dark mode, title should suggest switching to light
    await expect(themeToggle).toHaveAttribute('title', /switch to light mode/i)

    // Click to switch to light mode
    await themeToggle.click()

    // In light mode, title should suggest switching to dark
    await expect(themeToggle).toHaveAttribute('title', /switch to dark mode/i)
  })

  test('should switch icon when toggling theme', async ({ page }) => {
    const themeToggle = page.getByRole('button', { name: /toggle theme/i })

    // In dark mode, should show sun icon
    let iconPath = await themeToggle.locator('svg path').first().getAttribute('d')
    const sunIconPath = iconPath

    // Switch to light mode
    await themeToggle.click()
    await page.waitForTimeout(100) // Wait for icon swap

    // In light mode, should show moon icon (different path)
    iconPath = await themeToggle.locator('svg path').first().getAttribute('d')
    expect(iconPath).not.toBe(sunIconPath)
  })

  test('should apply theme to all pages when navigating', async ({ page }) => {
    const themeToggle = page.getByRole('button', { name: /toggle theme/i })

    // Switch to light mode on home page
    await themeToggle.click()
    await expect(page.locator('html')).toHaveClass(/light/)

    // Navigate to products page
    await page.click('a[href="/products"]')
    await page.waitForURL('**/products')

    // Should still be in light mode
    await expect(page.locator('html')).toHaveClass(/light/)
  })

  test('should be keyboard accessible', async ({ page }) => {
    // Tab to the theme toggle button
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')

    const themeToggle = page.getByRole('button', { name: /toggle theme/i })
    await expect(themeToggle).toBeFocused()

    // Press Enter to toggle
    await page.keyboard.press('Enter')

    // Should switch theme
    await expect(page.locator('html')).toHaveClass(/light/)
  })
})
