import { test, expect } from '@playwright/test'

test.describe('Product Detail Feature', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/products')
  })

  test('should navigate from product card to detail page', async ({ page }) => {
    // Click on first product card
    await page.locator('[data-testid="product-card"]').first().click()

    // Wait for navigation
    await page.waitForURL(/\/product\/\w+/)

    // Verify product detail page loaded
    await expect(page.locator('[data-testid="product-detail"]')).toBeVisible()
  })

  test('should display all product information', async ({ page }) => {
    // Navigate to a specific product
    await page.goto('/product/test-product-1')

    // Verify product name is visible
    await expect(page.locator('h1')).toBeVisible()

    // Verify product image is visible
    await expect(page.locator('[data-testid="product-image"]')).toBeVisible()

    // Verify product description is visible
    await expect(page.locator('[data-testid="product-description"]')).toBeVisible()

    // Verify USD price is displayed
    await expect(page.locator('[data-testid="price-usd"]')).toContainText('$')

    // Verify ZWG price is displayed
    await expect(page.locator('[data-testid="price-zwg"]')).toContainText('ZWG')

    // Verify checkout button is present
    await expect(page.locator('[data-testid="checkout-button"]')).toBeVisible()
  })

  test('should navigate to checkout when button clicked', async ({ page }) => {
    await page.goto('/product/test-product-1')

    // Click checkout button
    await page.locator('[data-testid="checkout-button"]').click()

    // Verify navigation to checkout page
    await expect(page).toHaveURL(/\/checkout/)
    await expect(page.url()).toContain('productId=')
  })

  test('should handle product not found error', async ({ page }) => {
    await page.goto('/product/non-existent-product')

    // Verify error message is displayed
    await expect(page.locator('[data-testid="error-message"]')).toContainText(
      /not found/i
    )
  })

  test('should show loading state while fetching', async ({ page }) => {
    // Slow down network to see loading state
    await page.route('**/api/products/*', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      await route.continue()
    })

    await page.goto('/product/test-product-1')

    // Verify loading skeleton appears
    await expect(page.locator('[data-testid="loading-skeleton"]')).toBeVisible()

    // Wait for content to load
    await expect(page.locator('[data-testid="product-detail"]')).toBeVisible({
      timeout: 3000,
    })
  })

  test('should work on mobile devices', async ({ page, isMobile }) => {
    if (!isMobile) test.skip()

    await page.goto('/product/test-product-1')

    // Verify layout is mobile-friendly
    const productDetail = page.locator('[data-testid="product-detail"]')
    await expect(productDetail).toBeVisible()

    // Verify image is properly sized for mobile
    const image = page.locator('[data-testid="product-image"]')
    const boundingBox = await image.boundingBox()
    expect(boundingBox?.width).toBeLessThanOrEqual(
      (await page.viewportSize())?.width || 0
    )
  })

  test('should display proper currency formatting', async ({ page }) => {
    await page.goto('/product/test-product-1')

    // Get USD price text
    const usdPrice = await page.locator('[data-testid="price-usd"]').textContent()
    expect(usdPrice).toMatch(/\$\d+\.\d{2}/)

    // Get ZWG price text
    const zwgPrice = await page.locator('[data-testid="price-zwg"]').textContent()
    expect(zwgPrice).toMatch(/ZWG\s[\d,]+\.\d{2}/)
  })

  test('should handle image loading errors', async ({ page }) => {
    await page.goto('/product/test-product-1')

    // Wait for image or fallback
    const image = page.locator('[data-testid="product-image"]')
    await expect(image).toBeVisible()

    // Verify image has valid src
    const src = await image.getAttribute('src')
    expect(src).toBeTruthy()
  })

  test('should be keyboard accessible', async ({ page }) => {
    await page.goto('/products')

    // Tab to first product card
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')

    // Press Enter to navigate
    await page.keyboard.press('Enter')

    // Should navigate to product detail
    await expect(page).toHaveURL(/\/product\/\w+/)

    // Tab to checkout button
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press('Tab')
    }

    // Verify checkout button is focused
    const checkoutButton = page.locator('[data-testid="checkout-button"]')
    await expect(checkoutButton).toBeFocused()
  })
})
