'use client'
import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export type NavItem = {
  name: string
  url: string
  icon?: React.ReactNode
}

type NavbarProps = {
  items: NavItem[]
  variant?: 'horizontal' | 'vertical'
  className?: string
  showActiveIndicator?: boolean
}

export default function Navbar({
  items,
  variant = 'horizontal',
  className = '',
  showActiveIndicator = true
}: NavbarProps) {
  const pathname = usePathname()

  const baseClasses = variant === 'horizontal'
    ? 'flex gap-8'
    : 'flex flex-col space-y-2'

  return (
    <nav className={`${baseClasses} ${className}`}>
      {items.map((item) => {
        const isActive = pathname === item.url

        return (
          <Link
            key={item.url}
            href={item.url}
            className={`
              relative flex items-center gap-2 transition-all duration-200 text-sm font-semibold px-4 py-2 rounded-epic
              ${showActiveIndicator && isActive
                ? 'text-white bg-epic-blue-500'
                : 'text-epic-gray-200 hover:text-white hover:bg-epic-gray-700'
              }
            `}
          >
            {item.icon && <span className="w-5 h-5">{item.icon}</span>}
            <span>{item.name}</span>
            {showActiveIndicator && isActive && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-epic-blue-500"></span>
            )}
          </Link>
        )
      })}
    </nav>
  )
}
