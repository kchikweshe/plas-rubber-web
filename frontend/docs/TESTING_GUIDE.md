# Testing Guide - PlasRubber Frontend

## Overview
This project uses Test-Driven Development (TDD) with Jest for unit/integration tests and Playwright for end-to-end tests.

## Quick Start

### Run All Unit Tests
```bash
npm test
```

### Run Unit Tests Without Coverage
```bash
npm run test:unit
```

### Run E2E Tests
```bash
npm run test:e2e
```

### Run E2E Tests with UI
```bash
npm run test:e2e:ui
```

## Writing Tests

### Unit Tests with Jest

#### Test File Location
Place test files in `__tests__` directories next to the code they test:
```
src/
├── lib/
│   ├── currency.ts
│   └── __tests__/
│       └── currency.test.ts
├── components/
│   ├── PriceDisplay.tsx
│   └── __tests__/
│       └── PriceDisplay.test.tsx
```

#### Example: Testing a Utility Function
```typescript
// src/lib/__tests__/myUtil.test.ts
import { myFunction } from '../myUtil'

describe('myFunction', () => {
  it('should return expected result', () => {
    const result = myFunction(5)
    expect(result).toBe(10)
  })

  it('should throw error for invalid input', () => {
    expect(() => myFunction(-1)).toThrow('Invalid input')
  })
})
```

#### Example: Testing a React Component
```typescript
// src/components/__tests__/MyComponent.test.tsx
import React from 'react'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import MyComponent from '../MyComponent'

describe('MyComponent', () => {
  it('should render text', () => {
    render(<MyComponent text="Hello" />)
    expect(screen.getByText('Hello')).toBeInTheDocument()
  })
})
```

### E2E Tests with Playwright

#### Test File Location
Place E2E tests in `tests/e2e/` directory:
```
tests/
└── e2e/
    ├── product-detail.spec.ts
    └── checkout.spec.ts
```

#### Example: Testing User Flow
```typescript
// tests/e2e/my-feature.spec.ts
import { test, expect } from '@playwright/test'

test.describe('My Feature', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('should complete user journey', async ({ page }) => {
    // Click button
    await page.locator('[data-testid="my-button"]').click()

    // Verify navigation
    await expect(page).toHaveURL(/\/success/)

    // Verify content
    await expect(page.locator('h1')).toContainText('Success')
  })
})
```

## TDD Workflow

### 1. Write Test First (Red)
Write a failing test that describes the desired behavior:
```typescript
it('should convert USD to ZWG', () => {
  const result = convertCurrency(100, 'USD', 'ZWG')
  expect(result).toBe(3050)
})
```

### 2. Implement Minimal Code (Green)
Write just enough code to make the test pass:
```typescript
export function convertCurrency(amount: number, from: string, to: string): number {
  if (from === 'USD' && to === 'ZWG') {
    return amount * 30.5
  }
  return amount
}
```

### 3. Refactor (Refactor)
Improve the code while keeping tests green:
```typescript
const EXCHANGE_RATES = {
  USD_TO_ZWG: 30.5,
}

export function convertCurrency(
  amount: number,
  from: SupportedCurrency,
  to: SupportedCurrency
): number {
  if (from === to) return amount
  if (from === 'USD' && to === 'ZWG') {
    return Math.round(amount * EXCHANGE_RATES.USD_TO_ZWG * 100) / 100
  }
  // ... more cases
}
```

## SOLID Principles in Testing

### Single Responsibility Principle
Each test should test one thing:
```typescript
// Good: One test, one assertion concept
it('should format USD price correctly', () => {
  expect(formatPrice(99.99, 'USD')).toBe('$99.99')
})

// Bad: Multiple unrelated assertions
it('should work', () => {
  expect(formatPrice(99.99, 'USD')).toBe('$99.99')
  expect(convertCurrency(100, 'USD', 'ZWG')).toBe(3050)
})
```

### Dependency Inversion
Test against interfaces, not implementations:
```typescript
// Good: Mock the interface
jest.mock('@/lib/currency', () => ({
  formatPrice: jest.fn((amount, currency) => `${currency} ${amount}`),
}))

// Component depends on formatPrice abstraction, not implementation
```

## Test Organization

### Arrange-Act-Assert Pattern
```typescript
it('should calculate total price', () => {
  // Arrange: Set up test data
  const products = [
    { id: '1', price: 10 },
    { id: '2', price: 20 },
  ]

  // Act: Execute the code under test
  const total = calculateTotal(products)

  // Assert: Verify the result
  expect(total).toBe(30)
})
```

### Given-When-Then (BDD Style)
```typescript
it('should show error when product not found', async () => {
  // Given: User is on products page
  await page.goto('/products')

  // When: User clicks non-existent product
  await page.goto('/product/non-existent')

  // Then: Error message is displayed
  await expect(page.locator('[data-testid="error-message"]')).toBeVisible()
})
```

## Mocking

### Mock Functions
```typescript
const mockFunction = jest.fn()
mockFunction.mockReturnValue(42)

expect(mockFunction()).toBe(42)
expect(mockFunction).toHaveBeenCalledTimes(1)
```

### Mock Modules
```typescript
jest.mock('@/lib/api', () => ({
  fetchProduct: jest.fn().mockResolvedValue({
    id: '1',
    name: 'Test Product',
    price: 99.99,
  }),
}))
```

### Mock API Calls (Playwright)
```typescript
test('should handle API error', async ({ page }) => {
  await page.route('**/api/products/*', (route) =>
    route.fulfill({
      status: 404,
      body: JSON.stringify({ error: 'Not found' }),
    })
  )

  await page.goto('/product/123')
  await expect(page.locator('[data-testid="error-message"]')).toBeVisible()
})
```

## Best Practices

### 1. Use Data-TestId for E2E Tests
```tsx
// Component
<button data-testid="checkout-button">Checkout</button>

// Test
await page.locator('[data-testid="checkout-button"]').click()
```

### 2. Test User Behavior, Not Implementation
```typescript
// Good: Test what user sees
expect(screen.getByText('$99.99')).toBeInTheDocument()

// Bad: Test implementation details
expect(component.state.price).toBe(99.99)
```

### 3. Keep Tests Independent
Each test should be able to run in isolation:
```typescript
// Good: Create fresh data in each test
beforeEach(() => {
  products = createMockProducts()
})

// Bad: Tests depend on shared state
let products = []
```

### 4. Write Descriptive Test Names
```typescript
// Good: Clear what's being tested
it('should display error message when product ID is invalid', () => {})

// Bad: Vague test name
it('should work', () => {})
```

## Coverage Goals
- **Unit Tests**: 90%+ code coverage
- **Integration Tests**: All critical paths
- **E2E Tests**: Main user journeys

## Debugging Tests

### Debug Jest Tests
```bash
# Run specific test file
npm test -- currency.test.ts

# Run tests matching pattern
npm test -- --testNamePattern="should convert"

# Run in watch mode
npm test -- --watch
```

### Debug Playwright Tests
```bash
# Run with headed browser
npm run test:e2e -- --headed

# Run specific test file
npm run test:e2e -- product-detail.spec.ts

# Debug with Playwright Inspector
PWDEBUG=1 npm run test:e2e
```

## Continuous Integration

### GitHub Actions Example
```yaml
name: Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm test
      - run: npx playwright install
      - run: npm run test:e2e
```

## Common Issues

### Issue: Tests timing out
**Solution**: Increase timeout in jest.config.js or test file:
```typescript
it('should load data', async () => {
  // ...
}, 10000) // 10 second timeout
```

### Issue: Flaky E2E tests
**Solution**: Add explicit waits:
```typescript
await page.waitForSelector('[data-testid="product-detail"]')
await expect(page.locator('h1')).toBeVisible()
```

### Issue: Module not found in tests
**Solution**: Check moduleNameMapper in jest.config.js:
```javascript
moduleNameMapper: {
  '^@/(.*)$': '<rootDir>/src/$1',
}
```

## Resources
- [Jest Documentation](https://jestjs.io/)
- [Testing Library](https://testing-library.com/)
- [Playwright Documentation](https://playwright.dev/)
- [Test Suite Document](./TEST_SUITE_PRODUCT_DETAIL.md)
