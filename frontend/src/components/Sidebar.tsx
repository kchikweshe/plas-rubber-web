'use client'
import React from 'react'
import Navbar, { NavItem } from './Navbar'
import { categories } from '../lib/categories'

export default function Sidebar() {
  const mainNavItems: NavItem[] = [
    { name: 'Discover', url: '/' },
    { name: 'All Products', url: '/products' },
    { name: 'About', url: '/about' },
    { name: 'Contact', url: '/contact' }
  ]

  const categoryNavItems: NavItem[] = categories.map(cat => ({
    name: cat.name,
    url: `/category/${cat.slug}`
  }))

  return (
    <aside className="w-64 bg-white border-r border-border h-full sticky top-0">
      <div className="p-6">
        <Navbar items={mainNavItems} variant="vertical" />

        <div className="mt-8">
          <h3 className="text-xs uppercase tracking-wider text-secondary/60 font-semibold mb-4">
            Categories
          </h3>
          <Navbar items={categoryNavItems} variant="vertical" />
        </div>
      </div>
    </aside>
  )
}
