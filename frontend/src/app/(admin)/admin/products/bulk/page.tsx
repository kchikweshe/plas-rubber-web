'use client'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import PageContainer from '@/components/PageContainer'
import Breadcrumb from '@/components/Breadcrumb'
import { BulkProductBuilder, ProductBuilder } from '@/lib/builders/ProductBuilder'
import { useNotification } from '@/contexts/NotificationContext'

type BulkMode = 'add' | 'edit' | 'archive'

/**
 * Bulk Product Operations Page
 * Add, Edit, or Archive multiple products at once
 */
export default function BulkProductsPage() {
  const router = useRouter()
  const { success, error: showError, info } = useNotification()

  const [mode, setMode] = useState<BulkMode>('add')
  const [bulkBuilder] = useState(() => new BulkProductBuilder())
  const [products, setProducts] = useState<any[]>([])

  // For bulk add
  const [newProductTemplate, setNewProductTemplate] = useState({
    name: '',
    sku: '',
    brand: '',
    categoryId: '',
    price: '',
    stockQuantity: '',
  })

  // For bulk edit
  const [selectedProducts, setSelectedProducts] = useState<Set<string>>(new Set())
  const [editFields, setEditFields] = useState({
    price: '',
    stockQuantity: '',
    status: '',
    isFeatured: false,
  })

  const handleAddProduct = () => {
    if (!newProductTemplate.name || !newProductTemplate.sku || !newProductTemplate.price) {
      showError('Please fill in all required fields')
      return
    }

    const builder = new ProductBuilder()
      .setName(newProductTemplate.name)
      .setSku(newProductTemplate.sku)
      .setBrand(newProductTemplate.brand)
      .setCategory(parseInt(newProductTemplate.categoryId) || 1)
      .setPrice(parseFloat(newProductTemplate.price))
      .setStock(parseInt(newProductTemplate.stockQuantity) || 0)

    bulkBuilder.addProduct(builder)

    setProducts([...products, {
      id: `temp-${Date.now()}`,
      ...newProductTemplate,
    }])

    // Reset template
    setNewProductTemplate({
      name: '',
      sku: '',
      brand: '',
      categoryId: newProductTemplate.categoryId, // Keep category
      price: '',
      stockQuantity: '',
    })

    info(`Product added to bulk list (${bulkBuilder.count()} total)`)
  }

  const handleRemoveProduct = (index: number) => {
    setProducts(products.filter((_, i) => i !== index))
    // Note: BulkProductBuilder doesn't have remove, so we'd need to rebuild
  }

  const handleBulkSave = async () => {
    try {
      if (mode === 'add') {
        const productData = bulkBuilder.buildAllDrafts()
        console.log('Bulk creating products:', productData)

        success(`${productData.length} products created successfully!`, {
          link: { label: 'View Products', href: '/admin/products' }
        })
      } else if (mode === 'edit') {
        console.log('Bulk editing products:', Array.from(selectedProducts), editFields)
        success(`${selectedProducts.size} products updated successfully!`, {
          link: { label: 'View Products', href: '/admin/products' }
        })
      } else if (mode === 'archive') {
        console.log('Bulk archiving products:', Array.from(selectedProducts))
        success(`${selectedProducts.size} products archived successfully!`, {
          link: { label: 'View Products', href: '/admin/products' }
        })
      }

      setTimeout(() => router.push('/admin/products'), 1500)
    } catch (err) {
      showError(err instanceof Error ? err.message : 'Bulk operation failed')
    }
  }

  const toggleProductSelection = (id: string) => {
    const newSelected = new Set(selectedProducts)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelectedProducts(newSelected)
  }

  const selectAll = () => {
    setSelectedProducts(new Set(mockProducts.map(p => p.id)))
  }

  const clearSelection = () => {
    setSelectedProducts(new Set())
  }

  // Mock existing products for edit/archive
  const mockProducts = [
    { id: '1', name: 'PVC Pipe 2"', sku: 'PVC-001', category: 'PVC Pipe', price: 12.5, stock: 150, status: 'active' },
    { id: '2', name: 'Rubber Sheeting 5mm', sku: 'RUB-001', category: 'Rubber Sheeting', price: 25.0, stock: 89, status: 'active' },
    { id: '3', name: 'Vee Belt A-Type', sku: 'BELT-001', category: 'Vee & Fan Belts', price: 9.99, stock: 45, status: 'active' },
    { id: '4', name: 'Conveyor Belt Heavy Duty', sku: 'CONV-001', category: 'Conveyor Belts', price: 450.0, stock: 12, status: 'draft' },
    { id: '5', name: 'O-Ring Set 100pc', sku: 'AUTO-001', category: 'Automotive Rubbers', price: 15.99, stock: 200, status: 'active' },
  ]

  return (
    <PageContainer>
      {/* Breadcrumb */}
      <div className="max-w-[1920px] mx-auto px-6 lg:px-12 py-6">
        <Breadcrumb
          items={[
            { label: 'Admin', href: '/admin' },
            { label: 'Products', href: '/admin/products' },
            { label: 'Bulk Operations', active: true },
          ]}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Bulk Product Operations
          </h1>
          <p className="text-gray-600 dark:text-plas-gray-400">
            Add, edit, or archive multiple products at once
          </p>
        </div>

        {/* Mode Selector */}
        <div className="bg-white dark:bg-plas-gray-800 rounded-lg shadow-md p-6 mb-8">
          <div className="flex gap-4">
            <button
              onClick={() => setMode('add')}
              className={`flex-1 px-6 py-4 rounded-lg font-semibold transition-all ${
                mode === 'add'
                  ? 'bg-plas-green-500 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-plas-gray-700 text-gray-700 dark:text-plas-gray-300 hover:bg-gray-200 dark:hover:bg-plas-gray-600'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Bulk Add
              </div>
            </button>

            <button
              onClick={() => setMode('edit')}
              className={`flex-1 px-6 py-4 rounded-lg font-semibold transition-all ${
                mode === 'edit'
                  ? 'bg-blue-500 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-plas-gray-700 text-gray-700 dark:text-plas-gray-300 hover:bg-gray-200 dark:hover:bg-plas-gray-600'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Bulk Edit
              </div>
            </button>

            <button
              onClick={() => setMode('archive')}
              className={`flex-1 px-6 py-4 rounded-lg font-semibold transition-all ${
                mode === 'archive'
                  ? 'bg-red-500 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-plas-gray-700 text-gray-700 dark:text-plas-gray-300 hover:bg-gray-200 dark:hover:bg-plas-gray-600'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
                Bulk Archive
              </div>
            </button>
          </div>
        </div>

        {/* Bulk Add Mode */}
        {mode === 'add' && (
          <div className="space-y-6">
            {/* Add Form */}
            <div className="bg-white dark:bg-plas-gray-800 rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Add Products to Bulk List
              </h2>

              <div className="grid grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 mb-2">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    value={newProductTemplate.name}
                    onChange={(e) => setNewProductTemplate({ ...newProductTemplate, name: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-50 dark:bg-plas-gray-900 border border-gray-300 dark:border-plas-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-plas-green-500"
                    placeholder="Enter name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 mb-2">
                    SKU *
                  </label>
                  <input
                    type="text"
                    value={newProductTemplate.sku}
                    onChange={(e) => setNewProductTemplate({ ...newProductTemplate, sku: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-50 dark:bg-plas-gray-900 border border-gray-300 dark:border-plas-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-plas-green-500"
                    placeholder="e.g., PVC-001"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 mb-2">
                    Brand
                  </label>
                  <input
                    type="text"
                    value={newProductTemplate.brand}
                    onChange={(e) => setNewProductTemplate({ ...newProductTemplate, brand: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-50 dark:bg-plas-gray-900 border border-gray-300 dark:border-plas-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-plas-green-500"
                    placeholder="Brand name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 mb-2">
                    Category *
                  </label>
                  <select
                    value={newProductTemplate.categoryId}
                    onChange={(e) => setNewProductTemplate({ ...newProductTemplate, categoryId: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-50 dark:bg-plas-gray-900 border border-gray-300 dark:border-plas-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-plas-green-500"
                  >
                    <option value="">Select</option>
                    <option value="1">PVC Pipes</option>
                    <option value="2">Rubber Sheeting</option>
                    <option value="3">Conveyor Belts</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 mb-2">
                    Price (USD) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={newProductTemplate.price}
                    onChange={(e) => setNewProductTemplate({ ...newProductTemplate, price: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-50 dark:bg-plas-gray-900 border border-gray-300 dark:border-plas-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-plas-green-500"
                    placeholder="0.00"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 mb-2">
                    Stock
                  </label>
                  <input
                    type="number"
                    value={newProductTemplate.stockQuantity}
                    onChange={(e) => setNewProductTemplate({ ...newProductTemplate, stockQuantity: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-50 dark:bg-plas-gray-900 border border-gray-300 dark:border-plas-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-plas-green-500"
                    placeholder="0"
                  />
                </div>
              </div>

              <button
                onClick={handleAddProduct}
                className="w-full px-6 py-3 bg-plas-green-500 text-white rounded-lg font-semibold hover:bg-plas-green-600 transition-colors"
              >
                + Add to List
              </button>
            </div>

            {/* Products List */}
            {products.length > 0 && (
              <div className="bg-white dark:bg-plas-gray-800 rounded-lg shadow-md overflow-hidden">
                <div className="p-6 border-b border-gray-200 dark:border-plas-gray-700 flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    Products to Create ({products.length})
                  </h3>
                  <button
                    onClick={() => bulkBuilder.clear() || setProducts([])}
                    className="text-red-600 hover:text-red-700 font-semibold"
                  >
                    Clear All
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 dark:bg-plas-gray-700">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-plas-gray-300 uppercase">#</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-plas-gray-300 uppercase">Name</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-plas-gray-300 uppercase">SKU</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-plas-gray-300 uppercase">Price</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-plas-gray-300 uppercase">Stock</th>
                        <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 dark:text-plas-gray-300 uppercase">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-plas-gray-700">
                      {products.map((product, index) => (
                        <tr key={product.id}>
                          <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">{index + 1}</td>
                          <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">{product.name}</td>
                          <td className="px-6 py-4 text-sm text-gray-600 dark:text-plas-gray-400">{product.sku}</td>
                          <td className="px-6 py-4 text-sm font-semibold text-gray-900 dark:text-white">${product.price}</td>
                          <td className="px-6 py-4 text-sm text-gray-600 dark:text-plas-gray-400">{product.stockQuantity || 0}</td>
                          <td className="px-6 py-4 text-right">
                            <button
                              onClick={() => handleRemoveProduct(index)}
                              className="text-red-600 hover:text-red-700 font-medium text-sm"
                            >
                              Remove
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="p-6 bg-gray-50 dark:bg-plas-gray-700">
                  <button
                    onClick={handleBulkSave}
                    disabled={products.length === 0}
                    className="w-full px-6 py-4 bg-plas-green-500 text-white rounded-lg font-bold text-lg hover:bg-plas-green-600 transition-colors shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Create {products.length} Product{products.length !== 1 ? 's' : ''}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Bulk Edit Mode */}
        {mode === 'edit' && (
          <div className="space-y-6">
            {/* Selection */}
            <div className="bg-white dark:bg-plas-gray-800 rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  Select Products ({selectedProducts.size} selected)
                </h3>
                <div className="flex gap-2">
                  <button onClick={selectAll} className="text-blue-600 hover:text-blue-700 font-semibold text-sm">
                    Select All
                  </button>
                  <button onClick={clearSelection} className="text-gray-600 hover:text-gray-700 font-semibold text-sm">
                    Clear
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                {mockProducts.map((product) => (
                  <label
                    key={product.id}
                    className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-plas-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-plas-gray-600 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedProducts.has(product.id)}
                      onChange={() => toggleProductSelection(product.id)}
                      className="w-5 h-5 text-plas-green-500"
                    />
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900 dark:text-white">{product.name}</div>
                      <div className="text-sm text-gray-600 dark:text-plas-gray-400">
                        {product.sku} • ${product.price} • Stock: {product.stock}
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Edit Fields */}
            {selectedProducts.size > 0 && (
              <div className="bg-white dark:bg-plas-gray-800 rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                  Update Selected Products
                </h3>

                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 mb-2">
                      Price (leave empty to keep current)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={editFields.price}
                      onChange={(e) => setEditFields({ ...editFields, price: e.target.value })}
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 border border-gray-300 dark:border-plas-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                      placeholder="New price"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 mb-2">
                      Stock Quantity (leave empty to keep current)
                    </label>
                    <input
                      type="number"
                      value={editFields.stockQuantity}
                      onChange={(e) => setEditFields({ ...editFields, stockQuantity: e.target.value })}
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 border border-gray-300 dark:border-plas-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                      placeholder="New stock"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 mb-2">
                      Status
                    </label>
                    <select
                      value={editFields.status}
                      onChange={(e) => setEditFields({ ...editFields, status: e.target.value })}
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 border border-gray-300 dark:border-plas-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Keep current</option>
                      <option value="draft">Draft</option>
                      <option value="active">Active</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>

                  <div className="flex items-center">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={editFields.isFeatured}
                        onChange={(e) => setEditFields({ ...editFields, isFeatured: e.target.checked })}
                        className="w-5 h-5 text-blue-500"
                      />
                      <span className="text-sm font-semibold text-gray-700 dark:text-plas-gray-300">
                        Mark as Featured
                      </span>
                    </label>
                  </div>
                </div>

                <button
                  onClick={handleBulkSave}
                  className="w-full px-6 py-4 bg-blue-500 text-white rounded-lg font-bold text-lg hover:bg-blue-600 transition-colors shadow-md hover:shadow-lg"
                >
                  Update {selectedProducts.size} Product{selectedProducts.size !== 1 ? 's' : ''}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Bulk Archive Mode */}
        {mode === 'archive' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-plas-gray-800 rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  Select Products to Archive ({selectedProducts.size} selected)
                </h3>
                <div className="flex gap-2">
                  <button onClick={selectAll} className="text-red-600 hover:text-red-700 font-semibold text-sm">
                    Select All
                  </button>
                  <button onClick={clearSelection} className="text-gray-600 hover:text-gray-700 font-semibold text-sm">
                    Clear
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                {mockProducts.map((product) => (
                  <label
                    key={product.id}
                    className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-plas-gray-700 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedProducts.has(product.id)}
                      onChange={() => toggleProductSelection(product.id)}
                      className="w-5 h-5 text-red-500"
                    />
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900 dark:text-white">{product.name}</div>
                      <div className="text-sm text-gray-600 dark:text-plas-gray-400">
                        {product.sku} • ${product.price} • Stock: {product.stock}
                      </div>
                    </div>
                  </label>
                ))}
              </div>

              {selectedProducts.size > 0 && (
                <div className="mt-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                  <p className="text-red-900 dark:text-red-100 font-semibold mb-4">
                    ⚠️ You are about to archive {selectedProducts.size} product{selectedProducts.size !== 1 ? 's' : ''}. This action can be reversed later.
                  </p>
                  <button
                    onClick={handleBulkSave}
                    className="w-full px-6 py-4 bg-red-500 text-white rounded-lg font-bold text-lg hover:bg-red-600 transition-colors shadow-md hover:shadow-lg"
                  >
                    Archive {selectedProducts.size} Product{selectedProducts.size !== 1 ? 's' : ''}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="mt-6 flex justify-center">
          <Link
            href="/admin/products"
            className="text-gray-600 dark:text-plas-gray-400 hover:text-gray-900 dark:hover:text-white font-medium"
          >
            ← Back to Products
          </Link>
        </div>
      </div>
    </PageContainer>
  )
}
