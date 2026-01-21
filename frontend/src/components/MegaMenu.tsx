'use client'
import React, { useState, useMemo } from 'react'
import Link from 'next/link'
import { useMainCategories, useCategories } from '@/hooks/useCategories'

interface MegaMenuProps {
  categoryTree: any[]
  categoriesLoading: boolean
  onClose: () => void
}

/**
 * Enhanced MegaMenu - Hover-based two-panel category navigation
 * Inspired by decofurnsa.co.za "shop by room" design
 * Features: Left panel with main categories, right panel with subcategories grouped by subcategory name
 */
export default function MegaMenu({ categoryTree, categoriesLoading: treeLoading, onClose }: MegaMenuProps) {
  const [hoveredMainCategory, setHoveredMainCategory] = useState<number | null>(null)

  // Fetch main categories
  const { mainCategories, loading: mainLoading } = useMainCategories()

  // Fetch all categories for grouping
  const { categories, loading: categoriesLoading } = useCategories()

  // Debug logging
  React.useEffect(() => {
    console.log('MegaMenu - mainCategories:', mainCategories, 'isArray:', Array.isArray(mainCategories))
    console.log('MegaMenu - categories:', categories, 'isArray:', Array.isArray(categories))
  }, [mainCategories, categories])

  // Ensure mainCategories and categories are arrays
  const safeMainCategories = Array.isArray(mainCategories) ? mainCategories : []
  const safeCategories = Array.isArray(categories) ? categories : []

  // Group categories by subcategory for the hovered main category
  const groupedCategories = useMemo(() => {
    if (!hoveredMainCategory || !safeCategories.length) return {}

    // Filter categories belonging to the hovered main category
    const filteredCategories = safeCategories.filter(
      (cat) => cat.subcategory?.main_category?.id === hoveredMainCategory
    )

    // Group by subcategory name
    return filteredCategories.reduce((acc, cat) => {
      const subCatName = cat.subcategory.name
      const subCatId = cat.subcategory.id
      const key = `${subCatId}-${subCatName}`

      if (!acc[key]) {
        acc[key] = {
          name: subCatName,
          id: subCatId,
          categories: [],
        }
      }
      acc[key].categories.push(cat)
      return acc
    }, {} as Record<string, { name: string; id: number; categories: typeof safeCategories }>)
  }, [hoveredMainCategory, safeCategories])

  const isLoading = mainLoading || treeLoading

  return (
    <div
      className="absolute left-0 right-0 top-full bg-white dark:bg-plas-dark light:bg-white shadow-2xl border-t border-gray-200 dark:border-plas-gray-700 light:border-gray-200 z-50 animate-fade-in"
      onMouseLeave={onClose}
    >
      <div className=" -left-6 min-w-[1040px] bg-white px-6 lg:px-12 py-8">
        <div className="flex gap-12">
          {/* Left Panel: Main Categories */}
          <div className=" border-r border-gray-200 dark:border-plas-gray-700 light:border-gray-200 pr-8">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white light:text-gray-900 mb-4">
              Shop by Category
            </h3>

            {isLoading ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-4 border-gray-300 dark:border-plas-gray-700 light:border-gray-300 border-t-plas-green-500"></div>
              </div>
            ) : safeMainCategories.length === 0 ? (
              <div className="text-sm text-gray-500 dark:text-plas-gray-400 light:text-gray-500 py-4">
                No categories available
              </div>
            ) : (
              <ul className="space-y-1">
                {safeMainCategories.map((mainCat) => (
                  <li key={mainCat.id}>
                    <Link
                      href={`/category/${mainCat.slug}`}
                      onMouseEnter={() => setHoveredMainCategory(mainCat.id)}
                      onClick={onClose}
                      className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                        hoveredMainCategory === mainCat.id
                          ? 'bg-plas-green-50 dark:bg-plas-green-900/20 light:bg-plas-green-50 text-plas-green-600 dark:text-plas-green-400 light:text-plas-green-600'
                          : 'text-gray-700 dark:text-plas-gray-200 light:text-gray-700 hover:bg-gray-100 dark:hover:bg-plas-gray-800 light:hover:bg-gray-100'
                      }`}
                    >
                      {mainCat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Right Panel: Subcategories & Categories */}
          <div className="flex-1 min-h-[300px]">
            {hoveredMainCategory ? (
              categoriesLoading ? (
                <div className="flex justify-center items-center h-full">
                  <div className="animate-spin rounded-full h-8 w-8 border-4 border-gray-300 dark:border-plas-gray-700 light:border-gray-300 border-t-plas-green-500"></div>
                </div>
              ) : Object.keys(groupedCategories).length === 0 ? (
                <div className="flex items-center justify-center h-full text-gray-500 dark:text-plas-gray-400 light:text-gray-500 text-sm">
                  No subcategories available for this category
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-x-8 gap-y-6 animate-fade-in">
                  {Object.entries(groupedCategories).map(([key, group]) => (
                    <div key={key}>
                      <h4 className="font-bold text-sm text-plas-green-600 dark:text-plas-green-400 light:text-plas-green-600 mb-3">
                        {group.name}
                      </h4>
                      <ul className="space-y-2">
                        {group.categories.map((cat) => (
                          <li key={cat.id}>
                            <Link
                              href={`/categories/${cat.slug}`}
                              onClick={onClose}
                              className="block text-sm text-gray-600 dark:text-plas-gray-300 light:text-gray-600 hover:text-plas-green-500 dark:hover:text-plas-green-400 light:hover:text-plas-green-500 transition-colors py-1"
                            >
                              {cat.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )
            ) : (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <svg
                    className="w-16 h-16 mx-auto text-gray-300 dark:text-plas-gray-700 light:text-gray-300 mb-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    />
                  </svg>
                  <p className="text-gray-500 dark:text-plas-gray-400 light:text-gray-500 text-sm">
                    Hover over a category to see subcategories
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* View All Categories Link */}
        {!isLoading && mainCategories.length > 0 && (
          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-plas-gray-700 light:border-gray-200">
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
