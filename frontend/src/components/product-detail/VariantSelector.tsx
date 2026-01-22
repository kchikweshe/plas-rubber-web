'use client'

import { ProductVariant } from '@/types/product'

type Props = {
  variants: ProductVariant[]
  variantType: string
  selectedVariant: ProductVariant | null
  onSelectVariant: (variant: ProductVariant) => void
}

export default function VariantSelector({ variants, variantType, selectedVariant, onSelectVariant }: Props) {
  return (
    <div className="bg-white dark:bg-plas-gray-800 light:bg-white border border-gray-200 dark:border-plas-gray-700 light:border-gray-200 rounded-brand-lg p-5 shadow-sm">
      <label className="block font-bold text-gray-900 dark:text-white light:text-gray-900 mb-4 uppercase tracking-wider text-base">
        Select {variantType}:
      </label>
      <div className="grid grid-cols-4 gap-3">
        {variants.map((variant) => (
          <button
            key={variant.id}
            onClick={() => onSelectVariant(variant)}
            disabled={variant.stockQuantity === 0}
            className={`px-4 py-3 rounded-brand font-bold text-sm transition-all border-2 ${
              selectedVariant?.id === variant.id
                ? 'bg-plas-green-500 text-white border-plas-green-500 shadow-green'
                : variant.stockQuantity === 0
                ? 'bg-gray-200 dark:bg-plas-gray-900 light:bg-gray-200 text-gray-400 dark:text-plas-gray-600 light:text-gray-400 border-gray-300 dark:border-plas-gray-700 light:border-gray-300 cursor-not-allowed'
                : 'bg-gray-50 dark:bg-plas-gray-909 light:bg-gray-50 text-gray-900 dark:text-white light:text-gray-900 border-gray-300 dark:border-plas-gray-700 light:border-gray-300 hover:border-plas-green-500 hover:bg-gray-100 dark:hover:bg-plas-gray-700 light:hover:bg-gray-100'
            }`}
          >
            {variant.name}
          </button>
        ))}
      </div>
    </div>
  )
}
