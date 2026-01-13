/**
 * Test Helper Functions for Mocking API Responses
 */

import type { Page, Route } from '@playwright/test'
import {
  mockProducts,
  mockProductsApiResponse,
  mockCategoriesApiResponse,
  mockCategoryTreeApiResponse,
} from '../fixtures/mockProducts'

/**
 * Setup all common API mocks for a page
 */
export async function setupApiMocks(page: Page) {
  // Mock products endpoint
  await page.route('**/api/products/', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockProductsApiResponse),
    })
  })

  // Mock categories endpoint
  await page.route('**/api/categories/', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockCategoriesApiResponse),
    })
  })

  // Mock category tree endpoint
  await page.route('**/api/categories/tree/', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockCategoryTreeApiResponse),
    })
  })

  // Mock individual product endpoints
  mockProducts.forEach((product) => {
    page.route(`**/api/products/${product.id}/`, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(product),
      })
    })
  })
}

/**
 * Mock a single product endpoint
 */
export async function mockProduct(page: Page, productId: string | number, data: any) {
  await page.route(`**/api/products/${productId}/`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(data),
    })
  })
}

/**
 * Mock products list with custom data
 */
export async function mockProductsList(page: Page, products: any[]) {
  await page.route('**/api/products/', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        count: products.length,
        next: null,
        previous: null,
        results: products,
      }),
    })
  })
}

/**
 * Mock API error response
 */
export async function mockApiError(
  page: Page,
  endpoint: string,
  statusCode: number = 500,
  errorMessage: string = 'Server error'
) {
  await page.route(endpoint, async (route) => {
    await route.fulfill({
      status: statusCode,
      contentType: 'application/json',
      body: JSON.stringify({ error: errorMessage }),
    })
  })
}

/**
 * Mock API with delay (for testing loading states)
 */
export async function mockWithDelay(
  page: Page,
  endpoint: string,
  data: any,
  delayMs: number = 1000
) {
  await page.route(endpoint, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, delayMs))
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(data),
    })
  })
}

/**
 * Mock filtered products by category
 */
export async function mockFilteredProducts(
  page: Page,
  categoryId: number,
  products: any[]
) {
  await page.route(`**/api/products/?category=${categoryId}`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        count: products.length,
        next: null,
        previous: null,
        results: products,
      }),
    })
  })
}

/**
 * Mock search results
 */
export async function mockSearchResults(page: Page, query: string, products: any[]) {
  await page.route(`**/api/products/?search=${query}`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        count: products.length,
        next: null,
        previous: null,
        results: products,
      }),
    })
  })
}

/**
 * Mock empty products list
 */
export async function mockEmptyProducts(page: Page) {
  await page.route('**/api/products/', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        count: 0,
        next: null,
        previous: null,
        results: [],
      }),
    })
  })
}

/**
 * Mock paginated products
 */
export async function mockPaginatedProducts(
  page: Page,
  pageNumber: number,
  products: any[],
  totalCount: number,
  pageSize: number = 20
) {
  const hasNext = pageNumber * pageSize < totalCount
  const hasPrevious = pageNumber > 1

  await page.route(`**/api/products/?page=${pageNumber}`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        count: totalCount,
        next: hasNext ? `/api/products/?page=${pageNumber + 1}` : null,
        previous: hasPrevious ? `/api/products/?page=${pageNumber - 1}` : null,
        results: products,
      }),
    })
  })
}

/**
 * Wait for API call to complete
 */
export async function waitForApiCall(page: Page, endpoint: string) {
  return page.waitForResponse((response) => response.url().includes(endpoint))
}

/**
 * Count API calls to an endpoint
 */
export function createApiCallCounter(page: Page, endpoint: string) {
  let callCount = 0

  page.on('request', (request) => {
    if (request.url().includes(endpoint)) {
      callCount++
    }
  })

  return {
    getCount: () => callCount,
    reset: () => {
      callCount = 0
    },
  }
}

/**
 * Mock API that returns different data on subsequent calls
 */
export async function mockApiWithSequence(
  page: Page,
  endpoint: string,
  responses: Array<{ status: number; data: any; delay?: number }>
) {
  let callIndex = 0

  await page.route(endpoint, async (route) => {
    const response = responses[callIndex] || responses[responses.length - 1]
    callIndex++

    if (response.delay) {
      await new Promise((resolve) => setTimeout(resolve, response.delay))
    }

    await route.fulfill({
      status: response.status,
      contentType: 'application/json',
      body: JSON.stringify(response.data),
    })
  })
}
