/**
 * Product Builder Pattern
 * Constructs product objects step by step
 */

export interface ProductImage {
  file?: File
  url?: string
  isPrimary: boolean
  order: number
}

export interface ProductData {
  // Basic Information
  name: string
  description: string
  sku: string
  brand: string

  // Organization and Flags
  categoryId: number
  subcategoryId?: number
  tags: string[]
  isFeatured: boolean
  isNew: boolean
  status: 'draft' | 'active' | 'archived'

  // Inventory and Pricing
  price: number
  originalPrice?: number
  cost?: number
  stockQuantity: number
  stockStatus: 'in_stock' | 'out_of_stock' | 'pre_order' | 'low_stock'
  minOrderQuantity: number
  maxOrderQuantity: number

  // Images
  images: ProductImage[]
  primaryImage?: string

  // Metadata
  specifications?: Record<string, any>
  hasVariants: boolean
  variants?: any[]
}

/**
 * Product Builder Class
 * Uses Builder Pattern for flexible product construction
 */
export class ProductBuilder {
  private product: Partial<ProductData>

  constructor() {
    this.product = {
      // Defaults
      tags: [],
      isFeatured: false,
      isNew: false,
      status: 'draft',
      images: [],
      hasVariants: false,
      minOrderQuantity: 1,
      maxOrderQuantity: 999,
      stockStatus: 'in_stock',
    }
  }

  // Basic Information
  setName(name: string): this {
    this.product.name = name
    return this
  }

  setDescription(description: string): this {
    this.product.description = description
    return this
  }

  setSku(sku: string): this {
    this.product.sku = sku
    return this
  }

  setBrand(brand: string): this {
    this.product.brand = brand
    return this
  }

  // Organization and Flags
  setCategory(categoryId: number, subcategoryId?: number): this {
    this.product.categoryId = categoryId
    this.product.subcategoryId = subcategoryId
    return this
  }

  setTags(tags: string[]): this {
    this.product.tags = tags
    return this
  }

  addTag(tag: string): this {
    if (!this.product.tags) this.product.tags = []
    if (!this.product.tags.includes(tag)) {
      this.product.tags.push(tag)
    }
    return this
  }

  setFeatured(isFeatured: boolean): this {
    this.product.isFeatured = isFeatured
    return this
  }

  setNew(isNew: boolean): this {
    this.product.isNew = isNew
    return this
  }

  setStatus(status: 'draft' | 'active' | 'archived'): this {
    this.product.status = status
    return this
  }

  // Inventory and Pricing
  setPrice(price: number, originalPrice?: number): this {
    this.product.price = price
    this.product.originalPrice = originalPrice
    return this
  }

  setCost(cost: number): this {
    this.product.cost = cost
    return this
  }

  setStock(quantity: number, status?: 'in_stock' | 'out_of_stock' | 'pre_order' | 'low_stock'): this {
    this.product.stockQuantity = quantity
    if (status) {
      this.product.stockStatus = status
    } else {
      // Auto-determine stock status
      if (quantity === 0) {
        this.product.stockStatus = 'out_of_stock'
      } else if (quantity < 10) {
        this.product.stockStatus = 'low_stock'
      } else {
        this.product.stockStatus = 'in_stock'
      }
    }
    return this
  }

  setOrderLimits(min: number, max: number): this {
    this.product.minOrderQuantity = min
    this.product.maxOrderQuantity = max
    return this
  }

  // Images
  addImage(image: ProductImage): this {
    if (!this.product.images) this.product.images = []
    this.product.images.push(image)
    return this
  }

  setImages(images: ProductImage[]): this {
    this.product.images = images
    return this
  }

  setPrimaryImage(url: string): this {
    this.product.primaryImage = url
    return this
  }

  // Advanced
  setSpecifications(specifications: Record<string, any>): this {
    this.product.specifications = specifications
    return this
  }

  setVariants(hasVariants: boolean, variants?: any[]): this {
    this.product.hasVariants = hasVariants
    this.product.variants = variants
    return this
  }

  // Build methods
  build(): ProductData {
    // Validation
    if (!this.product.name) throw new Error('Product name is required')
    if (!this.product.price) throw new Error('Product price is required')
    if (!this.product.categoryId) throw new Error('Product category is required')
    if (!this.product.sku) throw new Error('Product SKU is required')

    return this.product as ProductData
  }

  buildDraft(): Partial<ProductData> {
    // Return without validation for draft saving
    return { ...this.product }
  }

  reset(): this {
    this.product = {
      tags: [],
      isFeatured: false,
      isNew: false,
      status: 'draft',
      images: [],
      hasVariants: false,
      minOrderQuantity: 1,
      maxOrderQuantity: 999,
      stockStatus: 'in_stock',
    }
    return this
  }

  clone(): ProductBuilder {
    const builder = new ProductBuilder()
    builder.product = { ...this.product }
    return builder
  }
}

/**
 * Bulk Product Builder
 * Extends ProductBuilder for bulk operations
 */
export class BulkProductBuilder {
  private builders: ProductBuilder[]

  constructor() {
    this.builders = []
  }

  addProduct(builder: ProductBuilder): this {
    this.builders.push(builder)
    return this
  }

  createNewProduct(): ProductBuilder {
    const builder = new ProductBuilder()
    this.builders.push(builder)
    return builder
  }

  getProducts(): ProductBuilder[] {
    return this.builders
  }

  buildAll(): ProductData[] {
    return this.builders.map(builder => builder.build())
  }

  buildAllDrafts(): Partial<ProductData>[] {
    return this.builders.map(builder => builder.buildDraft())
  }

  count(): number {
    return this.builders.length
  }

  clear(): this {
    this.builders = []
    return this
  }
}
