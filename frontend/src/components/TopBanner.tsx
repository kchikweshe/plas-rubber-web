'use client'
import React from 'react'

/**
 * TopBanner - Promotional banner with contact information
 * Height: h-10 (40px)
 * Background: Brand green with white text
 * Features: Promotional message, contact info (hidden on mobile)
 */
export default function TopBanner() {
  return (
    <div className="bg-plas-green-500 dark:bg-plas-green-500 light:bg-plas-green-600 text-white">
      <div className="max-w-[1920px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-10 text-sm">
          {/* Left: Promotional message */}
          <div className="flex items-center gap-2">
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span className="font-medium">
              Safe Shopping & Free Delivery on Orders Over $100
            </span>
          </div>

          {/* Right: Contact info (hidden on mobile) */}
          <div className="hidden md:flex items-center gap-6">
            <a
              href="tel:+263123456"
              className="flex items-center gap-2 hover:text-plas-white transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <span>+263 123 456</span>
            </a>
            <a
              href="mailto:info@plasrubber.com"
              className="flex items-center gap-2 hover:text-plas-white transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <span>info@plasrubber.com</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
