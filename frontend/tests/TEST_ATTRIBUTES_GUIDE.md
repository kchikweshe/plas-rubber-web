# Test Attributes Guide

To make Playwright tests work properly, you need to add `data-testid` attributes to your components. Here's a guide for the PlasRubber platform.

## Product Card Component

```tsx
// src/components/ProductCard.tsx
export function ProductCard({ product }: { product: Product }) {
  return (
    <div data-testid="product-card" className="...">
      {/* Product Image */}
      <img
        data-testid="product-image"
        src={product.primaryImage}
        alt={product.name}
      />

      {/* Product Name */}
      <h3 data-testid="product-name">{product.name}</h3>

      {/* SKU */}
      <span data-testid="sku">{product.sku}</span>

      {/* Prices */}
      <div data-testid="price-container">
        {product.originalPrice && (
          <span data-testid="original-price">
            ${product.originalPrice.toFixed(2)}
          </span>
        )}
        <span data-testid="sale-price">
          ${product.price.toFixed(2)}
        </span>
      </div>

      {/* Stock Status */}
      <div data-testid="stock-status">
        {product.stockStatus === 'low_stock' && (
          <span data-testid="stock-warning">Low Stock</span>
        )}
        {product.stockStatus === 'out_of_stock' && (
          <span>Out of Stock</span>
        )}
        {product.stockStatus === 'in_stock' && (
          <span>In Stock</span>
        )}
      </div>

      {/* Badges */}
      {product.isNew && <span data-testid="badge-new">New</span>}
      {product.isOnSale && <span data-testid="badge-sale">Sale</span>}
      {product.isFeatured && <span data-testid="badge-featured">Featured</span>}
      {product.isBestseller && <span data-testid="badge-bestseller">Bestseller</span>}

      {/* Discount Badge */}
      {product.originalPrice && (
        <span data-testid="discount-badge">
          {getDiscountPercentage(product.originalPrice, product.price)}% OFF
        </span>
      )}
    </div>
  )
}
```

## Product Detail View Component

```tsx
// src/components/ProductDetailView.tsx
export function ProductDetailView({ product }: { product: Product }) {
  return (
    <div data-testid="product-detail" className="...">
      {/* Product Image */}
      <img
        data-testid="product-image"
        src={product.primaryImage}
        alt={product.name}
      />

      {/* Product Info */}
      <div>
        <h1 data-testid="product-title">{product.name}</h1>
        <span data-testid="sku">{product.sku}</span>

        {/* Description */}
        <p data-testid="product-description">{product.description}</p>

        {/* Prices */}
        <div data-testid="price-usd" className="...">
          ${product.price.toFixed(2)} USD
        </div>
        <div data-testid="price-zwg" className="...">
          {convertToZWG(product.price)} ZWG
        </div>

        {/* Original Price (if on sale) */}
        {product.originalPrice && (
          <div data-testid="original-price" className="line-through">
            ${product.originalPrice.toFixed(2)}
          </div>
        )}

        {/* Stock Status */}
        <div data-testid="stock-status">
          {getStockStatusLabel(product.stockStatus)}
        </div>

        {/* Variant Selector */}
        {product.hasVariants && (
          <select data-testid="variant-selector">
            {product.variants?.map((variant) => (
              <option
                key={variant.id}
                data-testid="variant-option"
                value={variant.id}
              >
                {variant.name} - ${variant.price.toFixed(2)}
              </option>
            ))}
          </select>
        )}

        {/* Specifications */}
        <div data-testid="specifications">
          <h3>Specifications</h3>
          {Object.entries(product.specifications || {}).map(([key, value]) => (
            <div key={key} data-testid={`spec-${key.toLowerCase().replace(/\s+/g, '-')}`}>
              <strong>{key}:</strong> {value}
            </div>
          ))}
        </div>

        {/* Checkout Button */}
        <button data-testid="checkout-button">
          Proceed to Checkout
        </button>

        {/* Badges */}
        <div data-testid="badges">
          {product.isNew && <span data-testid="badge-new">New</span>}
          {product.isOnSale && <span data-testid="badge-sale">Sale</span>}
          {product.isFeatured && <span data-testid="badge-featured">Featured</span>}
          {product.isBestseller && <span data-testid="badge-bestseller">Bestseller</span>}
        </div>
      </div>
    </div>
  )
}
```

## Product Grid Component

```tsx
// src/components/ProductGrid.tsx
export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div data-testid="product-grid" className="grid ...">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
```

## Filter Panel Component

```tsx
// src/components/FilterPanel.tsx
export function FilterPanel() {
  return (
    <div data-testid="filter-panel">
      {/* Search */}
      <input
        data-testid="search-input"
        type="text"
        placeholder="Search products..."
      />
      <button data-testid="search-button">Search</button>

      {/* Category Filters */}
      <div data-testid="category-filters">
        {categories.map((category) => (
          <button
            key={category.id}
            data-testid={`category-filter-${category.slug}`}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Price Range */}
      <div data-testid="price-filter">
        <input
          data-testid="price-min"
          type="number"
          placeholder="Min"
        />
        <input
          data-testid="price-max"
          type="number"
          placeholder="Max"
        />
      </div>

      {/* Stock Filter */}
      <select data-testid="stock-filter">
        <option value="">All Stock</option>
        <option value="in_stock">In Stock</option>
        <option value="low_stock">Low Stock</option>
        <option value="out_of_stock">Out of Stock</option>
      </select>
    </div>
  )
}
```

## Loading Skeleton Component

```tsx
// src/components/LoadingSkeleton.tsx
export function LoadingSkeleton() {
  return (
    <div data-testid="loading-skeleton" className="animate-pulse">
      <div className="bg-gray-200 h-48 rounded"></div>
      <div className="bg-gray-200 h-4 rounded mt-4"></div>
      <div className="bg-gray-200 h-4 rounded mt-2 w-3/4"></div>
    </div>
  )
}
```

## Error Message Component

```tsx
// src/components/ErrorMessage.tsx
export function ErrorMessage({ message }: { message: string }) {
  return (
    <div data-testid="error-message" className="bg-red-100 ...">
      <p>{message}</p>
      <button data-testid="retry-button">Retry</button>
    </div>
  )
}
```

## Products Page Component

```tsx
// src/app/products/page.tsx
export default function ProductsPage() {
  const { products, loading, error } = useProducts()

  if (loading) {
    return <LoadingSkeleton />
  }

  if (error) {
    return <ErrorMessage message={error.message} />
  }

  return (
    <div data-testid="products-page">
      <FilterPanel />

      {products.length === 0 ? (
        <div data-testid="empty-state">
          <p>No products found</p>
        </div>
      ) : (
        <ProductGrid products={products} />
      )}
    </div>
  )
}
```

## Naming Conventions

### Use Kebab Case
```tsx
data-testid="product-card"      // ✅ Good
data-testid="productCard"       // ❌ Bad
data-testid="product_card"      // ❌ Bad
```

### Be Specific
```tsx
data-testid="price-usd"         // ✅ Good - Specific
data-testid="price"             // ❌ Bad - Too generic
```

### Use Descriptive Names
```tsx
data-testid="badge-new"         // ✅ Good - Descriptive
data-testid="badge-1"           // ❌ Bad - Not descriptive
```

### Group Related Elements
```tsx
data-testid="stock-status"      // Container
data-testid="stock-warning"     // Specific state
data-testid="stock-indicator"   // Visual indicator
```

## Common Test IDs Reference

### Product Related
- `product-card` - Product card container
- `product-detail` - Product detail container
- `product-grid` - Product grid container
- `product-image` - Product image
- `product-name` - Product name/title
- `product-description` - Product description
- `product-title` - Product title on detail page

### Price Related
- `price-usd` - USD price
- `price-zwg` - ZWG price
- `original-price` - Original price (before discount)
- `sale-price` - Sale price
- `price-container` - Price container

### Badge Related
- `badge-new` - New product badge
- `badge-sale` - Sale badge
- `badge-featured` - Featured badge
- `badge-bestseller` - Bestseller badge
- `discount-badge` - Discount percentage badge

### Stock Related
- `stock-status` - Stock status container
- `stock-warning` - Low stock warning
- `stock-indicator` - Stock indicator

### Filter Related
- `filter-panel` - Filter panel container
- `search-input` - Search input field
- `search-button` - Search button
- `category-filters` - Category filters container
- `category-filter-{slug}` - Individual category filter
- `price-filter` - Price filter container
- `price-min` - Minimum price input
- `price-max` - Maximum price input
- `stock-filter` - Stock status filter

### State Related
- `loading-skeleton` - Loading skeleton
- `error-message` - Error message container
- `retry-button` - Retry button
- `empty-state` - Empty state message

### Action Related
- `checkout-button` - Checkout button
- `add-to-cart-button` - Add to cart button
- `variant-selector` - Variant selector dropdown
- `variant-option` - Individual variant option

### Specification Related
- `specifications` - Specifications container
- `spec-{key}` - Individual specification (e.g., `spec-diameter`)

## Tips

1. **Add test IDs early** - Add them when creating components
2. **Use constants** - Define test IDs as constants to avoid typos
3. **Document new IDs** - Update this guide when adding new test IDs
4. **Keep them stable** - Don't change test IDs unless necessary
5. **Test in isolation** - Each test ID should be unique within its context

## Example Constants File

```typescript
// src/lib/testIds.ts
export const TEST_IDS = {
  // Product
  PRODUCT_CARD: 'product-card',
  PRODUCT_DETAIL: 'product-detail',
  PRODUCT_IMAGE: 'product-image',
  PRODUCT_NAME: 'product-name',

  // Price
  PRICE_USD: 'price-usd',
  PRICE_ZWG: 'price-zwg',
  ORIGINAL_PRICE: 'original-price',

  // Badges
  BADGE_NEW: 'badge-new',
  BADGE_SALE: 'badge-sale',
  BADGE_FEATURED: 'badge-featured',

  // Actions
  CHECKOUT_BUTTON: 'checkout-button',
  RETRY_BUTTON: 'retry-button',
} as const

// Usage in component:
<button data-testid={TEST_IDS.CHECKOUT_BUTTON}>Checkout</button>
```
