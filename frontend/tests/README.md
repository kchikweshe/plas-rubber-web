# Playwright Testing with Mock Products

This guide shows you how to use mock products in Playwright tests for the PlasRubber e-commerce platform.

## Overview

We provide several approaches to mocking API data in tests:

1. **Mock Fixtures** - Predefined mock product data
2. **Helper Functions** - Easy-to-use utilities for common mocking scenarios
3. **Manual Mocking** - Full control over API responses

## Quick Start

### Basic Example with Helper Functions

```typescript
import { test, expect } from '@playwright/test'
import { setupApiMocks } from '../helpers/mockHelpers'

test.describe('Products Page', () => {
  test.beforeEach(async ({ page }) => {
    // Setup all API mocks automatically
    await setupApiMocks(page)
  })

  test('displays products', async ({ page }) => {
    await page.goto('/products')

    // Mock data is automatically loaded
    await expect(page.locator('[data-testid="product-card"]')).toHaveCount(3)
  })
})
```

## File Structure

```
tests/
├── fixtures/
│   └── mockProducts.ts          # Mock product data
├── helpers/
│   └── mockHelpers.ts           # Helper functions for mocking
├── e2e/
│   ├── products-simple-example.spec.ts    # Simple examples
│   ├── products-with-mocks.spec.ts        # Advanced examples
│   └── product-detail.spec.ts             # Product detail tests
└── README.md                    # This file
```

## Mock Data

### Available Mock Products

The `fixtures/mockProducts.ts` file provides:

- **3 mock products**:
  1. PVC Pipe 2 inch - Featured, On Sale, New
  2. Industrial Rubber Sheet - Featured, Bestseller
  3. V-Belt Industrial Grade - Low Stock, Bestseller

- **Mock categories** with full 3-tier hierarchy
- **Mock category tree** API response

### Using Mock Data

```typescript
import { mockProducts, mockSingleProduct } from '../fixtures/mockProducts'

// Use individual products
const firstProduct = mockProducts[0]

// Use single product for detail page
const product = mockSingleProduct
```

## Helper Functions

### `setupApiMocks(page)`

Sets up all common API mocks automatically:
- Products list
- Categories list
- Category tree
- Individual product endpoints

```typescript
await setupApiMocks(page)
```

### `mockProduct(page, productId, data)`

Mock a specific product endpoint:

```typescript
await mockProduct(page, '1', {
  id: '1',
  name: 'Custom Product',
  price: 99.99
})
```

### `mockProductsList(page, products)`

Mock the products list with custom data:

```typescript
await mockProductsList(page, [product1, product2])
```

### `mockApiError(page, endpoint, statusCode, errorMessage)`

Mock API errors:

```typescript
await mockApiError(page, '**/api/products/', 500, 'Server error')
```

### `mockWithDelay(page, endpoint, data, delayMs)`

Mock API with delay (for testing loading states):

```typescript
await mockWithDelay(
  page,
  '**/api/products/',
  mockProductsApiResponse,
  1000
)
```

### Other Helpers

- `mockFilteredProducts(page, categoryId, products)` - Mock category filtering
- `mockSearchResults(page, query, products)` - Mock search results
- `mockEmptyProducts(page)` - Mock empty product list
- `mockPaginatedProducts(page, pageNumber, products, totalCount)` - Mock pagination
- `waitForApiCall(page, endpoint)` - Wait for API call to complete
- `createApiCallCounter(page, endpoint)` - Count API calls
- `mockApiWithSequence(page, endpoint, responses)` - Different responses per call

## Manual Mocking

For full control, you can mock API responses manually:

```typescript
test('custom mock example', async ({ page }) => {
  await page.route('**/api/products/', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        count: 1,
        results: [{
          id: '1',
          name: 'Test Product',
          price: 25.99
        }]
      })
    })
  })

  await page.goto('/products')
})
```

## Common Test Scenarios

### 1. Testing Product Display

```typescript
test('displays products correctly', async ({ page }) => {
  await setupApiMocks(page)
  await page.goto('/products')

  // Verify products appear
  await expect(page.locator('[data-testid="product-card"]')).toHaveCount(3)

  // Verify specific product
  await expect(page.locator('text=PVC Pipe 2 inch')).toBeVisible()
})
```

### 2. Testing Loading States

```typescript
test('shows loading skeleton', async ({ page }) => {
  await mockWithDelay(
    page,
    '**/api/products/',
    mockProductsApiResponse,
    1000
  )

  const navigationPromise = page.goto('/products')

  // Loading should appear
  await expect(page.locator('[data-testid="loading-skeleton"]')).toBeVisible()

  await navigationPromise

  // Products should appear
  await expect(page.locator('[data-testid="product-card"]')).toHaveCount(3)
})
```

### 3. Testing Error States

```typescript
test('handles API errors', async ({ page }) => {
  await mockApiError(page, '**/api/products/', 500)

  await page.goto('/products')

  await expect(page.locator('[data-testid="error-message"]')).toBeVisible()
})
```

### 4. Testing Product Details

```typescript
test('shows product details', async ({ page }) => {
  await setupApiMocks(page)
  await page.goto('/product/1')

  await expect(page.locator('h1')).toContainText('PVC Pipe 2 inch')
  await expect(page.locator('[data-testid="price-usd"]')).toContainText('$25.99')
})
```

### 5. Testing Filters

```typescript
test('filters products by category', async ({ page }) => {
  await setupApiMocks(page)

  // Mock filtered results
  await mockFilteredProducts(page, 1, [mockProducts[0]])

  await page.goto('/products')
  await page.click('[data-testid="category-filter-pvc-pipes"]')

  await expect(page.locator('[data-testid="product-card"]')).toHaveCount(1)
})
```

### 6. Testing Search

```typescript
test('searches products', async ({ page }) => {
  await setupApiMocks(page)

  await mockSearchResults(page, 'rubber', [mockProducts[1]])

  await page.goto('/products')
  await page.fill('[data-testid="search-input"]', 'rubber')
  await page.click('[data-testid="search-button"]')

  await expect(page.locator('[data-testid="product-card"]')).toHaveCount(1)
})
```

### 7. Testing Variants

```typescript
test('selects product variant', async ({ page }) => {
  await setupApiMocks(page)
  await page.goto('/product/1')

  // Open variant selector
  await page.locator('[data-testid="variant-selector"]').click()

  // Select 2 meter variant
  await page.locator('text=2 meters').click()

  // Price should update
  await expect(page.locator('[data-testid="price-usd"]')).toContainText('$45.99')
})
```

## Running Tests

```bash
# Run all tests
npm run test:e2e

# Run tests in UI mode
npm run test:e2e:ui

# Run specific test file
npx playwright test products-simple-example.spec.ts

# Run tests in headed mode (see browser)
npx playwright test --headed

# Debug tests
npx playwright test --debug
```

## Best Practices

1. **Use setupApiMocks() for most tests** - It's the easiest way to get started
2. **Use helper functions** - They make tests more readable and maintainable
3. **Mock at the network level** - Use `page.route()` instead of mocking at the component level
4. **Test loading and error states** - Use `mockWithDelay()` and `mockApiError()`
5. **Keep mock data realistic** - Mirror your actual API responses
6. **Test with different data** - Use custom mock data to test edge cases
7. **Verify API calls** - Use `waitForApiCall()` or `createApiCallCounter()` to verify requests

## Customizing Mock Data

### Creating Custom Products

```typescript
const customProduct = {
  ...mockSingleProduct,
  id: '999',
  name: 'Custom Product',
  price: 199.99,
  stockStatus: 'out_of_stock',
  isNew: false,
  isOnSale: false,
}

await mockProduct(page, '999', customProduct)
```

### Testing Edge Cases

```typescript
// Test with empty results
await mockEmptyProducts(page)

// Test with single product
await mockProductsList(page, [mockProducts[0]])

// Test with out of stock product
const outOfStock = { ...mockSingleProduct, stockStatus: 'out_of_stock' }
await mockProduct(page, '1', outOfStock)
```

## Troubleshooting

### Mock not working?

1. Check the endpoint URL matches exactly
2. Ensure mock is set up before `page.goto()`
3. Check network tab in browser for actual API calls
4. Verify content type is `application/json`

### Data not updating?

1. Make sure to await the route setup: `await page.route(...)`
2. Check if there are multiple routes for the same endpoint
3. Clear mocks between tests using `test.beforeEach()`

### Tests timing out?

1. Don't use delays that are too long
2. Make sure API mocks are actually returning data
3. Check for infinite loading states
4. Increase timeout if needed: `{ timeout: 10000 }`

## Examples

See the example test files:
- `e2e/products-simple-example.spec.ts` - Simple, practical examples
- `e2e/products-with-mocks.spec.ts` - Advanced mocking techniques
- `e2e/product-detail.spec.ts` - Product detail page tests

## Resources

- [Playwright Documentation](https://playwright.dev/)
- [Playwright Route API](https://playwright.dev/docs/network#handle-requests)
- [Mock Service Worker (alternative)](https://mswjs.io/)
