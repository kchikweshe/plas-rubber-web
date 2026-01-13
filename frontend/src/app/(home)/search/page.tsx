'use client'

import React, { useState } from 'react'
import ProductGrid, { Product } from '@/components/ProductGrid'
import Breadcrumb from '@/components/Breadcrumb'
import Link from 'next/link'

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<Product[]>([])
  const [searchPerformed, setSearchPerformed] = useState(false)
  const [searchMethod, setSearchMethod] = useState<'ai' | 'keyword' | null>(null)

  const exampleQueries = [
    'pipes for water supply',
    'belts for industrial machines',
    'rubber sheets for flooring',
    'cheap products under $20',
    'plumbing materials',
    'automotive parts',
  ]

  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) return

    setLoading(true)
    setSearchPerformed(true)

    try {
      const response = await fetch('/api/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: searchQuery }),
      })

      const data = await response.json()

      if (response.ok) {
        setResults(data.products || [])
        setSearchMethod(data.method)
      } else {
        console.error('Search failed:', data.error)
        setResults([])
      }
    } catch (error) {
      console.error('Search error:', error)
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleSearch(query)
  }

  const handleExampleClick = (example: string) => {
    setQuery(example)
    handleSearch(example)
  }

  return (
    <div className="bg-gray-50 dark:bg-plas-darker light:bg-gray-50 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-8">
        {/* Breadcrumb */}
        <Breadcrumb items={[{ label: 'Search', active: true }]} />

        {/* Header */}
        <div className="text-center mb-12 mt-8">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white light:text-gray-900 mb-4">
            AI-Powered Product Search
          </h1>
          <p className="text-xl text-gray-600 dark:text-plas-gray-400 light:text-gray-600 max-w-3xl mx-auto">
            Ask in natural language and our AI will find the perfect products for you
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-4xl mx-auto mb-12">
          <form onSubmit={handleSubmit} className="relative">
            <div className="relative">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Try: 'I need pipes for water supply' or 'show me rubber products under $30'"
                className="w-full px-6 py-5 pl-14 text-lg border-2 border-gray-300 rounded-2xl bg-white focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all shadow-soft"
                disabled={loading}
              />
              <div className="absolute left-5 top-1/2 -translate-y-1/2">
                <svg
                  className={`w-6 h-6 ${loading ? 'text-blue-600 animate-spin' : 'text-gray-400'}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {loading ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  )}
                </svg>
              </div>
              <button
                type="submit"
                disabled={loading || !query.trim()}
                className="absolute right-2 top-1/2 -translate-y-1/2 px-8 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
              >
                {loading ? 'Searching...' : 'Search'}
              </button>
            </div>
          </form>

          {/* Method Indicator */}
          {searchMethod && searchPerformed && (
            <div className="mt-4 text-center">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
                {searchMethod === 'ai' ? (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                    Powered by Claude AI
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                    </svg>
                    Keyword Search
                  </>
                )}
              </span>
            </div>
          )}
        </div>

        {/* Example Queries */}
        {!searchPerformed && (
          <div className="max-w-4xl mx-auto mb-12">
            <h2 className="text-sm font-semibold text-gray-600 mb-4 text-center">
              Try these examples:
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              {exampleQueries.map((example, index) => (
                <button
                  key={index}
                  onClick={() => handleExampleClick(example)}
                  className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-full text-sm hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all shadow-soft"
                >
                  "{example}"
                </button>
              ))}
            </div>
          </div>
        )}

        {/* How it Works */}
        {!searchPerformed && (
          <div className="max-w-5xl mx-auto mb-16">
            <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-soft border border-gray-200">
              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-8 text-center">
                How AI Search Works
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">1. Ask Naturally</h3>
                  <p className="text-gray-600 text-sm">
                    Describe what you need in your own words, just like talking to a person
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">2. AI Understands</h3>
                  <p className="text-gray-600 text-sm">
                    Claude AI analyzes your query and matches it with our product catalog
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">3. Get Results</h3>
                  <p className="text-gray-600 text-sm">
                    Receive the most relevant products, ranked by how well they match your needs
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Results */}
        {searchPerformed && (
          <div className="max-w-7xl mx-auto">
            {loading ? (
              <div className="text-center py-20">
                <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent"></div>
                <p className="mt-4 text-gray-600 text-lg">Searching with AI...</p>
              </div>
            ) : results.length > 0 ? (
              <>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-playfair font-bold text-gray-900">
                      Found {results.length} {results.length === 1 ? 'product' : 'products'}
                    </h2>
                    <p className="text-gray-600 mt-1">
                      for "{query}"
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setQuery('')
                      setSearchPerformed(false)
                      setResults([])
                    }}
                    className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    Clear Search
                  </button>
                </div>
                <ProductGrid products={results} title="" />
              </>
            ) : (
              <div className="text-center py-20 bg-white rounded-3xl border border-gray-200">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-600 mb-6">
                  Try rephrasing your search or browse our categories
                </p>
                <Link
                  href="/products"
                  className="inline-block px-6 py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-all"
                >
                  View All Products
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
