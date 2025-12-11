'use client'
import React, { useState, useEffect } from 'react'
import HeroCarousel from '../components/HeroCarousel'
import ProductGrid, { Product } from '../components/ProductGrid'
import { HeroSkeleton } from '../components/LoadingSkeleton'

const featuredProducts: Product[] = [
  { id: '1', name: 'PVC Pipe', price: 12.5, image: '/placeholder-product.jpg' },
  { id: '2', name: 'Rubber Sheeting', price: 25.0, image: '/placeholder-product.jpg' },
  { id: '3', name: 'Vee Belt', price: 9.99, image: '/placeholder-product.jpg' },
  { id: '4', name: 'Conveyor Belt', price: 45.0, image: '/placeholder-product.jpg' },
  { id: '5', name: 'O-Ring Set', price: 15.99, image: '/placeholder-product.jpg' },
  { id: '6', name: 'Gasket Material', price: 18.5, image: '/placeholder-product.jpg' }
]

export default function Page() {
  const [heroLoading, setHeroLoading] = useState(true)
  const [productsLoading, setProductsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading delay for demo
    setTimeout(() => setHeroLoading(false), 500)
    setTimeout(() => setProductsLoading(false), 800)
  }, [])

  return (
    <div className="max-w-7xl mx-auto">
      {heroLoading ? <HeroSkeleton /> : <HeroCarousel />}

      <section className="mt-12">
        <ProductGrid
          products={featuredProducts}
          loading={productsLoading}
          title="Featured products"
        />
      </section>
    </div>
  )
}
