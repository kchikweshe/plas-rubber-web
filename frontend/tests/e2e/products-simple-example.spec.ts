import { test, expect } from '@playwright/test'
import { setupApiMocks, mockProduct, mockApiError, mockWithDelay } from '../helpers/mockHelpers'
import { mockProducts, mockSingleProduct } from '../fixtures/mockProducts'

/**
 * Simple Example: Products Tests with Helper Functions
 *
 * This demonstrates the easiest way to use mocks in your tests
 * using the helper functions we created.
 */

test.describe('Products Page - Simple Example', () => {
  // Setup mocks before each test
  test.beforeEach(async ({ page }) => {
    await setupApiMocks(page)
  })

  test('displays all products from mock data', async ({ page }) => {
    await page.goto('/products')

    // Should show all 3 mock products
    const productCards = page.locator('[data-testid="product-card"]')
    await expect(productCards).toHaveCount(3)

    // Verify product names
    await expect(page.locator('text=PVC Pipe 2 inch')).toBeVisible()
    await expect(page.locator('text=Industrial Rubber Sheet')).toBeVisible()
    await expect(page.locator('text=V-Belt Industrial Grade')).toBeVisible()
  })

  test('shows product details when clicked', async ({ page }) => {
    await page.goto('/products')

    // Click on first product
    await page.locator('[data-testid="product-card"]').first().click()

    // Should navigate to product detail page
    await expect(page).toHaveURL(/\/product\/1/)

    // Should show product details
    await expect(page.locator('h1')).toContainText('PVC Pipe 2 inch')
    await expect(page.locator('[data-testid="price-usd"]')).toContainText('$25.99')
  })

  test('displays correct stock status', async ({ page }) => {
    await page.goto('/products')

    // First product: in stock
    const firstProduct = page.locator('[data-testid="product-card"]').first()
    await expect(firstProduct.locator('[data-testid="stock-status"]')).toContainText(/in stock/i)

    // Third product: low stock
    const thirdProduct = page.locator('[data-testid="product-card"]').nth(2)
    await expect(thirdProduct.locator('[data-testid="stock-status"]')).toContainText(/low stock/i)
  })
})

test.describe('Product Detail - Simple Example', () => {
  test.beforeEach(async ({ page }) => {
    await setupApiMocks(page)
  })

  test('shows all product information', async ({ page }) => {
    await page.goto('/product/1')

    // Basic info
    await expect(page.locator('h1')).toContainText('PVC Pipe 2 inch')
    await expect(page.locator('[data-testid="sku"]')).toContainText('PVC-001')

    // Price
    await expect(page.locator('[data-testid="price-usd"]')).toContainText('$25.99')
    await expect(page.locator('[data-testid="original-price"]')).toContainText('$29.99')

    // Badges
    await expect(page.locator('[data-testid="badge-new"]')).toBeVisible()
    await expect(page.locator('[data-testid="badge-sale"]')).toBeVisible()
    await expect(page.locator('[data-testid="badge-featured"]')).toBeVisible()

    // Description
    await expect(page.locator('[data-testid="product-description"]')).toContainText(
      'High-quality 2-inch PVC pipe'
    )
  })

  test('shows product specifications', async ({ page }) => {
    await page.goto('/product/1')

    // Specifications should be visible
    await expect(page.locator('[data-testid="specifications"]')).toBeVisible()
    await expect(page.locator('text=Diameter')).toBeVisible()
    await expect(page.locator('text=2 inches')).toBeVisible()
    await expect(page.locator('text=150 PSI')).toBeVisible()
  })

  test('shows variant selector for products with variants', async ({ page }) => {
    await page.goto('/product/1')

    // Variant selector should be visible
    const variantSelector = page.locator('[data-testid="variant-selector"]')
    await expect(variantSelector).toBeVisible()

    // Click to open
    await variantSelector.click()

    // Should show variant options
    await expect(page.locator('text=1 meter')).toBeVisible()
    await expect(page.locator('text=2 meters')).toBeVisible()

    // Select second variant
    await page.locator('text=2 meters').click()

    // Price should update
    await expect(page.locator('[data-testid="price-usd"]')).toContainText('$45.99')
  })
})

test.describe('Error Handling - Simple Example', () => {
  test('shows error message when API fails', async ({ page }) => {
    // Mock API error
    await mockApiError(page, '**/api/products/', 500, 'Server error')

    await page.goto('/products')

    // Should show error message
    await expect(page.locator('[data-testid="error-message"]')).toBeVisible()
    await expect(page.locator('[data-testid="error-message"]')).toContainText(/error/i)
  })

  test('shows 404 error for non-existent product', async ({ page }) => {
    // Mock 404 for specific product
    await mockApiError(page, '**/api/products/999/', 404, 'Product not found')

    await page.goto('/product/999')

    // Should show not found message
    await expect(page.locator('[data-testid="error-message"]')).toContainText(/not found/i)
  })
})

test.describe('Loading States - Simple Example', () => {
  test('shows loading skeleton while fetching data', async ({ page }) => {
    // Mock API with 1 second delay
    await mockWithDelay(
      page,
      '**/api/products/',
      {
        count: mockProducts.length,
        results: mockProducts,
      },
      1000
    )

    const navigationPromise = page.goto('/products')

    // Loading should be visible immediately
    await expect(page.locator('[data-testid="loading-skeleton"]')).toBeVisible()

    // Wait for navigation
    await navigationPromise

    // Products should appear
    await expect(page.locator('[data-testid="product-card"]')).toHaveCount(3)
    await expect(page.locator('[data-testid="loading-skeleton"]')).not.toBeVisible()
  })
})

test.describe('Custom Mock Data - Simple Example', () => {
  test('can test with custom product data', async ({ page }) => {
    // Create custom product
    const customProduct = {
      ...mockSingleProduct,
      id: '999',
      name: 'Custom Test Product',
      price: 99.99,
     
    }

    // Mock this specific product
    await mockProduct(page, '999', customProduct)

    await page.goto('/product/999')

    // Verify custom data
    await expect(page.locator('[data-testid="product-name"]')).toContainText('Custom Test Product')
    await expect(page.locator('[data-testid="price-usd"]')).toContainText('$99.99')
    await expect(page.locator('[data-testid="stock-status"]')).toContainText('150 units')
  })
})
