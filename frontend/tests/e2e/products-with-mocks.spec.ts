import { test, expect } from '@playwright/test'
import {
  mockProducts,
  mockProductsApiResponse,
  mockSingleProduct,
  mockCategoriesApiResponse,
} from '../fixtures/mockProducts'

/**
 * Product Tests with Mock API Data
 *
 * This file demonstrates different approaches to mocking API responses in Playwright:
 * 1. Mock all API calls globally
 * 2. Mock specific endpoints
 * 3. Mock with delays to test loading states
 * 4. Mock error responses
 */

test.describe('Products Page with Mock API', () => {
  test('should display mock products on the products page', async ({ page }) => {
    // Intercept the API call and return mock data
    await page.route('**/api/products/', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockProductsApiResponse),
      })
    })

    // Also mock categories
    await page.route('**/api/categories/', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockCategoriesApiResponse),
      })
    })

    await page.goto('/products')

    // Verify all 3 mock products are displayed
    const productCards = page.locator('[data-testid="product-card"]')
    await expect(productCards).toHaveCount(3)

    // Verify first product details
    const firstProduct = productCards.first()
    await expect(firstProduct).toContainText('PVC Pipe 2 inch')
    await expect(firstProduct).toContainText('$25.99')
  })

  test('should display product badges correctly', async ({ page }) => {
    await page.route('**/api/products/', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockProductsApiResponse),
      })
    })

    await page.goto('/products')

    // Check for "New" badge on first product
    const firstProduct = page.locator('[data-testid="product-card"]').first()
    await expect(firstProduct.locator('[data-testid="badge-new"]')).toBeVisible()
    await expect(firstProduct.locator('[data-testid="badge-sale"]')).toBeVisible()
    await expect(firstProduct.locator('[data-testid="badge-featured"]')).toBeVisible()

    // Check for "Bestseller" badge on second product
    const secondProduct = page.locator('[data-testid="product-card"]').nth(1)
    await expect(secondProduct.locator('[data-testid="badge-bestseller"]')).toBeVisible()
  })

  test('should show low stock warning', async ({ page }) => {
    await page.route('**/api/products/', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockProductsApiResponse),
      })
    })

    await page.goto('/products')

    // Third product has low stock
    const lowStockProduct = page.locator('[data-testid="product-card"]').nth(2)
    await expect(lowStockProduct.locator('[data-testid="stock-warning"]')).toContainText(/low stock/i)
  })

  test('should filter products by category', async ({ page }) => {
    await page.route('**/api/products/', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockProductsApiResponse),
      })
    })

    await page.route('**/api/categories/', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockCategoriesApiResponse),
      })
    })

    await page.goto('/products')

    // Mock filtered results when PVC Pipes is selected
    await page.route('**/api/products/?category=1', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          count: 1,
          results: [mockProducts[0]], // Only PVC Pipe
        }),
      })
    })

    // Click on PVC Pipes category filter
    await page.click('[data-testid="category-filter-pvc-pipes"]')

    // Should only show 1 product now
    const productCards = page.locator('[data-testid="product-card"]')
    await expect(productCards).toHaveCount(1)
    await expect(productCards.first()).toContainText('PVC Pipe 2 inch')
  })

  test('should handle search with mock results', async ({ page }) => {
    await page.route('**/api/products/', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockProductsApiResponse),
      })
    })

    await page.goto('/products')

    // Mock search results
    await page.route('**/api/products/?search=rubber', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          count: 1,
          results: [mockProducts[1]], // Rubber sheet
        }),
      })
    })

    // Type in search box
    await page.fill('[data-testid="search-input"]', 'rubber')
    await page.click('[data-testid="search-button"]')

    // Should show only rubber sheet
    const productCards = page.locator('[data-testid="product-card"]')
    await expect(productCards).toHaveCount(1)
    await expect(productCards.first()).toContainText('Industrial Rubber Sheet')
  })
})

test.describe('Product Detail Page with Mock API', () => {
  test('should display mock product details', async ({ page }) => {
    // Mock single product endpoint
    await page.route('**/api/products/1/', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockSingleProduct),
      })
    })

    await page.goto('/product/1')

    // Verify product details are displayed
    await expect(page.locator('h1')).toContainText('PVC Pipe 2 inch')
    await expect(page.locator('[data-testid="product-description"]')).toContainText(
      'High-quality 2-inch PVC pipe'
    )
    await expect(page.locator('[data-testid="price-usd"]')).toContainText('$25.99')
    await expect(page.locator('[data-testid="sku"]')).toContainText('PVC-001')
  })

  test('should display product specifications', async ({ page }) => {
    await page.route('**/api/products/1/', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockSingleProduct),
      })
    })

    await page.goto('/product/1')

    // Check specifications table
    await expect(page.locator('[data-testid="spec-diameter"]')).toContainText('2 inches')
    await expect(page.locator('[data-testid="spec-material"]')).toContainText('PVC')
    await expect(page.locator('[data-testid="spec-pressure"]')).toContainText('150 PSI')
  })

  test('should display product variants', async ({ page }) => {
    await page.route('**/api/products/1/', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockSingleProduct),
      })
    })

    await page.goto('/product/1')

    // Check variant selector
    const variantSelector = page.locator('[data-testid="variant-selector"]')
    await expect(variantSelector).toBeVisible()

    // Should have 2 variant options
    await variantSelector.click()
    await expect(page.locator('[data-testid="variant-option"]')).toHaveCount(2)
    await expect(page.locator('[data-testid="variant-option"]').first()).toContainText('1 meter')
    await expect(page.locator('[data-testid="variant-option"]').nth(1)).toContainText('2 meters')
  })

  test('should handle product not found', async ({ page }) => {
    // Mock 404 response
    await page.route('**/api/products/999/', async (route) => {
      await route.fulfill({
        status: 404,
        contentType: 'application/json',
        body: JSON.stringify({ detail: 'Product not found' }),
      })
    })

    await page.goto('/product/999')

    // Should show error message
    await expect(page.locator('[data-testid="error-message"]')).toContainText(/not found/i)
  })
})

test.describe('Loading States with Mock API', () => {
  test('should show loading skeleton while fetching products', async ({ page }) => {
    // Add delay to API response to see loading state
    await page.route('**/api/products/', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockProductsApiResponse),
      })
    })

    const navigationPromise = page.goto('/products')

    // Loading skeleton should appear immediately
    await expect(page.locator('[data-testid="loading-skeleton"]')).toBeVisible()

    // Wait for navigation and data to load
    await navigationPromise

    // Products should appear after loading
    await expect(page.locator('[data-testid="product-card"]')).toHaveCount(3)
    await expect(page.locator('[data-testid="loading-skeleton"]')).not.toBeVisible()
  })
})

test.describe('Error States with Mock API', () => {
  test('should handle API error gracefully', async ({ page }) => {
    // Mock API error
    await page.route('**/api/products/', async (route) => {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Internal server error' }),
      })
    })

    await page.goto('/products')

    // Should show error message
    await expect(page.locator('[data-testid="error-message"]')).toBeVisible()
    await expect(page.locator('[data-testid="error-message"]')).toContainText(/error/i)
  })

  test('should show retry button on error', async ({ page }) => {
    let callCount = 0

    await page.route('**/api/products/', async (route) => {
      callCount++
      if (callCount === 1) {
        // First call fails
        await route.fulfill({
          status: 500,
          contentType: 'application/json',
          body: JSON.stringify({ error: 'Server error' }),
        })
      } else {
        // Second call succeeds
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify(mockProductsApiResponse),
        })
      }
    })

    await page.goto('/products')

    // Should show error and retry button
    await expect(page.locator('[data-testid="error-message"]')).toBeVisible()
    await expect(page.locator('[data-testid="retry-button"]')).toBeVisible()

    // Click retry
    await page.click('[data-testid="retry-button"]')

    // Should now show products
    await expect(page.locator('[data-testid="product-card"]')).toHaveCount(3)
    await expect(page.locator('[data-testid="error-message"]')).not.toBeVisible()
  })

  test('should handle network timeout', async ({ page }) => {
    // Mock timeout by never resolving
    await page.route('**/api/products/', async (route) => {
      // Never fulfill the request - simulates timeout
      await new Promise(() => {}) // Never resolves
    })

    await page.goto('/products', { timeout: 5000 }).catch(() => {
      // Expected to timeout
    })

    // Should show loading state or timeout message
    const loadingOrError = page.locator('[data-testid="loading-skeleton"], [data-testid="timeout-message"]')
    await expect(loadingOrError).toBeVisible()
  })
})

test.describe('Price Display with Mock Data', () => {
  test('should display sale price correctly', async ({ page }) => {
    await page.route('**/api/products/', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockProductsApiResponse),
      })
    })

    await page.goto('/products')

    // First product has sale
    const firstProduct = page.locator('[data-testid="product-card"]').first()

    // Should show both original and sale price
    await expect(firstProduct.locator('[data-testid="original-price"]')).toContainText('$29.99')
    await expect(firstProduct.locator('[data-testid="sale-price"]')).toContainText('$25.99')

    // Should show discount percentage
    await expect(firstProduct.locator('[data-testid="discount-badge"]')).toContainText(/13%/)
  })

  test('should display ZWG price conversion', async ({ page }) => {
    await page.route('**/api/products/1/', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockSingleProduct),
      })
    })

    await page.goto('/product/1')

    // Should show both USD and ZWG prices
    await expect(page.locator('[data-testid="price-usd"]')).toContainText('$25.99')
    await expect(page.locator('[data-testid="price-zwg"]')).toContainText('ZWG')

    // ZWG price should be calculated (USD * exchange rate)
    const zwgText = await page.locator('[data-testid="price-zwg"]').textContent()
    expect(zwgText).toMatch(/ZWG\s[\d,]+\.\d{2}/)
  })
})
