/**
 * Product Type Definitions
 * Comprehensive product schema with 3-tier categories, variants, and attributes
 * Updated for new MainCategory > SubCategory > Category structure
 */

export interface MainCategory {
  id: number
  name: string
  slug: string
  description?: string
}

export interface SubCategory {
  id: number
  name: string
  slug: string
  description?: string
  main_category: MainCategory
}

export interface ProductCategory {
  id: number
  name: string
  slug: string
  description?: string
  subcategory: SubCategory
  full_path?: string // e.g., "Plastic & Rubber > Pipes > PVC Pipes"
  main_category?: MainCategory
}

export interface ProductVariant {
  id: string
  name: string // e.g., "2 inch", "Black", "50m"
  value: string
  sku: string
  price: number
  stockQuantity: number
  image?: string
}

export interface ProductSpecification {
  id: number
  key: string
  value: string
  display_order: number
}

export interface ProductImage {
  id: string
  url: string
  alt: string
  isPrimary: boolean
}

export interface Product {
  id: string
  sku: string
  name: string
  description: string
  category: ProductCategory

  // Pricing
  price: number
  originalPrice?: number // For sale items
  currency: string

  // Stock & Availability
  stockQuantity: number
  stockStatus: 'in_stock' | 'low_stock' | 'out_of_stock' | 'pre_order'
  lowStockThreshold: number

  // Product Flags
  isNew: boolean
  isOnSale: boolean
  isFeatured: boolean
  isBestseller: boolean

  // Images
  images: ProductImage[]
  primaryImage: string // URL of primary image

  // Variants (e.g., sizes, colors, lengths)
  hasVariants: boolean
  variants?: ProductVariant[]
  variantType?: string // e.g., "Size", "Color", "Length"

  // Metadata
  brand?: string
  weight?: number
  dimensions?: {
    length: number
    width: number
    height: number
    unit: 'cm' | 'inch'
  }
  material?: string
  specifications?: ProductSpecification[] | Record<string, string>

  // SEO & Display
  slug: string
  tags: string[]
  createdAt: Date
  updatedAt: Date
}

// Simplified product for listing/cards
export interface ProductSummary {
  id: string
  sku: string
  name: string
  price: number
  originalPrice?: number
  primaryImage: string
  category: ProductCategory
  stockStatus: 'in_stock' | 'low_stock' | 'out_of_stock' | 'pre_order'
  isNew: boolean
  isOnSale: boolean
  isFeatured: boolean
}

// Stock status helper
export function getStockStatusLabel(status: Product['stockStatus']): string {
  const labels = {
    in_stock: 'In Stock',
    low_stock: 'Low Stock',
    out_of_stock: 'Out of Stock',
    pre_order: 'Pre-Order'
  }
  return labels[status]
}

// Calculate discount percentage
export function getDiscountPercentage(originalPrice: number, salePrice: number): number {
  return Math.round(((originalPrice - salePrice) / originalPrice) * 100)
}
