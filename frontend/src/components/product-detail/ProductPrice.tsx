import { Product } from '@/types/product'

type Props = {
  product: Product
  currentPrice: number
}

const USD_TO_ZWG = 25.5

export default function ProductPrice({ product, currentPrice }: Props) {
  const priceZWG = (currentPrice * USD_TO_ZWG).toFixed(2)

  return (
    <div className="bg-white dark:bg-plas-gray-800 light:bg-white border border-gray-200 dark:border-plas-gray-700 light:border-gray-200 rounded-brand-lg p-6 shadow-sm">
      <div className="flex items-baseline gap-4 mb-3">
        {product.originalPrice && Number(product.originalPrice) > currentPrice && (
          <span
            data-testid="original-price"
            className="text-xl text-gray-500 dark:text-plas-gray-500 light:text-gray-500 line-through"
          >
            ${Number(product.originalPrice).toFixed(2)}
          </span>
        )}
        <span
          data-testid="price-usd"
          className="text-4xl font-bold text-gray-900 dark:text-white light:text-gray-900"
        >
          ${currentPrice.toFixed(2)}
        </span>
      </div>
      <div
        data-testid="price-zwg"
        className="text-xl font-bold text-plas-green-600 dark:text-plas-green-400 light:text-plas-green-600"
      >
        ZWG {priceZWG}
      </div>
      <p className="text-xs text-gray-600 dark:text-plas-gray-400 light:text-gray-600 mt-2">
        Exchange rate: 1 USD = {USD_TO_ZWG} ZWG
      </p>
    </div>
  )
}
