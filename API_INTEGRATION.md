# API Integration Documentation

## Overview

The PlasRubber frontend is now fully integrated with the Django REST API backend using the service layer pattern and custom React hooks.

## Architecture

### Backend (Django)
- **API Endpoint**: `http://localhost:8000/api`
- **Pagination**: Enabled with 10 items per page
- **CORS**: Configured to allow requests from frontend
- **Authentication**: JWT-based (currently set to AllowAny for development)

### Frontend (Next.js)
- **API Client**: Centralized client for all HTTP requests
- **Service Layer**: Business logic separated into service classes
- **Custom Hooks**: React hooks for data fetching with loading/error states
- **Type Safety**: TypeScript interfaces throughout

## File Structure

```
frontend/
├── src/
│   ├── lib/
│   │   ├── api/
│   │   │   ├── client.ts              # Base API client
│   │   │   └── services/
│   │   │       ├── productService.ts  # Product API service
│   │   │       └── categoryService.ts # Category API service
│   │   └── types.ts                   # Shared TypeScript types
│   └── hooks/
│       ├── useProducts.ts             # Product fetching hooks
│       ├── useProduct.ts              # Single product hook
│       └── useCategories.ts           # Category hooks
```

## API Client

### Base Client (`lib/api/client.ts`)

The `ApiClient` class provides methods for HTTP operations:

```typescript
import { apiClient } from '@/lib/api/client'

// GET request
const data = await apiClient.get('/products/', { page: 1 })

// POST request
const newProduct = await apiClient.post('/products/', productData)
```

Features:
- Automatic error handling
- Type-safe responses
- Configurable base URL via environment variable

## Service Layer

### Product Service (`lib/api/services/productService.ts`)

```typescript
import { productService } from '@/lib/api/services/productService'

// Get all products with filters
const products = await productService.getProducts({
  category: 1,
  min_price: 10,
  max_price: 100,
  is_featured: true,
  ordering: '-created_at',
  page: 1,
  page_size: 10
})

// Get single product
const product = await productService.getProduct(21)

// Get featured products
const featured = await productService.getFeaturedProducts(8)

// Search products
const results = await productService.searchProducts('plastic')
```

### Category Service (`lib/api/services/categoryService.ts`)

```typescript
import { categoryService } from '@/lib/api/services/categoryService'

// Get all categories
const categories = await categoryService.getCategories()

// Get category by slug
const category = await categoryService.getCategoryBySlug('plastics')

// Get category tree
const tree = await categoryService.getCategoryTree()
```

## Custom React Hooks

### useProducts

Fetches a list of products with filters:

```typescript
import { useProducts } from '@/hooks/useProducts'

function ProductList() {
  const { products, loading, error, totalCount, hasNext, refetch } = useProducts({
    category: 1,
    page: 1,
    page_size: 10
  })

  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error.message}</div>

  return (
    <div>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
      {hasNext && <button onClick={() => refetch()}>Load More</button>}
    </div>
  )
}
```

### useFeaturedProducts

Fetches featured products:

```typescript
import { useFeaturedProducts } from '@/hooks/useProducts'

function HomePage() {
  const { products, loading } = useFeaturedProducts(8)
  // ...
}
```

### useNewArrivals

Fetches new arrival products:

```typescript
import { useNewArrivals } from '@/hooks/useProducts'

function HomePage() {
  const { products, loading } = useNewArrivals(4)
  // ...
}
```

### useProduct

Fetches a single product by ID:

```typescript
import { useProduct } from '@/hooks/useProduct'

function ProductDetail({ id }: { id: number }) {
  const { product, loading, error, refetch } = useProduct(id)

  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error.message}</div>
  if (!product) return <div>Product not found</div>

  return <div>{product.name}</div>
}
```

### useCategories

Fetches all categories or category tree:

```typescript
import { useCategories, useCategoryTree } from '@/hooks/useCategories'

function CategoryNav() {
  const { categories, loading } = useCategories()
  // ...
}

function CategoryTreeView() {
  const { tree, loading } = useCategoryTree()
  // ...
}
```

## Environment Variables

Add to `.env.local`:

```bash
# Django Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

## Updated Components

The following components have been updated to use the API:

1. **Homepage** ([src/app/page.tsx](src/app/page.tsx))
   - Uses `useFeaturedProducts` for featured products section
   - Uses `useNewArrivals` for new arrivals section

2. **Products Page** ([src/app/products/page.tsx](src/app/products/page.tsx))
   - Uses `useProducts` with filtering and pagination
   - Supports sorting, price filtering, and category filtering

3. **Product Detail Page** ([src/app/product/[id]/page.tsx](src/app/product/[id]/page.tsx))
   - Uses `useProduct` to fetch single product by ID
   - Shows loading and error states

## API Endpoints

### Products

- `GET /api/products/` - List products (paginated)
  - Query params: `page`, `page_size`, `category`, `min_price`, `max_price`, `is_featured`, `ordering`, `search`
- `GET /api/products/{id}/` - Get product by ID
- `GET /api/products/featured/` - Get featured products
- `GET /api/products/on_sale/` - Get products on sale
- `GET /api/products/new_arrivals/` - Get new arrivals

### Categories

- `GET /api/categories/` - List all categories
- `GET /api/categories/{id}/` - Get category by ID
- `GET /api/categories/tiers/` - Get category hierarchy

## Testing

Run the integration test:

```bash
cd frontend
node test-api-integration.js
```

Expected output:
```
🚀 Starting API Integration Tests
==================================================

✅ Products endpoint responding
✅ Categories endpoint responding
✅ Single product endpoint responding
✅ Product filtering working

==================================================

✅ All tests passed! (4/4)

🎉 API integration is working correctly!
```

## Running the Application

1. **Start Django backend**:
   ```bash
   cd backend
   python manage.py runserver
   ```

2. **Start Next.js frontend** (in separate terminal):
   ```bash
   cd frontend
   npm run dev
   ```

3. **Access the application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000/api
   - Django Admin: http://localhost:8000/admin

## Error Handling

All hooks and services include error handling:

```typescript
const { products, loading, error } = useProducts()

if (error) {
  console.error('API Error:', error.message)
  if (error.status === 404) {
    // Handle not found
  }
  if (error.errors) {
    // Handle validation errors
    console.log(error.errors)
  }
}
```

## Type Safety

All API responses are typed:

```typescript
interface Product {
  id: number
  name: string
  price: number
  original_price?: number
  images?: ProductImage[]
  category: Category
  stock_status: string
  // ...
}

interface PaginatedResponse<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}
```

## Next Steps

1. Add authentication integration
2. Implement cart functionality with API
3. Add product reviews
4. Implement wishlist with API persistence
5. Add search functionality with API
6. Implement category filtering on products page

## Notes

- CORS is currently set to allow all origins for development
- Authentication is set to `AllowAny` for development
- Pagination is set to 10 items per page
- All API calls use `cache: 'no-store'` to prevent stale data
