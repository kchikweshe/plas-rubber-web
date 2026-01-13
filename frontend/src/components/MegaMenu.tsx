'use client'
import React from 'react'
import Link from 'next/link'
import { useFeaturedProducts } from '@/hooks/useProducts'
import { CategoryTree } from '@/lib/api/services/categoryService'

interface MegaMenuProps {
  categoryTree: CategoryTree[]
  categoriesLoading: boolean
  onClose: () => void
}

/**
 * MegaMenu - Multi-level category dropdown menu
 * Enhanced with 4-column layout and popular products
 * Features: Category hierarchy, loading state, popular products section, subtle animations
 */
export default function MegaMenu({ categoryTree, categoriesLoading, onClose }: MegaMenuProps) {
  // Fetch popular products for 4th column
  const { products: popularProducts, loading: productsLoading } = useFeaturedProducts(4)

  return (
    <div className="absolute left-0 top-full mt-2 w-[1000px] bg-white dark:bg-plas-dark light:bg-white border border-gray-200 dark:border-plas-gray-700 light:border-gray-200 rounded-brand-lg shadow-xl overflow-hidden animate-fade-in">
      <div className="p-8">
        {categoriesLoading ? (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-300 dark:border-plas-gray-700 light:border-gray-300 border-t-plas-green-500"></div>
          </div>
        ) : categoryTree.length === 0 ? (
          <div className="text-center py-8 text-gray-500 dark:text-plas-gray-400 light:text-gray-500">
            No categories available
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-8">
            {/* Columns 1-3: Categories */}
            {categoryTree.slice(0, 3).map((mainCategory, index) => (
              <div
                key={mainCategory.id}
                className="space-y-3 opacity-0 animate-fade-in"
                style={{
                  animationDelay: `${index * 50}ms`,
                  animationFillMode: 'forwards'
                }}
              >
                {/* Main Category */}
                <Link
                  href={`/category/${mainCategory.slug}`}
                  onClick={onClose}
                  className="block font-bold text-plas-green-500 hover:text-plas-green-400 transition-colors text-sm uppercase tracking-wider"
                >
                  {mainCategory.name}
                </Link>

                {/* SubCategories */}
                {mainCategory.subcategories && mainCategory.subcategories.length > 0 && (
                  <div className="space-y-2 pl-3 border-l-2 border-gray-200 dark:border-plas-gray-700 light:border-gray-300">
                    {mainCategory.subcategories.map((subCategory) => (
                      <div key={subCategory.id} className="space-y-1">
                        {/* SubCategory */}
                        <Link
                          href={`/category/${mainCategory.slug}/${subCategory.slug}`}
                          onClick={onClose}
                          className="block font-semibold text-plas-orange-500 hover:text-plas-orange-400 transition-colors text-xs"
                        >
                          {subCategory.name}
                        </Link>

                        {/* Categories */}
                        {subCategory.categories && subCategory.categories.length > 0 && (
                          <div className="pl-3 space-y-0.5">
                            {subCategory.categories.slice(0, 3).map((category) => (
                              <Link
                                key={category.id}
                                href={`/category/${mainCategory.slug}/${subCategory.slug}/${category.slug}`}
                                onClick={onClose}
                                className="block text-gray-600 dark:text-plas-gray-300 light:text-gray-600 hover:text-gray-900 dark:hover:text-white light:hover:text-gray-900 hover:bg-gray-50 dark:hover:bg-plas-gray-800 light:hover:bg-gray-50 px-2 py-1 -mx-2 rounded transition-all text-xs"
                              >
                                {category.name}
                              </Link>
                            ))}
                            {subCategory.categories.length > 3 && (
                              <Link
                                href={`/category/${mainCategory.slug}/${subCategory.slug}`}
                                onClick={onClose}
                                className="block text-plas-green-500 hover:text-plas-green-400 transition-colors text-xs font-semibold px-2 py-1"
                              >
                                + {subCategory.categories.length - 3} more
                              </Link>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Column 4: Popular Products */}
            <div className="border-l border-gray-200 dark:border-plas-gray-700 light:border-gray-200 pl-8 opacity-0 animate-fade-in" style={{ animationDelay: '150ms', animationFillMode: 'forwards' }}>
              <h4 className="font-bold text-sm uppercase tracking-wider text-gray-900 dark:text-white light:text-gray-900 mb-4">
                Popular Products
              </h4>

              {productsLoading ? (
                <div className="text-center py-4">
                  <div className="inline-block animate-spin rounded-full h-6 w-6 border-3 border-gray-300 dark:border-plas-gray-700 light:border-gray-300 border-t-plas-green-500"></div>
                </div>
              ) : popularProducts.length === 0 ? (
                <p className="text-xs text-gray-500 dark:text-plas-gray-400 light:text-gray-500">
                  No popular products available
                </p>
              ) : (
                <div className="space-y-3">
                  {popularProducts.map((product) => (
                    <Link
                      key={product.id}
                      href={`/product/${product.id}`}
                      onClick={onClose}
                      className="flex gap-3 p-2 hover:bg-gray-50 dark:hover:bg-plas-gray-800 light:hover:bg-gray-50 rounded transition-all group"
                    >
                      {/* Product Image */}
                      {product.primaryImage && (
                        <img
                          src={product.primaryImage}
                          alt={product.name}
                          className="w-16 h-16 object-cover rounded flex-shrink-0"
                        />
                      )}

                      {/* Product Info */}
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm text-gray-900 dark:text-white light:text-gray-900 group-hover:text-plas-green-500 transition-colors line-clamp-2">
                          {product.name}
                        </p>
                        <p className="text-plas-green-500 font-bold text-sm mt-1">
                          ${Number(product.price).toFixed(2)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {/* View All Products Link */}
              {!productsLoading && popularProducts.length > 0 && (
                <Link
                  href="/products"
                  onClick={onClose}
                  className="flex items-center gap-1 text-xs font-semibold text-plas-green-500 hover:text-plas-green-400 transition-colors mt-4"
                >
                  View All Products
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              )}
            </div>
          </div>
        )}

        {/* View All Categories Link */}
        {!categoriesLoading && categoryTree.length > 0 && (
          <div className="mt-6 pt-4 border-t border-gray-200 dark:border-plas-gray-700 light:border-gray-200">
            <Link
              href="/categories"
              onClick={onClose}
              className="flex items-center justify-center gap-2 text-sm font-semibold text-plas-green-500 hover:text-plas-green-400 transition-colors"
            >
              View All Categories
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
