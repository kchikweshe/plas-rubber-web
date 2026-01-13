'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import PageContainer from '@/components/PageContainer'

type Product = {
  id: string
  name: string
  category: string
  price: number
  stock: number
  status: 'active' | 'draft' | 'archived'
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([
    { id: '1', name: 'PVC Pipe 2"', category: 'PVC Pipe', price: 12.5, stock: 150, status: 'active' },
    { id: '2', name: 'Rubber Sheeting 5mm', category: 'Rubber Sheeting', price: 25.0, stock: 89, status: 'active' },
    { id: '3', name: 'Vee Belt A-Type', category: 'Vee & Fan Belts', price: 9.99, stock: 45, status: 'active' },
    { id: '4', name: 'Conveyor Belt Heavy Duty', category: 'Conveyor Belts', price: 450.0, stock: 12, status: 'draft' },
    { id: '5', name: 'O-Ring Set 100pc', category: 'Automotive Rubbers', price: 15.99, stock: 200, status: 'active' }
  ])

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedStatus, setSelectedStatus] = useState<string>('all')
  const [showAddModal, setShowAddModal] = useState(false)

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = selectedStatus === 'all' || product.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const handleDeleteProduct = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter((p) => p.id !== id))
    }
  }

  return (
    <PageContainer variant="full" spacing="compact">
      <PageContainer.Header
        title="Products"
        description="Manage your product catalog"
        actions={
          <div className="flex gap-3">
            <Link
              href="/admin/products/bulk"
              className="px-6 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-colors font-semibold shadow-md"
            >
              Bulk Operations
            </Link>
            <Link
              href="/admin/products/create"
              className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-hover transition-colors font-semibold shadow-md"
            >
              + Add New Product
            </Link>
          </div>
        }
      />

      <PageContainer.Section className="bg-white rounded-lg p-6 shadow-md border border-border">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="draft">Draft</option>
              <option value="archived">Archived</option>
            </select>
          </div>
        </div>
        <div className="mt-4 text-sm text-secondary">
          Showing {filteredProducts.length} of {products.length} products
        </div>
      </PageContainer.Section>

      <PageContainer.Section className="bg-white rounded-lg shadow-md border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-cardBg">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-secondary uppercase tracking-wider">
                  <input type="checkbox" className="rounded border-border" />
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-secondary uppercase tracking-wider">
                  Product Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-secondary uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-secondary uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-secondary uppercase tracking-wider">
                  Stock
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-secondary uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-secondary uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-cardBg transition-colors">
                  <td className="px-6 py-4">
                    <input type="checkbox" className="rounded border-border" />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-primary">{product.name}</div>
                    <div className="text-xs text-secondary">ID: {product.id}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary">{product.category}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-secondary">
                    ${product.price.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`text-sm font-semibold ${
                        product.stock < 20 ? 'text-red-600' : 'text-secondary'
                      }`}
                    >
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-3 py-1 text-xs font-semibold rounded-full ${
                        product.status === 'active'
                          ? 'bg-green-100 text-green-800'
                          : product.status === 'draft'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {product.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                    <button className="text-primary hover:text-hover font-medium mr-4">Edit</button>
                    <button
                      onClick={() => handleDeleteProduct(product.id)}
                      className="text-red-600 hover:text-red-800 font-medium"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-border flex items-center justify-between bg-cardBg">
          <div className="text-sm text-secondary">Showing 1-5 of 5 products</div>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-border rounded hover:bg-white transition-colors text-sm">
              Previous
            </button>
            <button className="px-3 py-1 bg-primary text-white rounded hover:bg-hover transition-colors text-sm">
              1
            </button>
            <button className="px-3 py-1 border border-border rounded hover:bg-white transition-colors text-sm">
              Next
            </button>
          </div>
        </div>
      </PageContainer.Section>

      <PageContainer.Section className="flex gap-3">
        <button className="px-4 py-2 border border-border rounded-lg hover:bg-white transition-colors text-sm text-secondary">
          Export CSV
        </button>
        <button className="px-4 py-2 border border-border rounded-lg hover:bg-white transition-colors text-sm text-secondary">
          Import CSV
        </button>
        <button className="px-4 py-2 border border-red-600 text-red-600 rounded-lg hover:bg-red-50 transition-colors text-sm">
          Delete Selected
        </button>
      </PageContainer.Section>
    </PageContainer>
  )
}
