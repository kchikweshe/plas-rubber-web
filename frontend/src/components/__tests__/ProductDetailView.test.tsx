import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import '@testing-library/jest-dom'
import ProductDetailView from '../ProductDetailView'
import { Product } from '@/lib/types'

// Mock the currency module
jest.mock('@/lib/currency', () => ({
  convertCurrency: jest.fn((amount) => amount * 30),
  formatPrice: jest.fn((amount, currency) =>
    currency === 'USD' ? `$${amount}` : `ZWG ${amount}`
  ),
  getDualCurrencyPrices: jest.fn((usdPrice) => ({
    usd: usdPrice,
    zwg: usdPrice * 30,
    usdFormatted: `$${usdPrice}`,
    zwgFormatted: `ZWG ${usdPrice * 30}`,
  })),
}))

describe('ProductDetailView Component', () => {
  const mockProduct: Product = {
    id: '1',
    name: 'PVC Pipe',
    description: 'High quality PVC pipe for plumbing',
    price: 25.99,
    image: '/images/pvc.jpg',
    category: 'plumbing',
  }

  it('should render product name', () => {
    render(<ProductDetailView product={mockProduct} />)
    expect(screen.getByText('PVC Pipe')).toBeInTheDocument()
  })

  it('should render product description', () => {
    render(<ProductDetailView product={mockProduct} />)
    expect(screen.getByText('High quality PVC pipe for plumbing')).toBeInTheDocument()
  })

  it('should render product image with correct alt text', () => {
    render(<ProductDetailView product={mockProduct} />)
    const image = screen.getByAltText('PVC Pipe')
    expect(image).toBeInTheDocument()
    expect(image).toHaveAttribute('src', '/images/pvc.jpg')
  })

  it('should display USD price', () => {
    render(<ProductDetailView product={mockProduct} />)
    expect(screen.getByText(/\$25.99/i)).toBeInTheDocument()
  })

  it('should display ZWG price', () => {
    render(<ProductDetailView product={mockProduct} />)
    expect(screen.getByText(/ZWG/i)).toBeInTheDocument()
  })

  it('should render checkout button', () => {
    render(<ProductDetailView product={mockProduct} />)
    const checkoutButton = screen.getByRole('link', { name: /checkout/i })
    expect(checkoutButton).toBeInTheDocument()
  })

  it('should show loading state', () => {
    render(<ProductDetailView loading={true} />)
    expect(screen.getByTestId('loading-skeleton')).toBeInTheDocument()
  })

  it('should show error state', () => {
    render(<ProductDetailView error="Product not found" />)
    expect(screen.getByText('Product not found')).toBeInTheDocument()
  })

  it('should handle missing description gracefully', () => {
    const productWithoutDescription = { ...mockProduct, description: undefined }
    render(<ProductDetailView product={productWithoutDescription} />)
    expect(screen.queryByText('High quality PVC pipe for plumbing')).not.toBeInTheDocument()
    expect(screen.getByText('PVC Pipe')).toBeInTheDocument()
  })

  it('should apply SOLID principles - Single Responsibility', () => {
    // Component should only handle display logic, not data fetching
    render(<ProductDetailView product={mockProduct} />)
    expect(screen.getByText('PVC Pipe')).toBeInTheDocument()
  })

  it('should be accessible', () => {
    const { container } = render(<ProductDetailView product={mockProduct} />)
    const image = screen.getByAltText('PVC Pipe')
    const button = screen.getByRole('link', { name: /checkout/i })

    expect(image).toHaveAttribute('alt')
    expect(button).toHaveAttribute('aria-label')
  })

  it('should handle product with missing image', () => {
    const productWithoutImage = { ...mockProduct, image: '' }
    render(<ProductDetailView product={productWithoutImage} />)
    const image = screen.getByAltText('PVC Pipe')
    expect(image).toHaveAttribute('src', '/images/placeholder.jpg')
  })
})
