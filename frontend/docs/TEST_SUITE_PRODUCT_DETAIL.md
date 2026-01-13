# Test Suite Document: Product Detail Feature

## Feature Overview
When a user clicks on a product card, display a product detail page/modal showing:
- Product image
- Product description
- Price in USD
- Price in ZWG (Zimbabwean Gold currency)
- Link to checkout

## Test Strategy
- **Approach**: Test-Driven Development (TDD)
- **Frontend Testing**: Jest (unit tests) + Playwright (E2E tests)
- **Backend Testing**: Jest (unit + integration tests)
- **Principles**: SOLID principles applied throughout

## Architecture Components

### Frontend Components (SOLID Principles Applied)
1. **ProductDetailView** - Single Responsibility: Display product details
2. **CurrencyConverter** - Single Responsibility: Currency conversion logic
3. **CheckoutButton** - Single Responsibility: Checkout navigation
4. **PriceDisplay** - Open/Closed: Extensible for new currencies
5. **ProductDetailService** - Dependency Inversion: API abstraction

### Backend Components
1. **ProductController** - Single Responsibility: Handle product requests
2. **CurrencyService** - Single Responsibility: Currency conversion
3. **ProductRepository** - Interface Segregation: Data access layer

---

## Unit Tests - Frontend

### Test Suite 1: CurrencyConverter Utility
**File**: `frontend/src/lib/__tests__/currency.test.ts`

#### Test Case 1.1: Convert USD to ZWG
- **Preconditions**: Exchange rate is available
- **Input**: `convertCurrency(100, 'USD', 'ZWG')`
- **Expected Output**: Correct ZWG amount based on current rate
- **Actual Output**: [To be determined during test run]
- **Status**: Pending

#### Test Case 1.2: Handle invalid currency codes
- **Preconditions**: Invalid currency code provided
- **Input**: `convertCurrency(100, 'USD', 'INVALID')`
- **Expected Output**: Throw error with message "Invalid currency code"
- **Actual Output**: [To be determined during test run]
- **Status**: Pending

#### Test Case 1.3: Handle zero amount
- **Preconditions**: None
- **Input**: `convertCurrency(0, 'USD', 'ZWG')`
- **Expected Output**: 0
- **Actual Output**: [To be determined during test run]
- **Status**: Pending

#### Test Case 1.4: Handle negative amounts
- **Preconditions**: None
- **Input**: `convertCurrency(-100, 'USD', 'ZWG')`
- **Expected Output**: Throw error with message "Amount must be positive"
- **Actual Output**: [To be determined during test run]
- **Status**: Pending

---

### Test Suite 2: PriceDisplay Component
**File**: `frontend/src/components/__tests__/PriceDisplay.test.tsx`

#### Test Case 2.1: Display USD price correctly
- **Preconditions**: Component receives valid USD price
- **Input**: `<PriceDisplay amount={99.99} currency="USD" />`
- **Expected Output**: Renders "$99.99"
- **Actual Output**: [To be determined during test run]
- **Status**: Pending

#### Test Case 2.2: Display ZWG price correctly
- **Preconditions**: Component receives valid ZWG price
- **Input**: `<PriceDisplay amount={5000} currency="ZWG" />`
- **Expected Output**: Renders "ZWG 5,000.00"
- **Actual Output**: [To be determined during test run]
- **Status**: Pending

#### Test Case 2.3: Handle missing price prop
- **Preconditions**: Component receives undefined price
- **Input**: `<PriceDisplay amount={undefined} currency="USD" />`
- **Expected Output**: Renders "Price unavailable"
- **Actual Output**: [To be determined during test run]
- **Status**: Pending

---

### Test Suite 3: ProductDetailView Component
**File**: `frontend/src/components/__tests__/ProductDetailView.test.tsx`

#### Test Case 3.1: Render product details correctly
- **Preconditions**: Valid product data is provided
- **Input**:
  ```typescript
  <ProductDetailView product={{
    id: '1',
    name: 'PVC Pipe',
    description: 'High quality PVC pipe',
    price: 25.99,
    image: '/images/pvc.jpg'
  }} />
  ```
- **Expected Output**:
  - Product name is visible
  - Product description is visible
  - Product image is rendered with correct src
  - USD price is displayed
  - ZWG price is displayed
  - Checkout button is present
- **Actual Output**: [To be determined during test run]
- **Status**: Pending

#### Test Case 3.2: Show loading state
- **Preconditions**: Product data is being fetched
- **Input**: `<ProductDetailView loading={true} />`
- **Expected Output**: Loading skeleton is displayed
- **Actual Output**: [To be determined during test run]
- **Status**: Pending

#### Test Case 3.3: Show error state
- **Preconditions**: Product fetch failed
- **Input**: `<ProductDetailView error="Product not found" />`
- **Expected Output**: Error message is displayed
- **Actual Output**: [To be determined during test run]
- **Status**: Pending

#### Test Case 3.4: Handle missing product description
- **Preconditions**: Product has no description
- **Input**: Product object with `description: null`
- **Expected Output**: No description section is rendered
- **Actual Output**: [To be determined during test run]
- **Status**: Pending

---

### Test Suite 4: CheckoutButton Component
**File**: `frontend/src/components/__tests__/CheckoutButton.test.tsx`

#### Test Case 4.1: Navigate to checkout on click
- **Preconditions**: User is on product detail page
- **Input**: User clicks checkout button
- **Expected Output**: Navigation to `/checkout?productId=123`
- **Actual Output**: [To be determined during test run]
- **Status**: Pending

#### Test Case 4.2: Disable button when product unavailable
- **Preconditions**: Product is out of stock
- **Input**: `<CheckoutButton productId="123" disabled={true} />`
- **Expected Output**: Button is disabled with appropriate styling
- **Actual Output**: [To be determined during test run]
- **Status**: Pending

---

## Integration Tests - Frontend

### Test Suite 5: Product Detail Page Integration
**File**: `frontend/src/app/product/__tests__/ProductDetailPage.test.tsx`

#### Test Case 5.1: Load product detail from API
- **Preconditions**: API returns valid product data
- **Input**: Navigate to `/product/123`
- **Expected Output**:
  - API is called with correct product ID
  - Product details are displayed
  - Both USD and ZWG prices are shown
- **Actual Output**: [To be determined during test run]
- **Status**: Pending

#### Test Case 5.2: Handle API error
- **Preconditions**: API returns 404 error
- **Input**: Navigate to `/product/999`
- **Expected Output**: Error message "Product not found" is displayed
- **Actual Output**: [To be determined during test run]
- **Status**: Pending

#### Test Case 5.3: Handle API timeout
- **Preconditions**: API request times out
- **Input**: Navigate to product page with slow network
- **Expected Output**:
  - Loading state shows for reasonable time
  - Error message appears after timeout
- **Actual Output**: [To be determined during test run]
- **Status**: Pending

---

## E2E Tests - Playwright

### Test Suite 6: Product Detail User Flow
**File**: `frontend/tests/e2e/product-detail.spec.ts`

#### Test Case 6.1: Complete user journey from card to checkout
- **Preconditions**: User is on products page
- **Input**:
  1. User clicks on first product card
  2. Product detail page/modal opens
  3. User views product information
  4. User clicks checkout button
- **Expected Output**:
  - Product detail opens smoothly
  - All product information is visible
  - Prices are displayed in both currencies
  - User is redirected to checkout page
- **Actual Output**: [To be determined during test run]
- **Status**: Pending

#### Test Case 6.2: Close product detail modal
- **Preconditions**: Product detail modal is open
- **Input**: User clicks close button or presses ESC
- **Expected Output**: Modal closes and returns to products page
- **Actual Output**: [To be determined during test run]
- **Status**: Pending

#### Test Case 6.3: Responsive behavior on mobile
- **Preconditions**: User is on mobile device
- **Input**: User taps product card
- **Expected Output**:
  - Product detail opens in full-screen view
  - All elements are properly sized for mobile
  - Touch interactions work correctly
- **Actual Output**: [To be determined during test run]
- **Status**: Pending

---

## Unit Tests - Backend

### Test Suite 7: ProductController
**File**: `backend/src/controllers/__tests__/product.controller.test.ts`

#### Test Case 7.1: Get product by ID
- **Preconditions**: Product exists in database
- **Input**: `GET /api/products/123`
- **Expected Output**:
  - Status: 200
  - Response body contains product with ID 123
  - Response includes all required fields
- **Actual Output**: [To be determined during test run]
- **Status**: Pending

#### Test Case 7.2: Handle non-existent product
- **Preconditions**: Product does not exist
- **Input**: `GET /api/products/999`
- **Expected Output**:
  - Status: 404
  - Response: `{ error: "Product not found" }`
- **Actual Output**: [To be determined during test run]
- **Status**: Pending

#### Test Case 7.3: Validate product ID format
- **Preconditions**: Invalid ID format provided
- **Input**: `GET /api/products/invalid-id`
- **Expected Output**:
  - Status: 400
  - Response: `{ error: "Invalid product ID format" }`
- **Actual Output**: [To be determined during test run]
- **Status**: Pending

---

### Test Suite 8: CurrencyService (Backend)
**File**: `backend/src/services/__tests__/currency.service.test.ts`

#### Test Case 8.1: Get current exchange rate
- **Preconditions**: Exchange rate API is accessible
- **Input**: `getExchangeRate('USD', 'ZWG')`
- **Expected Output**: Valid exchange rate number
- **Actual Output**: [To be determined during test run]
- **Status**: Pending

#### Test Case 8.2: Cache exchange rates
- **Preconditions**: Exchange rate fetched once
- **Input**: Call `getExchangeRate('USD', 'ZWG')` twice
- **Expected Output**:
  - First call hits API
  - Second call uses cached value
  - API called only once
- **Actual Output**: [To be determined during test run]
- **Status**: Pending

#### Test Case 8.3: Handle exchange rate API failure
- **Preconditions**: Exchange rate API is down
- **Input**: `getExchangeRate('USD', 'ZWG')`
- **Expected Output**:
  - Falls back to default rate
  - Logs warning
- **Actual Output**: [To be determined during test run]
- **Status**: Pending

---

## Integration Tests - Backend

### Test Suite 9: Product API Integration
**File**: `backend/src/__tests__/integration/product.integration.test.ts`

#### Test Case 9.1: Full product retrieval flow
- **Preconditions**: Database is seeded with test data
- **Input**: HTTP GET request to `/api/products/123`
- **Expected Output**:
  - Status: 200
  - Product data matches database
  - Response time < 500ms
- **Actual Output**: [To be determined during test run]
- **Status**: Pending

#### Test Case 9.2: Product with currency conversion
- **Preconditions**: Product exists, currency service is available
- **Input**: `GET /api/products/123?currency=ZWG`
- **Expected Output**:
  - Status: 200
  - Price is converted to ZWG
  - Original USD price also included
- **Actual Output**: [To be determined during test run]
- **Status**: Pending

---

## Test Coverage Goals
- **Unit Tests**: 90% code coverage
- **Integration Tests**: All critical paths covered
- **E2E Tests**: Major user journeys covered

## Test Execution Order
1. Unit tests (frontend utilities and components)
2. Unit tests (backend services and controllers)
3. Integration tests (frontend API integration)
4. Integration tests (backend full flow)
5. E2E tests (complete user journeys)

## Definition of Done
- [ ] All tests written before implementation
- [ ] All tests pass
- [ ] Code coverage meets 90% threshold
- [ ] SOLID principles verified in code review
- [ ] E2E tests pass in CI/CD pipeline
- [ ] Performance benchmarks met (< 500ms response time)
- [ ] Accessibility tests pass
- [ ] Documentation updated

## Notes
- Exchange rates will be cached for 1 hour
- ZWG currency format: "ZWG X,XXX.XX"
- Product images should have fallback for missing images
- All monetary calculations use 2 decimal precision
