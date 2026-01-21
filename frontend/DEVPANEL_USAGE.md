# DevPanel Usage Guide

The DevPanel is a development-only component that displays state values on the screen, eliminating the need to constantly check the console for logs.

## Features

- 🎯 **Visual State Inspection**: See your component state in real-time
- 🔍 **Expandable Objects/Arrays**: Drill down into nested data structures
- 📌 **Draggable**: Position the panel anywhere on screen
- 💾 **Persistent**: Panel position and state saved to localStorage
- 🎨 **Syntax Highlighting**: Color-coded values for easy reading
- 🚀 **Development Only**: Automatically disabled in production builds

## Basic Usage

### Option 1: Auto-register with Global DevPanel (RECOMMENDED)

The easiest way - your state automatically appears in the Global DevPanel:

```tsx
'use client'
import { useDevPanel } from '@/hooks/useDevPanel'

export default function MyPage() {
  const [count, setCount] = useState(0)
  const [user, setUser] = useState({ name: 'John', age: 30 })

  // Track state with the hook - automatically registers with GlobalDevPanel
  useDevPanel('MyPage', {
    count,
    user,
    isLoading: false,
    error: null
  })

  return (
    <div>
      {/* Your component content */}
      <button onClick={() => setCount(count + 1)}>Increment</button>
      {/* State is visible in Global DevPanel - no need to add a DevPanel component! */}
    </div>
  )
}
```

### Option 2: Using a local DevPanel

If you want a dedicated panel for this page:

```tsx
'use client'
import { useDevPanel } from '@/hooks/useDevPanel'
import DevPanel from '@/components/DevPanel'

export default function MyPage() {
  const [count, setCount] = useState(0)
  const [user, setUser] = useState({ name: 'John', age: 30 })

  // Track state with the hook (disable auto-register to avoid duplicates)
  const devState = useDevPanel('MyPage', {
    count,
    user,
    isLoading: false,
    error: null
  }, { autoRegister: false })

  return (
    <div>
      {/* Your component content */}
      <button onClick={() => setCount(count + 1)}>Increment</button>

      {/* DevPanel displays the tracked state */}
      <DevPanel state={devState} label="MyPage State" />
    </div>
  )
}
```

### Option 2: Direct state passing

```tsx
'use client'
import DevPanel from '@/components/DevPanel'

export default function ProductPage() {
  const { data: products, isLoading, error } = useProducts()
  const [selectedProduct, setSelectedProduct] = useState(null)

  return (
    <div>
      {/* Your component content */}

      <DevPanel
        state={{
          products,
          isLoading,
          error,
          selectedProduct,
          productsCount: products?.length || 0
        }}
        label="Product Page"
      />
    </div>
  )
}
```

### Option 3: Merging multiple state objects

```tsx
'use client'
import { useMergedDevState } from '@/hooks/useDevPanel'
import DevPanel from '@/components/DevPanel'

export default function Dashboard() {
  const { user, isAuthenticated } = useAuth()
  const { products, loading: productsLoading } = useProducts()
  const { categories, loading: categoriesLoading } = useCategories()

  // Merge multiple state sources with labels
  const devState = useMergedDevState(
    { label: 'Auth', state: { user, isAuthenticated } },
    { label: 'Products', state: { products, loading: productsLoading } },
    { label: 'Categories', state: { categories, loading: categoriesLoading } }
  )

  return (
    <div>
      {/* Your component content */}

      <DevPanel state={devState} label="Dashboard State" />
    </div>
  )
}
```

## Global DevPanel

A global DevPanel is already integrated in `ClientLayout.tsx` and available on all pages. However, it's better to add page-specific DevPanels to track relevant state.

## DevPanel Controls

- **Toggle Button**: Click the purple `<> DevPanel` button in bottom-right to open
- **Minimize/Maximize**: Use the `_` button in the header
- **Close**: Use the `×` button in the header
- **Drag**: Click and drag the header to reposition
- **Expand/Collapse**: Click the `▶` or `▼` arrows next to objects/arrays

## Value Display

The DevPanel color-codes values for easy identification:

- 🟢 **Strings**: Green with quotes
- 🔵 **Numbers**: Blue
- 🟣 **Booleans**: Purple
- ⚪ **Null/Undefined**: Gray
- 🟠 **Functions**: Orange italic
- 📦 **Objects**: Expandable with key count
- 📋 **Arrays**: Expandable with length

## Example: Complete Page with DevPanel

```tsx
'use client'
import { useState, useEffect } from 'react'
import { useDevPanel } from '@/hooks/useDevPanel'
import DevPanel from '@/components/DevPanel'

export default function ExamplePage() {
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState({ category: 'all', search: '' })

  useEffect(() => {
    // Fetch products
    fetchProducts()
  }, [filter])

  const fetchProducts = async () => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/products')
      const data = await response.json()
      setProducts(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  // Track all relevant state
  const devState = useDevPanel({
    products,
    productsCount: products.length,
    isLoading,
    error,
    filter,
    timestamp: new Date().toISOString()
  })

  return (
    <div className="p-8">
      <h1>Products</h1>

      <input
        type="text"
        placeholder="Search..."
        value={filter.search}
        onChange={(e) => setFilter({ ...filter, search: e.target.value })}
      />

      {isLoading && <div>Loading...</div>}
      {error && <div>Error: {error}</div>}

      <div className="grid grid-cols-3 gap-4">
        {products.map(product => (
          <div key={product.id}>{product.name}</div>
        ))}
      </div>

      {/* DevPanel at the end */}
      <DevPanel state={devState} label="Products Page" />
    </div>
  )
}
```

## Tips

1. **Add DevPanel at the end of your component** - This ensures it's rendered on top
2. **Only track relevant state** - Don't include heavy computed values or functions
3. **Use descriptive labels** - Name your panels based on the page/component
4. **Multiple panels per page** - You can add multiple DevPanels for different sections
5. **Keyboard shortcut** - Press Ctrl/Cmd + D to quickly toggle (coming soon)

## Production Behavior

The DevPanel **automatically hides in production builds**. No need to conditionally render it or remove it before deployment. It checks `process.env.NODE_ENV === 'development'` internally.

## Troubleshooting

### DevPanel not showing
- Make sure you're in development mode (`npm run dev`)
- Check that the toggle button appears in bottom-right
- Clear localStorage if panel state is corrupted: `localStorage.clear()`

### State not updating
- Ensure you're passing the state object directly, not a static reference
- Use the `useDevPanel` hook for automatic change tracking
- Check that your component re-renders when state changes

### Panel position lost
- The panel saves its position to localStorage
- If position is off-screen, click the toggle button to reset it
- Manually clear: `localStorage.removeItem('devPanel_position')`
