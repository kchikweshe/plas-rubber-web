'use client'
import React, { useState } from 'react'
import { categories as initialCategories, Category } from '@/lib/categories'
import PageContainer from '@/components/PageContainer'

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>(initialCategories)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editForm, setEditForm] = useState<Partial<Category>>({})

  const handleEdit = (category: Category) => {
    setEditingId(category.id)
    setEditForm(category)
  }

  const handleSave = () => {
    if (editingId) {
      setCategories(
        categories.map((cat) =>
          cat.id === editingId ? { ...cat, ...editForm } as Category : cat
        )
      )
      setEditingId(null)
      setEditForm({})
    }
  }

  const handleCancel = () => {
    setEditingId(null)
    setEditForm({})
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this category?')) {
      setCategories(categories.filter((cat) => cat.id !== id))
    }
  }

  return (
    <PageContainer variant="full" spacing="compact">
      <PageContainer.Header
        title="Categories"
        description="Manage product categories"
        actions={
          <button className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-hover transition-colors font-semibold shadow-md">
            + Add New Category
          </button>
        }
      />

      <PageContainer.Section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg p-6 shadow-md border border-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-secondary text-sm mb-1">Total Categories</p>
              <p className="text-3xl font-bold text-primary">{categories.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center text-2xl">
              🏷️
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg p-6 shadow-md border border-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-secondary text-sm mb-1">Active Categories</p>
              <p className="text-3xl font-bold text-primary">{categories.length}</p>
            </div>
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center text-2xl">
              ✓
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg p-6 shadow-md border border-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-secondary text-sm mb-1">Products</p>
              <p className="text-3xl font-bold text-primary">1,234</p>
            </div>
            <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center text-2xl">
              📦
            </div>
          </div>
        </div>
      </PageContainer.Section>

      <PageContainer.Section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map((category) => (
          <div key={category.id} className="bg-white rounded-lg shadow-md border border-border overflow-hidden">
            {editingId === category.id ? (
              // Edit Mode
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-secondary mb-2">Name</label>
                  <input
                    type="text"
                    value={editForm.name || ''}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-secondary mb-2">Slug</label>
                  <input
                    type="text"
                    value={editForm.slug || ''}
                    onChange={(e) => setEditForm({ ...editForm, slug: e.target.value })}
                    className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-secondary mb-2">Description</label>
                  <textarea
                    value={editForm.description || ''}
                    onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                    rows={3}
                    className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="flex gap-2 pt-2">
                  <button
                    onClick={handleSave}
                    className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-hover transition-colors font-semibold"
                  >
                    Save
                  </button>
                  <button
                    onClick={handleCancel}
                    className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-cardBg transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              // View Mode
              <>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-primary">{category.name}</h3>
                    <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
                      Active
                    </span>
                  </div>
                  <p className="text-sm text-secondary mb-2">{category.description}</p>
                  <div className="flex items-center gap-2 text-xs text-secondary">
                    <span className="px-2 py-1 bg-cardBg rounded">Slug: {category.slug}</span>
                    <span className="px-2 py-1 bg-cardBg rounded">ID: {category.id}</span>
                  </div>
                </div>
                <div className="px-6 py-3 bg-cardBg border-t border-border flex items-center justify-between">
                  <span className="text-sm text-secondary">150 products</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(category)}
                      className="px-3 py-1 text-sm text-primary hover:text-hover font-medium"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(category.id)}
                      className="px-3 py-1 text-sm text-red-600 hover:text-red-800 font-medium"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
      </PageContainer.Section>

      <PageContainer.Section className="flex gap-3">
        <button className="px-4 py-2 border border-border rounded-lg hover:bg-white transition-colors text-sm text-secondary">
          Export Categories
        </button>
        <button className="px-4 py-2 border border-border rounded-lg hover:bg-white transition-colors text-sm text-secondary">
          Import Categories
        </button>
      </PageContainer.Section>
    </PageContainer>
  )
}
