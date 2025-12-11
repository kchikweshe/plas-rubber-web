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
    ? 'flex gap-6'
    : 'flex flex-col space-y-4'

  return (
    <nav className={`${baseClasses} ${className}`}>
      {items.map((item) => {
        const isActive = pathname === item.url

        return (
          <Link
            key={item.url}
            href={item.url}
            className={`
              flex items-center gap-2 transition-colors duration-200 text-sm font-medium py-2
              ${showActiveIndicator && isActive
                ? 'text-primary'
                : 'text-secondary hover:text-primary'
              }
            `}
          >
            {item.icon && <span className="w-5 h-5">{item.icon}</span>}
            <span>{item.name}</span>
          </Link>
        )
      })}
    </nav>
  )
}
