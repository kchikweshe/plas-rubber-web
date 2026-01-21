'use client'

import { useState, useEffect } from 'react'
import { useDevPanel } from '@/hooks/useDevPanel'
import DevPanel from '@/components/DevPanel'

/**
 * DevPanel Example Page
 *
 * This page demonstrates how to use the DevPanel component
 * for visual state debugging instead of console.log()
 *
 * Visit: http://localhost:3000/devpanel-example
 */
export default function DevPanelExamplePage() {
  // Example state
  const [count, setCount] = useState(0)
  const [text, setText] = useState('Hello DevPanel!')
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [user, setUser] = useState({ name: 'John Doe', email: 'john@example.com', role: 'admin' })
  const [items, setItems] = useState(['Item 1', 'Item 2', 'Item 3'])

  // Simulate data fetching
  const fetchProducts = async () => {
    setLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setProducts([
      { id: 1, name: 'Product A', price: 29.99, inStock: true },
      { id: 2, name: 'Product B', price: 49.99, inStock: false },
      { id: 3, name: 'Product C', price: 19.99, inStock: true },
    ])
    setLoading(false)
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  // Track state with DevPanel hook (will auto-register with GlobalDevPanel)
  const devState = useDevPanel('DevPanelExample', {
    count,
    text,
    products,
    productsCount: products.length,
    loading,
    user,
    items,
    timestamp: new Date().toISOString(),
  })

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-plas-darker p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg p-6 mb-8 text-white">
          <h1 className="text-3xl font-bold mb-2">DevPanel Example Page</h1>
          <p className="text-purple-100">
            Interact with the controls below and watch the DevPanel update in real-time!
          </p>
          <p className="text-sm text-purple-200 mt-2">
            💡 Look for the purple "<span className="font-mono">&lt;&gt; DevPanel</span>" button in the bottom-right corner
          </p>
        </div>

        {/* Controls Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Counter Control */}
          <div className="bg-white dark:bg-plas-dark rounded-lg shadow-lg p-6 border border-gray-200 dark:border-plas-gray-700">
            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Counter</h2>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setCount(count - 1)}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
              >
                -
              </button>
              <span className="text-3xl font-bold text-gray-900 dark:text-white">{count}</span>
              <button
                onClick={() => setCount(count + 1)}
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
              >
                +
              </button>
            </div>
            <button
              onClick={() => setCount(0)}
              className="mt-4 w-full px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
            >
              Reset
            </button>
          </div>

          {/* Text Input */}
          <div className="bg-white dark:bg-plas-dark rounded-lg shadow-lg p-6 border border-gray-200 dark:border-plas-gray-700">
            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Text Input</h2>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-plas-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 dark:bg-plas-gray-800 dark:text-white"
              placeholder="Type something..."
            />
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              Length: {text.length} characters
            </p>
          </div>

          {/* Products */}
          <div className="bg-white dark:bg-plas-dark rounded-lg shadow-lg p-6 border border-gray-200 dark:border-plas-gray-700">
            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Products</h2>
            <button
              onClick={fetchProducts}
              disabled={loading}
              className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition disabled:bg-gray-400"
            >
              {loading ? 'Loading...' : 'Fetch Products'}
            </button>
            <div className="mt-4 space-y-2">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="flex justify-between items-center p-2 bg-gray-50 dark:bg-plas-gray-800 rounded"
                >
                  <span className="text-sm text-gray-900 dark:text-white">{product.name}</span>
                  <span className="text-sm font-bold text-gray-900 dark:text-white">${product.price}</span>
                </div>
              ))}
            </div>
          </div>

          {/* User Info */}
          <div className="bg-white dark:bg-plas-dark rounded-lg shadow-lg p-6 border border-gray-200 dark:border-plas-gray-700">
            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">User Info</h2>
            <div className="space-y-3">
              <input
                type="text"
                value={user.name}
                onChange={(e) => setUser({ ...user, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-plas-gray-600 rounded-lg dark:bg-plas-gray-800 dark:text-white text-sm"
                placeholder="Name"
              />
              <input
                type="email"
                value={user.email}
                onChange={(e) => setUser({ ...user, email: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-plas-gray-600 rounded-lg dark:bg-plas-gray-800 dark:text-white text-sm"
                placeholder="Email"
              />
              <select
                value={user.role}
                onChange={(e) => setUser({ ...user, role: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-plas-gray-600 rounded-lg dark:bg-plas-gray-800 dark:text-white text-sm"
              >
                <option value="admin">Admin</option>
                <option value="user">User</option>
                <option value="guest">Guest</option>
              </select>
            </div>
          </div>

          {/* Array Operations */}
          <div className="bg-white dark:bg-plas-dark rounded-lg shadow-lg p-6 border border-gray-200 dark:border-plas-gray-700 md:col-span-2">
            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Array Operations</h2>
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setItems([...items, `Item ${items.length + 1}`])}
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
              >
                Add Item
              </button>
              <button
                onClick={() => setItems(items.slice(0, -1))}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                disabled={items.length === 0}
              >
                Remove Last
              </button>
              <button
                onClick={() => setItems([])}
                className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
              >
                Clear All
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {items.map((item, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-100 rounded-full text-sm"
                >
                  {item}
                </span>
              ))}
              {items.length === 0 && (
                <span className="text-gray-400 dark:text-gray-600 text-sm italic">
                  No items
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
          <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100 mb-3">
            🎯 How to Use DevPanel
          </h3>
          <ol className="space-y-2 text-blue-800 dark:text-blue-200 text-sm">
            <li>1. Look for the purple <span className="font-mono bg-blue-100 dark:bg-blue-800 px-2 py-1 rounded">&lt;&gt; DevPanel</span> button in the bottom-right corner</li>
            <li>2. Click it to open the DevPanel</li>
            <li>3. Interact with the controls above</li>
            <li>4. Watch the DevPanel update in real-time with all state changes</li>
            <li>5. Click on <span className="font-mono">▶</span> arrows to expand objects and arrays</li>
            <li>6. Drag the panel header to move it around</li>
            <li>7. Click <span className="font-mono">_</span> to minimize or <span className="font-mono">×</span> to close</li>
          </ol>
          <p className="mt-4 text-xs text-blue-700 dark:text-blue-300">
            💡 The DevPanel automatically hides in production builds and remembers its position!
          </p>
        </div>

        {/* Code Example */}
        <div className="mt-8 bg-gray-900 rounded-lg p-6 overflow-x-auto">
          <p className="text-gray-400 text-sm mb-2">Example code from this page:</p>
          <pre className="text-green-400 text-xs font-mono">
{`const devState = useDevPanel({
  count,
  text,
  products,
  productsCount: products.length,
  loading,
  user,
  items,
  timestamp: new Date().toISOString(),
})

<DevPanel state={devState} label="Example Page" />`}
          </pre>
        </div>
      </div>

      {/* DevPanel Component - Shows all tracked state */}
      <DevPanel state={devState} label="Example Page State" />
    </div>
  )
}
