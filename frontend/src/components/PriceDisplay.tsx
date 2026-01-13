/**
 * PriceDisplay Component
 * Single Responsibility: Display formatted prices
 * Open/Closed: Extensible for new currencies without modification
 */

import React from 'react'
import { formatPrice, SupportedCurrency } from '@/lib/currency'
interface PriceDisplayProps {
  amount: number
  currency: SupportedCurrency
  label?: string
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

const sizeClasses = {
  sm: 'text-base',
  md: 'text-lg',
  lg: 'text-2xl',
}

/**
 * Displays a formatted price with proper currency symbol
 *
 * Following SOLID Principles:
 * - Single Responsibility: Only handles price display
 * - Open/Closed: Can extend for new currencies
 * - Liskov Substitution: Can be used anywhere price display is needed
 * - Interface Segregation: Minimal, focused props
 * - Dependency Inversion: Depends on formatPrice abstraction
 */
export default function PriceDisplay({
  amount,
  currency,
  label,
  className = '',
  size = 'md',
}: PriceDisplayProps) {
  const formattedPrice = formatPrice(amount, currency)

  return (
    <div className={`font-semibold ${sizeClasses[size]} ${className}`.trim()}>
      {label && <span className="text-secondary text-sm block mb-1">{label}</span>}
      <span className="text-primary">{formattedPrice}</span>
    </div>
  )
}
