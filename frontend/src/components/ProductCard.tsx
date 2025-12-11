import React from 'react'
import Card from './ui/Card'
type Props = { id: string; name: string; price: number; image: string }
export default function ProductCard({ id, name, price, image }: Props) {
  return (
    <Card className="hover:shadow-xl transition-shadow duration-200">
      <img src={image} alt={name} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-bold text-primary">{name}</h3>
        <p className="mt-2 text-secondary font-semibold">${price.toFixed(2)}</p>
        <div className="mt-4">
          <button className="w-full px-4 py-2 rounded bg-primary text-white hover:bg-hover transition-colors duration-200 font-semibold">
            Add to cart
          </button>
        </div>
      </div>
    </Card>
  )
}
