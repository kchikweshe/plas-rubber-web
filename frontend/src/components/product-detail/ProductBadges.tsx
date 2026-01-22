import { Product, getDiscountPercentage } from '@/types/product'

type Props = {
  product: Product
  currentPrice: number
}

export default function ProductBadges({ product, currentPrice }: Props) {
  const discount = product.originalPrice
    ? getDiscountPercentage(product.originalPrice, currentPrice)
    : 0

  return (
    <div className="absolute top-6 left-6 z-10 flex flex-col gap-2">
      {product.isNew && (
        <span className="px-4 py-2 bg-plas-green-500 text-white text-sm font-bold uppercase tracking-wider rounded-brand shadow-green">
          New Arrival
        </span>
      )}
      {product.isOnSale && discount > 0 && (
        <span className="px-4 py-2 bg-plas-orange-500 text-white text-sm font-bold uppercase tracking-wider rounded-brand shadow-green">
          -{discount}% Off
        </span>
      )}
      {product.isBestseller && (
        <span className="px-4 py-2 bg-plas-green-600 text-white text-sm font-bold uppercase tracking-wider rounded-brand shadow-green">
          Bestseller
        </span>
      )}
    </div>
  )
}
