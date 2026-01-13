'use client'
import React, { useState } from 'react'
import ProductGrid, { Product } from '@/components/ProductGrid'
import Link from 'next/link'
import { useFeaturedProducts, useNewArrivals } from '@/hooks/useProducts'
import { useCategories } from '@/hooks/useCategories'

// Helper function to convert API product to ProductGrid format
const convertToGridProduct = (product: any): Product => ({
  id: product.id,
  name: product.name,
  price: product.price,
  originalPrice: product.original_price,
  image: product.images?.[0]?.image || product.primary_image || '/placeholder.jpg',
  stockStatus: product.stock_status || 'in_stock',
  isNew: false, // Will be determined by created_at date
  isOnSale: !!product.original_price && product.original_price > product.price,
  isBestseller: product.is_featured || false,
})

const categories = [
  { name: 'Plastics', slug: 'plastics', count: 120, gradient: 'from-plas-green-600 to-plas-green-800' },
  { name: 'Rubbers', slug: 'rubbers', count: 85, gradient: 'from-plas-orange-600 to-plas-orange-800' },
  { name: 'Belts', slug: 'belts', count: 65, gradient: 'from-plas-green-500 to-plas-orange-500' },
  { name: 'Industrial', slug: 'industrial', count: 42, gradient: 'from-plas-orange-500 to-plas-green-600' },
]

export default function Page() {
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0)

  // Fetch data using custom hooks
  const { products: featuredProductsData, loading: featuredLoading } = useFeaturedProducts(8)
  const { products: newArrivalsData, loading: newArrivalsLoading } = useNewArrivals(4)

  // Convert API products to grid format
  const featuredProducts = featuredProductsData.map(convertToGridProduct)
  const newProducts = newArrivalsData.map(convertToGridProduct)

  const heroProducts = featuredProducts.slice(0, 3)

  return (
    <div className=" dark:bg-plas-darker light:bg-gray-50">
      {/* PlasRubber Hero Section - Large Featured Product Showcase */}
      <section className="relative h-[600px] lg:h-[700px] overflow-hidden">
        {/* Background Image with Gradient Overlay */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-plas-darker via-plas-dark/80 to-transparent z-10"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-plas-darker via-transparent to-transparent z-10"></div>
          {heroProducts[currentHeroIndex] && (
            <img
              src={heroProducts[currentHeroIndex].image}
              alt={heroProducts[currentHeroIndex].name}
              className="w-full h-full object-cover opacity-40"
            />
          )}
        </div>

        {/* Hero Content */}
        <div className="relative z-20 h-full max-w-[1920px] mx-auto px-6 lg:px-12 flex items-center">
          <div className="max-w-2xl space-y-6">
            {heroProducts[currentHeroIndex]?.isNew && (
              <div className="inline-block">
                <span className="px-4 py-2 bg-plas-green-500 text-white text-xs font-bold uppercase tracking-wider rounded-brand shadow-glow-green">
                  New Arrival
                </span>
              </div>
            )}

            <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight">
              {heroProducts[currentHeroIndex]?.name || 'Premium Industrial Products'}
            </h1>

            <p className="text-xl text-plas-gray-200 leading-relaxed max-w-xl">
              Discover our extensive range of industrial-grade materials. Built to last, designed to perform.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                href={`/product/${heroProducts[currentHeroIndex]?.id || '1'}`}
                className="px-8 py-4 bg-plas-green-500 text-white text-base font-bold hover:bg-plas-green-600 rounded-brand transition-all shadow-green uppercase tracking-wide"
              >
                View Details
              </Link>
              <Link
                href="/products"
                className="px-8 py-4 bg-plas-gray-700 text-white text-base font-bold hover:bg-plas-gray-600 rounded-brand transition-all uppercase tracking-wide border border-plas-gray-600"
              >
                Browse All
              </Link>
            </div>
          </div>
        </div>

        {/* Hero Navigation Dots */}
        <div className="absolute bottom-8 left-0 right-0 z-20 flex justify-center gap-3">
          {heroProducts.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentHeroIndex(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentHeroIndex ? 'bg-plas-green-500 w-8 shadow-glow-green' : 'bg-plas-gray-600 hover:bg-plas-gray-500'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Featured Categories - PlasRubber Style Cards */}
      <section className="py-12 bg-plas-dark dark:bg-plas-dark light:bg-white">
        <div className="max-w-[1920px] mx-auto px-6 lg:px-12">
          <div className="mb-8">
            <h2 className="text-3xl lg:text-4xl font-bold text-white dark:text-white light:text-gray-900 mb-2">
              Browse Categories
            </h2>
            <p className="text-plas-gray-300 dark:text-plas-gray-300 light:text-gray-600 text-lg">
              Explore our complete range of industrial materials
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="group relative h-72 overflow-hidden rounded-brand-lg shadow-dark hover:shadow-green-lg"
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${cat.gradient} transition-transform group-hover:scale-110 duration-500`}></div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-plas-darker via-transparent to-transparent opacity-80"></div>

                {/* Content */}
                <div className="relative h-full flex flex-col justify-end p-6">
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-plas-green-200 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-plas-gray-300 text-sm font-semibold">
                    {cat.count}+ Products
                  </p>

                  {/* Hover Arrow */}
                  <div className="absolute top-6 right-6 w-10 h-10 bg-white/10 backdrop-blur-sm rounded-brand flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products - Horizontal Scroll */}
      <section className="py-12 bg-plas-darker dark:bg-plas-darker light:bg-gray-50">
        <div className="max-w-[1920px] mx-auto px-6 lg:px-12">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white dark:text-white light:text-gray-900 mb-2">
                Featured Products
              </h2>
              <p className="text-plas-gray-300 text-lg">Handpicked essentials for your business</p>
            </div>
            <Link href="/products" className="text-plas-green-500 font-bold hover:text-plas-green-400 hidden md:flex items-center gap-2 uppercase tracking-wide text-sm">
              View All
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <ProductGrid
            products={featuredProducts}
            loading={featuredLoading}
            title=""
          />
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="py-12 bg-plas-dark dark:bg-plas-dark light:bg-white">
        <div className="max-w-[1920px] mx-auto px-6 lg:px-12">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white dark:text-white light:text-gray-900 mb-2">
                New Arrivals
              </h2>
              <p className="text-plas-gray-300 text-lg">Latest additions to our catalog</p>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {newProducts.map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.id}`}
                className="group relative bg-plas-gray-800 rounded-brand-lg overflow-hidden hover:ring-2 hover:ring-plas-green-500 transition-all shadow-dark hover:shadow-green"
              >
                {/* Product Image */}
                <div className="aspect-square bg-plas-gray-900 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* New Badge */}
                {product.isNew && (
                  <div className="absolute top-3 left-3 px-3 py-1 bg-plas-green-500 text-white text-xs font-bold uppercase tracking-wider rounded-brand shadow-glow-green">
                    New
                  </div>
                )}

                {/* Product Info */}
                <div className="p-4">
                  <h3 className="text-white font-bold mb-2 group-hover:text-plas-green-400 transition-colors line-clamp-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-2">
                    {product.originalPrice && (
                      <span className="text-plas-gray-400 line-through text-sm">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    )}
                    <span className="text-white font-bold text-lg">
                      ${product.price}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us - PlasRubber Style */}
      <section className="py-16 bg-plas-darker dark:bg-plas-darker light:bg-gray-50 border-t border-plas-gray-800 dark:border-plas-gray-800 light:border-gray-200">
        <div className="max-w-[1920px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-white dark:text-white light:text-gray-900 mb-4">
              Why Choose <span className="text-plas-green-500">Plas</span><span className="text-plas-orange-500">Rubber</span>
            </h2>
            <p className="text-plas-gray-300 text-lg max-w-2xl mx-auto">
              Industry-leading quality and service you can trust
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-plas-gray-800 rounded-brand-lg p-8 hover:bg-plas-gray-700 transition-all border border-plas-gray-700 shadow-dark hover:shadow-green">
              <div className="w-14 h-14 bg-plas-green-500 rounded-brand flex items-center justify-center mb-6 shadow-glow-green">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3 uppercase tracking-wide">Premium Quality</h3>
              <p className="text-plas-gray-300">
                All products are tested and certified to meet industry standards
              </p>
            </div>

            <div className="bg-plas-gray-800 rounded-brand-lg p-8 hover:bg-plas-gray-700 transition-all border border-plas-gray-700 shadow-dark hover:shadow-orange">
              <div className="w-14 h-14 bg-plas-orange-500 rounded-brand flex items-center justify-center mb-6 shadow-glow-orange">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3 uppercase tracking-wide">Fast Delivery</h3>
              <p className="text-plas-gray-300">
                Quick processing and reliable shipping to get your order on time
              </p>
            </div>

            <div className="bg-plas-gray-800 rounded-brand-lg p-8 hover:bg-plas-gray-700 transition-all border border-plas-gray-700 shadow-dark hover:shadow-green">
              <div className="w-14 h-14 bg-plas-green-600 rounded-brand flex items-center justify-center mb-6 shadow-glow-green">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3 uppercase tracking-wide">Expert Support</h3>
              <p className="text-plas-gray-300">
                Our team is ready to help you find the perfect solution
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
