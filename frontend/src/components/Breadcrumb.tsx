'use client'
import React from 'react'
import Link from 'next/link'

export interface BreadcrumbItem {
  label: string
  href?: string
  active?: boolean
}

interface BreadcrumbProps {
  items: BreadcrumbItem[]
  className?: string
}

/**
 * Breadcrumb Navigation Component
 * Displays hierarchical navigation path
 */
export default function Breadcrumb({ items, className = '' }: BreadcrumbProps) {
  return (
    <nav
      className={`flex items-center gap-2 text-sm text-gray-600 dark:text-plas-gray-400 light:text-gray-600 ${className}`}
      aria-label="Breadcrumb"
    >
      {/* Home Link */}
      <Link
        href="/"
        className="hover:text-plas-green-500 transition-colors font-medium"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
          />
        </svg>
      </Link>

      {/* Breadcrumb Items */}
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <span className="text-gray-400 dark:text-plas-gray-600 light:text-gray-400">/</span>
          {item.active || !item.href ? (
            <span className="text-gray-900 dark:text-white light:text-gray-900 font-semibold">
              {item.label}
            </span>
          ) : (
            <Link
              href={item.href}
              className="hover:text-plas-green-500 transition-colors font-medium"
            >
              {item.label}
            </Link>
          )}
        </React.Fragment>
      ))}
    </nav>
  )
}

/**
 * Helper function to generate common breadcrumb paths
 */
export function generateBreadcrumbs(
  path: string,
  customLabels?: Record<string, string>
): BreadcrumbItem[] {
  const segments = path.split('/').filter(Boolean)
  const items: BreadcrumbItem[] = []

  segments.forEach((segment, index) => {
    const href = '/' + segments.slice(0, index + 1).join('/')
    const isLast = index === segments.length - 1

    // Use custom label if provided, otherwise capitalize segment
    const label = customLabels?.[segment] ||
      segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ')

    items.push({
      label,
      href: isLast ? undefined : href,
      active: isLast,
    })
  })

  return items
}
