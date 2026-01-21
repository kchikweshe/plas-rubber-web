'use client'
import React, { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { useTheme } from '@/contexts/ThemeContext'
import { useCategoryTree } from '@/hooks/useCategories'
import MegaMenu from './MegaMenu'
import MobileMenu from './MobileMenu'
import SearchBar from './SearchBar'
import CartDropdown from './CartDropdown'

export default function Header() {
  const { theme, toggleTheme } = useTheme()
  const [showCategoriesDropdown, setShowCategoriesDropdown] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const { tree: categoryTree, loading: categoriesLoading } = useCategoryTree()

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowCategoriesDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <header className="sticky top-0 z-50">
      {/* Main Header Bar */}
      <div className="bg-white dark:bg-plas-dark light:bg-white border-b border-gray-200 dark:border-plas-gray-700 light:border-gray-200 shadow-sm">
        <div className="max-w-[1920px] mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Left: Mobile Menu Toggle + Logo */}
            <div className="flex items-center gap-4">
              {/* Hamburger Menu Button - Mobile Only */}
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 text-gray-600 dark:text-plas-gray-300 light:text-gray-600 hover:text-gray-900 dark:hover:text-white light:hover:text-gray-900 hover:bg-gray-100 dark:hover:bg-plas-gray-700 light:hover:bg-gray-100 rounded-brand transition-all"
                aria-label="Open menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>

              {/* Logo */}
              <Link href="/">
                <h1 className="text-2xl font-bold tracking-tight cursor-pointer">
                  <span className="text-plas-green-500">PLAS</span>
                  <span className="text-plas-orange-500">RUBBER</span>
                </h1>
              </Link>
            </div>

            {/* Center: Search Bar (Desktop Only) */}
            <div className="hidden lg:block flex-1 max-w-2xl mx-8">
              <SearchBar />
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-3">
              {/* Mobile Search Button */}
              <button
                onClick={() => setMobileSearchOpen(true)}
                className="lg:hidden p-2 text-gray-600 dark:text-plas-gray-300 light:text-gray-600 hover:text-gray-900 dark:hover:text-white light:hover:text-gray-900 hover:bg-gray-100 dark:hover:bg-plas-gray-700 light:hover:bg-gray-100 rounded-brand transition-all"
                aria-label="Search"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 text-gray-600 dark:text-plas-gray-300 light:text-gray-600 hover:text-plas-green-500 hover:bg-gray-100 dark:hover:bg-plas-gray-700 light:hover:bg-gray-100 rounded-brand transition-all"
                aria-label="Toggle theme"
                title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {theme === 'dark' ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                )}
              </button>

              {/* Wishlist */}
              <button className="p-2 text-gray-600 dark:text-plas-gray-300 light:text-gray-600 hover:text-plas-orange-500 hover:bg-gray-100 dark:hover:bg-plas-gray-700 light:hover:bg-gray-100 rounded-brand transition-all">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>

              {/* Cart */}
              <CartDropdown />

              {/* Sign In Button - Desktop Only */}
              <Link
                href="/signin"
                className="hidden md:flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-plas-green-500 hover:bg-plas-green-600 rounded-brand transition-all shadow-green"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Bar - Desktop Only */}
      <nav className="hidden lg:block bg-gray-50 dark:bg-plas-darker light:bg-gray-50 border-b border-gray-200 dark:border-plas-gray-800 light:border-gray-200">
        <div className="max-w-[1920px] mx-auto px-6 lg:px-12">
          <ul className="flex items-center gap-8 h-14">
            <li>
              <Link
                href="/new-arrivals"
                className="text-sm font-semibold text-gray-700 dark:text-plas-gray-200 light:text-gray-700 hover:text-gray-900 dark:hover:text-white light:hover:text-gray-900 transition-colors"
              >
                New Arrivals
              </Link>
            </li>

            {/* AI Search Link */}
            <li>
              <Link
                href="/search"
                className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-plas-gray-200 light:text-gray-700 hover:text-plas-green-500 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                AI Search
              </Link>
            </li>

            {/* Shop by Category - Mega Menu Trigger */}
            <li className="relative" ref={dropdownRef}>
              <button
                onClick={() => setShowCategoriesDropdown(!showCategoriesDropdown)}
                onMouseEnter={() => setShowCategoriesDropdown(true)}
                className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-plas-gray-200 light:text-gray-700 hover:text-gray-900 dark:hover:text-white light:hover:text-gray-900 transition-colors"
              >
                Shop by Category
                <svg
                  className={`w-4 h-4 transition-transform ${showCategoriesDropdown ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Mega Dropdown */}
              {showCategoriesDropdown && (
                <div onMouseLeave={() => setShowCategoriesDropdown(false)}>
                  <MegaMenu
                    categoryTree={categoryTree}
                    categoriesLoading={categoriesLoading}
                    onClose={() => setShowCategoriesDropdown(false)}
                  />
                </div>
              )}
            </li>

            <li>
              <Link
                href="/sale"
                className="text-sm font-semibold text-gray-700 dark:text-plas-gray-200 light:text-gray-700 hover:text-gray-900 dark:hover:text-white light:hover:text-gray-900 transition-colors"
              >
                On Sale
              </Link>
            </li>

            <li>
              <Link
                href="/industrial"
                className="text-sm font-semibold text-gray-700 dark:text-plas-gray-200 light:text-gray-700 hover:text-gray-900 dark:hover:text-white light:hover:text-gray-900 transition-colors"
              >
                Industrial
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        categoryTree={categoryTree}
        categoriesLoading={categoriesLoading}
      />

      {/* Mobile Search Modal */}
      {mobileSearchOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50 animate-fade-in"
            onClick={() => setMobileSearchOpen(false)}
          />
          <div className="absolute top-0 left-0 right-0 bg-white dark:bg-plas-dark light:bg-white p-4 shadow-lg animate-slide-in-left">
            <div className="flex items-center gap-2 mb-4">
              <button
                onClick={() => setMobileSearchOpen(false)}
                className="p-2 text-gray-600 dark:text-plas-gray-300 light:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <SearchBar compact onSelect={() => setMobileSearchOpen(false)} />
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
