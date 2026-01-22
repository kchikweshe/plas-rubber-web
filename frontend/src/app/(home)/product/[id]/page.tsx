/**
 * Product Detail Page
 * Follows SOLID principles and integrates with API
 */

'use client'

import { useParams } from 'next/navigation'
import PageContainer from '@/components/PageContainer'
import ProductDetailView from '@/components/ProductDetailView'
import { useProduct } from '@/hooks/useProduct'

/**
 * Product Detail Page Component
 *
 * SOLID Principles Applied:
 * - Single Responsibility: Only handles page-level concerns (routing, data fetching)
 * - Open/Closed: Can extend for new product types without modification
 * - Dependency Inversion: Depends on Product interface, not concrete implementations
 */
export default function ProductDetailPage() {
  const params = useParams()
  const id = params.id as string

  // Fetch product using custom hook
  const { product, loading, error } = useProduct(id ? parseInt(id) : null)

  return (
    // <PageContainer>
      <ProductDetailView
        product={product || undefined}
        loading={loading}
        error={error?.message}
      />
    // </PageContainer>
  )
}
