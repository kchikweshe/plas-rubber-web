import React from 'react'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import PriceDisplay from '../PriceDisplay'

describe('PriceDisplay Component', () => {
  it('should display USD price correctly', () => {
    render(<PriceDisplay amount={99.99} currency="USD" />)
    expect(screen.getByText('$99.99')).toBeInTheDocument()
  })

  it('should display ZWG price correctly', () => {
    render(<PriceDisplay amount={5000} currency="ZWG" />)
    expect(screen.getByText('ZWG 5,000.00')).toBeInTheDocument()
  })

  it('should handle large numbers with commas', () => {
    render(<PriceDisplay amount={1234567.89} currency="USD" />)
    expect(screen.getByText('$1,234,567.89')).toBeInTheDocument()
  })

  it('should apply custom className', () => {
    const { container } = render(
      <PriceDisplay amount={99.99} currency="USD" className="custom-class" />
    )
    expect(container.firstChild).toHaveClass('custom-class')
  })

  it('should handle zero price', () => {
    render(<PriceDisplay amount={0} currency="USD" />)
    expect(screen.getByText('$0.00')).toBeInTheDocument()
  })

  it('should display label when provided', () => {
    render(<PriceDisplay amount={99.99} currency="USD" label="Total" />)
    expect(screen.getByText('Total')).toBeInTheDocument()
    expect(screen.getByText('$99.99')).toBeInTheDocument()
  })

  it('should have proper semantic structure', () => {
    const { container } = render(<PriceDisplay amount={99.99} currency="USD" />)
    expect(container.firstChild?.nodeName).toBe('DIV')
  })
})
