'use client'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import PageContainer from '@/components/PageContainer'
import Breadcrumb from '@/components/Breadcrumb'
import Stepper, { Step } from '@/components/Stepper'
import { ProductBuilder, ProductImage } from '@/lib/builders/ProductBuilder'
import { useNotification } from '@/contexts/NotificationContext'

/**
 * Product Create Page with Horizontal Stepper
 * Uses Builder Pattern for product construction
 */
export default function ProductCreatePage() {
  const router = useRouter()
  const { success, error: showError } = useNotification()

  const [currentStep, setCurrentStep] = useState(0)
  const [builder] = useState(() => new ProductBuilder())

  // Form state for each step
  const [basicInfo, setBasicInfo] = useState({
    name: '',
    description: '',
    sku: '',
    brand: '',
  })

  const [orgFlags, setOrgFlags] = useState({
    categoryId: '',
    subcategoryId: '',
    tags: [] as string[],
    tagInput: '',
    isFeatured: false,
    isNew: false,
    status: 'draft' as 'draft' | 'active' | 'archived',
  })

  const [inventory, setInventory] = useState({
    price: '',
    originalPrice: '',
    cost: '',
    stockQuantity: '',
    stockStatus: 'in_stock' as 'in_stock' | 'out_of_stock' | 'pre_order' | 'low_stock',
    minOrderQuantity: '1',
    maxOrderQuantity: '999',
  })

  const [images, setImages] = useState<ProductImage[]>([])
  const [imagePreview, setImagePreview] = useState<string[]>([])

  const steps: Step[] = [
    {
      id: 'basic',
      label: 'Basic Information',
      description: 'Name, SKU, Brand',
    },
    {
      id: 'organization',
      label: 'Organization & Flags',
      description: 'Category, Tags',
    },
    {
      id: 'pricing',
      label: 'Inventory & Pricing',
      description: 'Price, Stock',
    },
    {
      id: 'images',
      label: 'Images',
      description: 'Product Photos',
    },
  ]

  const handleNext = () => {
    if (validateCurrentStep()) {
      updateBuilder()
      if (currentStep < steps.length - 1) {
        setCurrentStep(currentStep + 1)
      }
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const validateCurrentStep = (): boolean => {
    switch (currentStep) {
      case 0: // Basic Info
        if (!basicInfo.name.trim()) {
          showError('Product name is required')
          return false
        }
        if (!basicInfo.sku.trim()) {
          showError('SKU is required')
          return false
        }
        return true

      case 1: // Organization
        if (!orgFlags.categoryId) {
          showError('Category is required')
          return false
        }
        return true

      case 2: // Inventory
        if (!inventory.price || parseFloat(inventory.price) <= 0) {
          showError('Valid price is required')
          return false
        }
        if (!inventory.stockQuantity || parseInt(inventory.stockQuantity) < 0) {
          showError('Valid stock quantity is required')
          return false
        }
        return true

      case 3: // Images
        if (images.length === 0) {
          showError('At least one image is required')
          return false
        }
        return true

      default:
        return true
    }
  }

  const updateBuilder = () => {
    builder
      .setName(basicInfo.name)
      .setDescription(basicInfo.description)
      .setSku(basicInfo.sku)
      .setBrand(basicInfo.brand)
      .setCategory(parseInt(orgFlags.categoryId), orgFlags.subcategoryId ? parseInt(orgFlags.subcategoryId) : undefined)
      .setTags(orgFlags.tags)
      .setFeatured(orgFlags.isFeatured)
      .setNew(orgFlags.isNew)
      .setStatus(orgFlags.status)
      .setPrice(parseFloat(inventory.price), inventory.originalPrice ? parseFloat(inventory.originalPrice) : undefined)
      .setCost(inventory.cost ? parseFloat(inventory.cost) : 0)
      .setStock(parseInt(inventory.stockQuantity), inventory.stockStatus)
      .setOrderLimits(parseInt(inventory.minOrderQuantity), parseInt(inventory.maxOrderQuantity))
      .setImages(images)
  }

  const handleSave = async (asDraft: boolean = false) => {
    updateBuilder()

    try {
      const productData = asDraft ? builder.buildDraft() : builder.build()

      // TODO: API call to save product
      console.log('Saving product:', productData)

      success(`Product ${asDraft ? 'saved as draft' : 'created'} successfully!`, {
        link: { label: 'View Products', href: '/admin/products' }
      })

      setTimeout(() => router.push('/admin/products'), 1500)
    } catch (err) {
      showError(err instanceof Error ? err.message : 'Failed to save product')
    }
  }

  const handleAddTag = () => {
    if (orgFlags.tagInput.trim() && !orgFlags.tags.includes(orgFlags.tagInput.trim())) {
      setOrgFlags({
        ...orgFlags,
        tags: [...orgFlags.tags, orgFlags.tagInput.trim()],
        tagInput: '',
      })
    }
  }

  const handleRemoveTag = (tag: string) => {
    setOrgFlags({
      ...orgFlags,
      tags: orgFlags.tags.filter(t => t !== tag),
    })
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])

    files.forEach((file) => {
      const reader = new FileReader()
      reader.onloadend = () => {
        const newImage: ProductImage = {
          file,
          url: reader.result as string,
          isPrimary: images.length === 0,
          order: images.length,
        }
        setImages([...images, newImage])
        setImagePreview([...imagePreview, reader.result as string])
      }
      reader.readAsDataURL(file)
    })
  }

  const handleRemoveImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index))
    setImagePreview(imagePreview.filter((_, i) => i !== index))
  }

  const handleSetPrimaryImage = (index: number) => {
    setImages(images.map((img, i) => ({
      ...img,
      isPrimary: i === index,
    })))
  }

  return (
    <PageContainer>
      {/* Breadcrumb */}
      <div className="max-w-[1920px] mx-auto px-6 lg:px-12 py-6">
        <Breadcrumb
          items={[
            { label: 'Admin', href: '/admin' },
            { label: 'Products', href: '/admin/products' },
            { label: 'Create Product', active: true },
          ]}
        />
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Create New Product
          </h1>
          <p className="text-gray-600 dark:text-plas-gray-400">
            Add a new product to your catalog
          </p>
        </div>

        {/* Stepper */}
        <div className="bg-white dark:bg-plas-gray-800 rounded-lg shadow-md p-6 mb-8">
          <Stepper
            steps={steps}
            currentStep={currentStep}
            onStepClick={setCurrentStep}
            allowStepClick={true}
          />
        </div>

        {/* Form Content */}
        <div className="bg-white dark:bg-plas-gray-800 rounded-lg shadow-md p-8">
          {/* Step 1: Basic Information */}
          {currentStep === 0 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Basic Information
              </h2>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 mb-2">
                  Product Name *
                </label>
                <input
                  type="text"
                  value={basicInfo.name}
                  onChange={(e) => setBasicInfo({ ...basicInfo, name: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 border border-gray-300 dark:border-plas-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                  placeholder="Enter product name"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 mb-2">
                  Description
                </label>
                <textarea
                  value={basicInfo.description}
                  onChange={(e) => setBasicInfo({ ...basicInfo, description: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 border border-gray-300 dark:border-plas-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                  placeholder="Enter product description"
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 mb-2">
                    SKU *
                  </label>
                  <input
                    type="text"
                    value={basicInfo.sku}
                    onChange={(e) => setBasicInfo({ ...basicInfo, sku: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 border border-gray-300 dark:border-plas-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                    placeholder="e.g., PVC-001"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 mb-2">
                    Brand
                  </label>
                  <input
                    type="text"
                    value={basicInfo.brand}
                    onChange={(e) => setBasicInfo({ ...basicInfo, brand: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 border border-gray-300 dark:border-plas-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                    placeholder="Enter brand name"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Organization & Flags */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Organization & Flags
              </h2>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 mb-2">
                    Category *
                  </label>
                  <select
                    value={orgFlags.categoryId}
                    onChange={(e) => setOrgFlags({ ...orgFlags, categoryId: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 border border-gray-300 dark:border-plas-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                  >
                    <option value="">Select category</option>
                    <option value="1">PVC Pipes</option>
                    <option value="2">Rubber Sheeting</option>
                    <option value="3">Conveyor Belts</option>
                    <option value="4">Automotive Rubbers</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 mb-2">
                    Subcategory
                  </label>
                  <select
                    value={orgFlags.subcategoryId}
                    onChange={(e) => setOrgFlags({ ...orgFlags, subcategoryId: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 border border-gray-300 dark:border-plas-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                  >
                    <option value="">Select subcategory (optional)</option>
                    <option value="1">Heavy Duty</option>
                    <option value="2">Industrial Grade</option>
                    <option value="3">Standard</option>
                  </select>
                </div>
              </div>

              {/* Tags */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 mb-2">
                  Tags
                </label>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={orgFlags.tagInput}
                    onChange={(e) => setOrgFlags({ ...orgFlags, tagInput: e.target.value })}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                    className="flex-1 px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 border border-gray-300 dark:border-plas-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                    placeholder="Add tags (press Enter)"
                  />
                  <button
                    onClick={handleAddTag}
                    className="px-6 py-3 bg-plas-green-500 text-white rounded-lg font-semibold hover:bg-plas-green-600 transition-colors"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {orgFlags.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium"
                    >
                      {tag}
                      <button
                        onClick={() => handleRemoveTag(tag)}
                        className="hover:text-blue-900 dark:hover:text-blue-100"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Flags */}
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 mb-2">
                    Status
                  </label>
                  <select
                    value={orgFlags.status}
                    onChange={(e) => setOrgFlags({ ...orgFlags, status: e.target.value as any })}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 border border-gray-300 dark:border-plas-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                  >
                    <option value="draft">Draft</option>
                    <option value="active">Active</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>

                <div className="flex items-center">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={orgFlags.isFeatured}
                      onChange={(e) => setOrgFlags({ ...orgFlags, isFeatured: e.target.checked })}
                      className="w-5 h-5 text-plas-green-500 bg-gray-100 dark:bg-plas-gray-900 border-gray-300 dark:border-plas-gray-600 rounded focus:ring-plas-green-500"
                    />
                    <span className="text-sm font-semibold text-gray-700 dark:text-plas-gray-300">
                      Featured Product
                    </span>
                  </label>
                </div>

                <div className="flex items-center">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={orgFlags.isNew}
                      onChange={(e) => setOrgFlags({ ...orgFlags, isNew: e.target.checked })}
                      className="w-5 h-5 text-plas-green-500 bg-gray-100 dark:bg-plas-gray-900 border-gray-300 dark:border-plas-gray-600 rounded focus:ring-plas-green-500"
                    />
                    <span className="text-sm font-semibold text-gray-700 dark:text-plas-gray-300">
                      New Product
                    </span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Inventory & Pricing */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Inventory & Pricing
              </h2>

              <div className="grid grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 mb-2">
                    Price (USD) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={inventory.price}
                    onChange={(e) => setInventory({ ...inventory, price: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 border border-gray-300 dark:border-plas-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                    placeholder="0.00"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 mb-2">
                    Original Price
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={inventory.originalPrice}
                    onChange={(e) => setInventory({ ...inventory, originalPrice: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 border border-gray-300 dark:border-plas-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                    placeholder="0.00"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 mb-2">
                    Cost
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={inventory.cost}
                    onChange={(e) => setInventory({ ...inventory, cost: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 border border-gray-300 dark:border-plas-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                    placeholder="0.00"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 mb-2">
                    Stock Quantity *
                  </label>
                  <input
                    type="number"
                    value={inventory.stockQuantity}
                    onChange={(e) => setInventory({ ...inventory, stockQuantity: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 border border-gray-300 dark:border-plas-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                    placeholder="0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 mb-2">
                    Stock Status
                  </label>
                  <select
                    value={inventory.stockStatus}
                    onChange={(e) => setInventory({ ...inventory, stockStatus: e.target.value as any })}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 border border-gray-300 dark:border-plas-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                  >
                    <option value="in_stock">In Stock</option>
                    <option value="low_stock">Low Stock</option>
                    <option value="out_of_stock">Out of Stock</option>
                    <option value="pre_order">Pre-order</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 mb-2">
                    Min Order Quantity
                  </label>
                  <input
                    type="number"
                    value={inventory.minOrderQuantity}
                    onChange={(e) => setInventory({ ...inventory, minOrderQuantity: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 border border-gray-300 dark:border-plas-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 mb-2">
                    Max Order Quantity
                  </label>
                  <input
                    type="number"
                    value={inventory.maxOrderQuantity}
                    onChange={(e) => setInventory({ ...inventory, maxOrderQuantity: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 border border-gray-300 dark:border-plas-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Profit Margin Calculation */}
              {inventory.price && inventory.cost && (
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-blue-900 dark:text-blue-100">
                      Profit Margin:
                    </span>
                    <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                      {((((parseFloat(inventory.price) - parseFloat(inventory.cost)) / parseFloat(inventory.price)) * 100) || 0).toFixed(2)}%
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 4: Images */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Product Images
              </h2>

              {/* Upload Area */}
              <div className="border-2 border-dashed border-gray-300 dark:border-plas-gray-600 rounded-lg p-8 text-center hover:border-plas-green-500 transition-colors">
                <input
                  type="file"
                  id="image-upload"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <label
                  htmlFor="image-upload"
                  className="cursor-pointer flex flex-col items-center"
                >
                  <svg
                    className="w-16 h-16 text-gray-400 mb-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                  <p className="text-lg font-semibold text-gray-700 dark:text-plas-gray-300 mb-2">
                    Click to upload images
                  </p>
                  <p className="text-sm text-gray-500 dark:text-plas-gray-400">
                    PNG, JPG up to 10MB each
                  </p>
                </label>
              </div>

              {/* Image Grid */}
              {images.length > 0 && (
                <div className="grid grid-cols-3 gap-4">
                  {images.map((image, index) => (
                    <div
                      key={index}
                      className="relative group border-2 border-gray-200 dark:border-plas-gray-700 rounded-lg overflow-hidden"
                    >
                      <img
                        src={image.url}
                        alt={`Product ${index + 1}`}
                        className="w-full h-48 object-cover"
                      />

                      {/* Primary Badge */}
                      {image.isPrimary && (
                        <div className="absolute top-2 left-2 bg-plas-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                          Primary
                        </div>
                      )}

                      {/* Actions */}
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        {!image.isPrimary && (
                          <button
                            onClick={() => handleSetPrimaryImage(index)}
                            className="px-3 py-1 bg-white text-gray-900 rounded-lg text-sm font-semibold hover:bg-gray-100"
                          >
                            Set Primary
                          </button>
                        )}
                        <button
                          onClick={() => handleRemoveImage(index)}
                          className="px-3 py-1 bg-red-500 text-white rounded-lg text-sm font-semibold hover:bg-red-600"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200 dark:border-plas-gray-700">
            <div>
              {currentStep > 0 && (
                <button
                  onClick={handlePrevious}
                  className="px-6 py-3 border-2 border-gray-300 dark:border-plas-gray-600 text-gray-700 dark:text-plas-gray-300 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-plas-gray-700 transition-colors"
                >
                  ← Previous
                </button>
              )}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => handleSave(true)}
                className="px-6 py-3 border-2 border-plas-green-500 text-plas-green-600 dark:text-plas-green-400 rounded-lg font-semibold hover:bg-plas-green-50 dark:hover:bg-plas-green-900/20 transition-colors"
              >
                Save as Draft
              </button>

              {currentStep < steps.length - 1 ? (
                <button
                  onClick={handleNext}
                  className="px-6 py-3 bg-plas-green-500 text-white rounded-lg font-semibold hover:bg-plas-green-600 transition-colors shadow-md hover:shadow-lg"
                >
                  Next →
                </button>
              ) : (
                <button
                  onClick={() => handleSave(false)}
                  className="px-6 py-3 bg-plas-green-500 text-white rounded-lg font-semibold hover:bg-plas-green-600 transition-colors shadow-md hover:shadow-lg"
                >
                  Create Product
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-6 flex justify-center">
          <Link
            href="/admin/products"
            className="text-gray-600 dark:text-plas-gray-400 hover:text-gray-900 dark:hover:text-white font-medium"
          >
            ← Back to Products
          </Link>
        </div>
      </div>
    </PageContainer>
  )
}
