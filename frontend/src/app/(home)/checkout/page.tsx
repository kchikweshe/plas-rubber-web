'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useCart } from '@/contexts/CartContext'
import { calculateCartSummary } from '@/types/cart'
import PageContainer from '@/components/PageContainer'
import PriceDisplay from '@/components/PriceDisplay'
import Breadcrumb from '@/components/Breadcrumb'

export default function CheckoutPage() {
  const router = useRouter()
  const { cart, removeFromCart, updateQuantity } = useCart()
  const [isProcessing, setIsProcessing] = useState(false)

  // Form states
  const [billingInfo, setBillingInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'Zimbabwe',
  })

  const [shippingInfo, setShippingInfo] = useState({
    sameAsBilling: true,
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'Zimbabwe',
  })

  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cash' | 'mobile'>('card')

  const cartSummary = calculateCartSummary(cart)

  const handleBillingChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setBillingInfo({
      ...billingInfo,
      [e.target.name]: e.target.value,
    })
  }

  const handleShippingChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setShippingInfo({
      ...shippingInfo,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)

    // TODO: Implement actual payment processing
    // For now, just simulate a delay
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Redirect to success page (to be created)
    router.push('/checkout/success')
  }

  // Redirect if cart is empty
  if (cart.items.length === 0) {
    return (
      <PageContainer>
        <div className="max-w-2xl mx-auto py-20 text-center">
          <svg
            className="w-24 h-24 mx-auto mb-6 text-gray-400 dark:text-plas-gray-600 light:text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
            />
          </svg>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white light:text-gray-900 mb-4">
            Your cart is empty
          </h1>
          <p className="text-gray-600 dark:text-plas-gray-400 light:text-gray-600 mb-8">
            Add some products to your cart before checking out.
          </p>
          <Link
            href="/products"
            className="inline-block px-8 py-4 bg-plas-green-500 text-white rounded-brand font-bold hover:bg-plas-green-600 transition-all shadow-green"
          >
            Continue Shopping
          </Link>
        </div>
      </PageContainer>
    )
  }

  return (
    <PageContainer>
      <div className="max-w-7xl mx-auto py-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Breadcrumb items={[{ label: 'Checkout', active: true }]} />
        </div>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white light:text-gray-900 mb-2">
            Checkout
          </h1>
          <p className="text-gray-600 dark:text-plas-gray-400 light:text-gray-600">
            Complete your order
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Forms */}
            <div className="lg:col-span-2 space-y-6">
              {/* Billing Information */}
              <div className="bg-white dark:bg-plas-gray-800 light:bg-white border border-gray-200 dark:border-plas-gray-700 light:border-gray-200 rounded-brand-lg p-6 shadow-sm">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white light:text-gray-900 mb-6">
                  Billing Information
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 light:text-gray-700 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      required
                      value={billingInfo.firstName}
                      onChange={handleBillingChange}
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 light:bg-gray-50 border border-gray-300 dark:border-plas-gray-600 light:border-gray-300 rounded-brand text-gray-900 dark:text-white light:text-gray-900 focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 light:text-gray-700 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      required
                      value={billingInfo.lastName}
                      onChange={handleBillingChange}
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 light:bg-gray-50 border border-gray-300 dark:border-plas-gray-600 light:border-gray-300 rounded-brand text-gray-900 dark:text-white light:text-gray-900 focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 light:text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={billingInfo.email}
                      onChange={handleBillingChange}
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 light:bg-gray-50 border border-gray-300 dark:border-plas-gray-600 light:border-gray-300 rounded-brand text-gray-900 dark:text-white light:text-gray-900 focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 light:text-gray-700 mb-2">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={billingInfo.phone}
                      onChange={handleBillingChange}
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 light:bg-gray-50 border border-gray-300 dark:border-plas-gray-600 light:border-gray-300 rounded-brand text-gray-900 dark:text-white light:text-gray-900 focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 light:text-gray-700 mb-2">
                      Address *
                    </label>
                    <input
                      type="text"
                      name="address"
                      required
                      value={billingInfo.address}
                      onChange={handleBillingChange}
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 light:bg-gray-50 border border-gray-300 dark:border-plas-gray-600 light:border-gray-300 rounded-brand text-gray-900 dark:text-white light:text-gray-900 focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 light:text-gray-700 mb-2">
                      City *
                    </label>
                    <input
                      type="text"
                      name="city"
                      required
                      value={billingInfo.city}
                      onChange={handleBillingChange}
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 light:bg-gray-50 border border-gray-300 dark:border-plas-gray-600 light:border-gray-300 rounded-brand text-gray-900 dark:text-white light:text-gray-900 focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 light:text-gray-700 mb-2">
                      State/Province *
                    </label>
                    <input
                      type="text"
                      name="state"
                      required
                      value={billingInfo.state}
                      onChange={handleBillingChange}
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 light:bg-gray-50 border border-gray-300 dark:border-plas-gray-600 light:border-gray-300 rounded-brand text-gray-900 dark:text-white light:text-gray-900 focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 light:text-gray-700 mb-2">
                      ZIP/Postal Code *
                    </label>
                    <input
                      type="text"
                      name="zipCode"
                      required
                      value={billingInfo.zipCode}
                      onChange={handleBillingChange}
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 light:bg-gray-50 border border-gray-300 dark:border-plas-gray-600 light:border-gray-300 rounded-brand text-gray-900 dark:text-white light:text-gray-900 focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 light:text-gray-700 mb-2">
                      Country *
                    </label>
                    <select
                      name="country"
                      required
                      value={billingInfo.country}
                      onChange={handleBillingChange}
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 light:bg-gray-50 border border-gray-300 dark:border-plas-gray-600 light:border-gray-300 rounded-brand text-gray-900 dark:text-white light:text-gray-900 focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                    >
                      <option value="Zimbabwe">Zimbabwe</option>
                      <option value="South Africa">South Africa</option>
                      <option value="Botswana">Botswana</option>
                      <option value="Zambia">Zambia</option>
                      <option value="Mozambique">Mozambique</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Shipping Information */}
              <div className="bg-white dark:bg-plas-gray-800 light:bg-white border border-gray-200 dark:border-plas-gray-700 light:border-gray-200 rounded-brand-lg p-6 shadow-sm">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white light:text-gray-900 mb-6">
                  Shipping Information
                </h2>
                <div className="mb-4">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={shippingInfo.sameAsBilling}
                      onChange={(e) =>
                        setShippingInfo({ ...shippingInfo, sameAsBilling: e.target.checked })
                      }
                      className="w-5 h-5 text-plas-green-500 bg-gray-100 dark:bg-plas-gray-900 light:bg-gray-100 border-gray-300 dark:border-plas-gray-600 light:border-gray-300 rounded focus:ring-plas-green-500"
                    />
                    <span className="text-gray-700 dark:text-plas-gray-300 light:text-gray-700 font-semibold">
                      Same as billing address
                    </span>
                  </label>
                </div>

                {!shippingInfo.sameAsBilling && (
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 light:text-gray-700 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        required
                        value={shippingInfo.firstName}
                        onChange={handleShippingChange}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 light:bg-gray-50 border border-gray-300 dark:border-plas-gray-600 light:border-gray-300 rounded-brand text-gray-900 dark:text-white light:text-gray-900 focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 light:text-gray-700 mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        required
                        value={shippingInfo.lastName}
                        onChange={handleShippingChange}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 light:bg-gray-50 border border-gray-300 dark:border-plas-gray-600 light:border-gray-300 rounded-brand text-gray-900 dark:text-white light:text-gray-900 focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 light:text-gray-700 mb-2">
                        Address *
                      </label>
                      <input
                        type="text"
                        name="address"
                        required
                        value={shippingInfo.address}
                        onChange={handleShippingChange}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 light:bg-gray-50 border border-gray-300 dark:border-plas-gray-600 light:border-gray-300 rounded-brand text-gray-900 dark:text-white light:text-gray-900 focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 light:text-gray-700 mb-2">
                        City *
                      </label>
                      <input
                        type="text"
                        name="city"
                        required
                        value={shippingInfo.city}
                        onChange={handleShippingChange}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 light:bg-gray-50 border border-gray-300 dark:border-plas-gray-600 light:border-gray-300 rounded-brand text-gray-900 dark:text-white light:text-gray-900 focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 light:text-gray-700 mb-2">
                        State/Province *
                      </label>
                      <input
                        type="text"
                        name="state"
                        required
                        value={shippingInfo.state}
                        onChange={handleShippingChange}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 light:bg-gray-50 border border-gray-300 dark:border-plas-gray-600 light:border-gray-300 rounded-brand text-gray-900 dark:text-white light:text-gray-900 focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 light:text-gray-700 mb-2">
                        ZIP/Postal Code *
                      </label>
                      <input
                        type="text"
                        name="zipCode"
                        required
                        value={shippingInfo.zipCode}
                        onChange={handleShippingChange}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 light:bg-gray-50 border border-gray-300 dark:border-plas-gray-600 light:border-gray-300 rounded-brand text-gray-900 dark:text-white light:text-gray-900 focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 dark:text-plas-gray-300 light:text-gray-700 mb-2">
                        Country *
                      </label>
                      <select
                        name="country"
                        required
                        value={shippingInfo.country}
                        onChange={handleShippingChange}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-plas-gray-900 light:bg-gray-50 border border-gray-300 dark:border-plas-gray-600 light:border-gray-300 rounded-brand text-gray-900 dark:text-white light:text-gray-900 focus:ring-2 focus:ring-plas-green-500 focus:border-transparent"
                      >
                        <option value="Zimbabwe">Zimbabwe</option>
                        <option value="South Africa">South Africa</option>
                        <option value="Botswana">Botswana</option>
                        <option value="Zambia">Zambia</option>
                        <option value="Mozambique">Mozambique</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>

              {/* Payment Method */}
              <div className="bg-white dark:bg-plas-gray-800 light:bg-white border border-gray-200 dark:border-plas-gray-700 light:border-gray-200 rounded-brand-lg p-6 shadow-sm">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white light:text-gray-900 mb-6">
                  Payment Method
                </h2>
                <div className="space-y-4">
                  <label className="flex items-center gap-3 p-4 border-2 border-gray-300 dark:border-plas-gray-600 light:border-gray-300 rounded-brand cursor-pointer hover:border-plas-green-500 transition-all">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={(e) => setPaymentMethod(e.target.value as 'card')}
                      className="w-5 h-5 text-plas-green-500"
                    />
                    <div className="flex-1">
                      <span className="font-semibold text-gray-900 dark:text-white light:text-gray-900">
                        Credit/Debit Card
                      </span>
                      <p className="text-sm text-gray-600 dark:text-plas-gray-400 light:text-gray-600">
                        Pay securely with your card
                      </p>
                    </div>
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                      />
                    </svg>
                  </label>

                  <label className="flex items-center gap-3 p-4 border-2 border-gray-300 dark:border-plas-gray-600 light:border-gray-300 rounded-brand cursor-pointer hover:border-plas-green-500 transition-all">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="mobile"
                      checked={paymentMethod === 'mobile'}
                      onChange={(e) => setPaymentMethod(e.target.value as 'mobile')}
                      className="w-5 h-5 text-plas-green-500"
                    />
                    <div className="flex-1">
                      <span className="font-semibold text-gray-900 dark:text-white light:text-gray-900">
                        Mobile Money
                      </span>
                      <p className="text-sm text-gray-600 dark:text-plas-gray-400 light:text-gray-600">
                        EcoCash, OneMoney, Telecash
                      </p>
                    </div>
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                      />
                    </svg>
                  </label>

                  <label className="flex items-center gap-3 p-4 border-2 border-gray-300 dark:border-plas-gray-600 light:border-gray-300 rounded-brand cursor-pointer hover:border-plas-green-500 transition-all">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cash"
                      checked={paymentMethod === 'cash'}
                      onChange={(e) => setPaymentMethod(e.target.value as 'cash')}
                      className="w-5 h-5 text-plas-green-500"
                    />
                    <div className="flex-1">
                      <span className="font-semibold text-gray-900 dark:text-white light:text-gray-900">
                        Cash on Delivery
                      </span>
                      <p className="text-sm text-gray-600 dark:text-plas-gray-400 light:text-gray-600">
                        Pay when you receive your order
                      </p>
                    </div>
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                  </label>
                </div>
              </div>
            </div>

            {/* Right Column - Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-plas-gray-800 light:bg-white border border-gray-200 dark:border-plas-gray-700 light:border-gray-200 rounded-brand-lg p-6 shadow-sm sticky top-24">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white light:text-gray-900 mb-6">
                  Order Summary
                </h2>

                {/* Cart Items */}
                <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                  {cart.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-3 pb-4 border-b border-gray-200 dark:border-plas-gray-700 light:border-gray-200"
                    >
                      {item.product.primaryImage && (
                        <img
                          src={item.product.primaryImage}
                          alt={item.product.name}
                          className="w-16 h-16 object-cover rounded"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-sm text-gray-900 dark:text-white light:text-gray-900 line-clamp-2">
                          {item.product.name}
                        </h3>
                        {item.variantName && (
                          <p className="text-xs text-gray-600 dark:text-plas-gray-400 light:text-gray-600 mt-1">
                            {item.variantName}
                          </p>
                        )}
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-sm text-gray-600 dark:text-plas-gray-400 light:text-gray-600">
                            Qty: {item.quantity}
                          </span>
                          <span className="font-bold text-sm text-plas-green-600 dark:text-plas-green-400 light:text-plas-green-600">
                            <PriceDisplay amount={item.price * item.quantity} currency="USD" />
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Summary Totals */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-700 dark:text-plas-gray-300 light:text-gray-700">
                    <span>Subtotal:</span>
                    <span className="font-semibold">
                      <PriceDisplay amount={cartSummary.subtotal} currency="USD" />
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-700 dark:text-plas-gray-300 light:text-gray-700">
                    <span>Tax (15%):</span>
                    <span className="font-semibold">
                      <PriceDisplay amount={cartSummary.tax} currency="USD" />
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-700 dark:text-plas-gray-300 light:text-gray-700">
                    <span>Shipping:</span>
                    <span className="font-semibold">
                      {cartSummary.shipping === 0 ? (
                        <span className="text-plas-green-500">FREE</span>
                      ) : (
                        <PriceDisplay amount={cartSummary.shipping} currency="USD" />
                      )}
                    </span>
                  </div>
                  <div className="pt-3 border-t border-gray-300 dark:border-plas-gray-600 light:border-gray-300">
                    <div className="flex justify-between text-gray-900 dark:text-white light:text-gray-900">
                      <span className="font-bold text-lg">Total:</span>
                      <span className="font-bold text-xl text-plas-green-600 dark:text-plas-green-400 light:text-plas-green-600">
                        <PriceDisplay amount={cartSummary.total} currency="USD" />
                      </span>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full px-6 py-4 bg-plas-green-500 text-white rounded-brand font-bold text-lg hover:bg-plas-green-600 transition-all shadow-green disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                >
                  {isProcessing ? (
                    <>
                      <svg
                        className="w-6 h-6 animate-spin"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                        />
                      </svg>
                      Processing...
                    </>
                  ) : (
                    <>
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      Place Order
                    </>
                  )}
                </button>

                <p className="text-xs text-gray-600 dark:text-plas-gray-400 light:text-gray-600 text-center mt-4">
                  By placing an order, you agree to our Terms & Conditions and Privacy Policy.
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </PageContainer>
  )
}
