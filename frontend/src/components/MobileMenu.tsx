'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { CategoryTree } from '@/lib/api/services/categoryService'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
  categoryTree: CategoryTree[]
  categoriesLoading: boolean
}

/**
 * MobileMenu - Full-screen mobile navigation overlay
 * Features:
 * - Slide-in from left animation (200ms, ease-out)
 * - Backdrop with click-to-close
 * - Accordion-style category navigation
 * - Action buttons at bottom
 */
export default function MobileMenu({ isOpen, onClose, categoryTree, categoriesLoading }: MobileMenuProps) {
  const [expandedCategory, setExpandedCategory] = useState<number | null>(null)
  const [expandedSubCategory, setExpandedSubCategory] = useState<number | null>(null)

  if (!isOpen) return null

  const toggleCategory = (categoryId: number) => {
    setExpandedCategory(expandedCategory === categoryId ? null : categoryId)
    setExpandedSubCategory(null) // Reset subcategory when toggling main category
  }

  const toggleSubCategory = (subCategoryId: number) => {
    setExpandedSubCategory(expandedSubCategory === subCategoryId ? null : subCategoryId)
  }

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 animate-fade-in"
        onClick={onClose}
      />

      {/* Menu Panel */}
      <div className="absolute left-0 top-0 bottom-0 w-80 bg-white dark:bg-plas-dark light:bg-white shadow-xl overflow-y-auto animate-slide-in-left">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-plas-gray-700 light:border-gray-200">
          <Link href="/" onClick={onClose}>
            <h1 className="text-2xl font-bold tracking-tight cursor-pointer">
              <span className="text-plas-green-500">PLAS</span>
              <span className="text-plas-orange-500">RUBBER</span>
            </h1>
          </Link>
          <button
            onClick={onClose}
            className="p-2 text-gray-600 dark:text-plas-gray-300 light:text-gray-600 hover:text-gray-900 dark:hover:text-white light:hover:text-gray-900 hover:bg-gray-100 dark:hover:bg-plas-gray-700 light:hover:bg-gray-100 rounded-brand transition-all"
            aria-label="Close menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4">
          <ul className="space-y-2">
            <li>
              <Link
                href="/"
                onClick={onClose}
                className="block px-4 py-3 text-sm font-semibold text-gray-700 dark:text-plas-gray-200 light:text-gray-700 hover:text-gray-900 dark:hover:text-white light:hover:text-gray-900 hover:bg-gray-100 dark:hover:bg-plas-gray-700 light:hover:bg-gray-100 rounded-brand transition-all"
              >
                New Arrivals
              </Link>
            </li>

            {/* AI Search Link */}
            <li>
              <Link
                href="/search"
                onClick={onClose}
                className="flex items-center gap-2 px-4 py-3 text-sm font-semibold text-gray-700 dark:text-plas-gray-200 light:text-gray-700 hover:text-plas-green-500 hover:bg-gray-100 dark:hover:bg-plas-gray-700 light:hover:bg-gray-100 rounded-brand transition-all"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                AI Search
              </Link>
            </li>

            {/* Shop by Category - Accordion */}
            <li>
              <div className="space-y-1">
                <button
                  onClick={() => setExpandedCategory(expandedCategory === -1 ? null : -1)}
                  className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-gray-700 dark:text-plas-gray-200 light:text-gray-700 hover:text-gray-900 dark:hover:text-white light:hover:text-gray-900 hover:bg-gray-100 dark:hover:bg-plas-gray-700 light:hover:bg-gray-100 rounded-brand transition-all"
                >
                  <span>Shop by Category</span>
                  <svg
                    className={`w-4 h-4 transition-transform ${expandedCategory === -1 ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Category Tree */}
                {expandedCategory === -1 && (
                  <div className="pl-4 space-y-1">
                    {categoriesLoading ? (
                      <div className="text-center py-4">
                        <div className="inline-block animate-spin rounded-full h-6 w-6 border-3 border-gray-300 dark:border-plas-gray-700 light:border-gray-300 border-t-plas-green-500"></div>
                      </div>
                    ) : categoryTree.length === 0 ? (
                      <div className="text-center py-4 text-sm text-gray-500 dark:text-plas-gray-400 light:text-gray-500">
                        No categories available
                      </div>
                    ) : (
                      categoryTree.map((mainCategory) => (
                        <div key={mainCategory.id} className="space-y-1">
                          {/* Main Category */}
                          <button
                            onClick={() => toggleCategory(mainCategory.id)}
                            className="w-full flex items-center justify-between px-3 py-2 text-xs font-bold text-plas-green-500 hover:text-plas-green-400 hover:bg-gray-50 dark:hover:bg-plas-gray-800 light:hover:bg-gray-50 rounded transition-all uppercase tracking-wide"
                          >
                            <span>{mainCategory.name}</span>
                            {mainCategory.subcategories && mainCategory.subcategories.length > 0 && (
                              <svg
                                className={`w-3 h-3 transition-transform ${expandedCategory === mainCategory.id ? 'rotate-180' : ''}`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                              </svg>
                            )}
                          </button>

                          {/* Subcategories */}
                          {expandedCategory === mainCategory.id && mainCategory.subcategories && (
                            <div className="pl-3 space-y-1">
                              {mainCategory.subcategories.map((subCategory) => (
                                <div key={subCategory.id} className="space-y-1">
                                  <button
                                    onClick={() => toggleSubCategory(subCategory.id)}
                                    className="w-full flex items-center justify-between px-3 py-2 text-xs font-semibold text-plas-orange-400 hover:text-plas-orange-300 hover:bg-gray-50 dark:hover:bg-plas-gray-800 light:hover:bg-gray-50 rounded transition-all"
                                  >
                                    <span>{subCategory.name}</span>
                                    {subCategory.categories && subCategory.categories.length > 0 && (
                                      <svg
                                        className={`w-3 h-3 transition-transform ${expandedSubCategory === subCategory.id ? 'rotate-180' : ''}`}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                      >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                      </svg>
                                    )}
                                  </button>

                                  {/* Categories */}
                                  {expandedSubCategory === subCategory.id && subCategory.categories && (
                                    <div className="pl-3 space-y-0.5">
                                      {subCategory.categories.map((category) => (
                                        <Link
                                          key={category.id}
                                          href={`/category/${mainCategory.slug}/${subCategory.slug}/${category.slug}`}
                                          onClick={onClose}
                                          className="block px-3 py-1.5 text-xs text-gray-600 dark:text-plas-gray-300 light:text-gray-600 hover:text-gray-900 dark:hover:text-white light:hover:text-gray-900 hover:bg-gray-50 dark:hover:bg-plas-gray-800 light:hover:bg-gray-50 rounded transition-all"
                                        >
                                          {category.name}
                                        </Link>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            </li>

            <li>
              <Link
                href="/sale"
                onClick={onClose}
                className="block px-4 py-3 text-sm font-semibold text-gray-700 dark:text-plas-gray-200 light:text-gray-700 hover:text-gray-900 dark:hover:text-white light:hover:text-gray-900 hover:bg-gray-100 dark:hover:bg-plas-gray-700 light:hover:bg-gray-100 rounded-brand transition-all"
              >
                On Sale
              </Link>
            </li>

            <li>
              <Link
                href="/industrial"
                onClick={onClose}
                className="block px-4 py-3 text-sm font-semibold text-gray-700 dark:text-plas-gray-200 light:text-gray-700 hover:text-gray-900 dark:hover:text-white light:hover:text-gray-900 hover:bg-gray-100 dark:hover:bg-plas-gray-700 light:hover:bg-gray-100 rounded-brand transition-all"
              >
                Industrial
              </Link>
            </li>
          </ul>
        </nav>

        {/* Action Buttons */}
        <div className="p-4 border-t border-gray-200 dark:border-plas-gray-700 light:border-gray-200 space-y-3 mt-auto">
          <Link
            href="/signin"
            onClick={onClose}
            className="flex items-center justify-center gap-2 w-full px-4 py-3 text-sm font-semibold text-white bg-plas-green-500 hover:bg-plas-green-600 rounded-brand transition-all shadow-green"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            Sign In
          </Link>
          <Link
            href="/wishlist"
            onClick={onClose}
            className="flex items-center justify-center gap-2 w-full px-4 py-3 text-sm font-semibold text-gray-700 dark:text-plas-gray-200 light:text-gray-700 bg-gray-100 dark:bg-plas-gray-800 light:bg-gray-100 hover:bg-gray-200 dark:hover:bg-plas-gray-700 light:hover:bg-gray-200 rounded-brand transition-all"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            Wishlist
          </Link>
        </div>
      </div>
    </div>
  )
}
