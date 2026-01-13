'use client'
import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { NotificationProvider } from '@/contexts/NotificationContext'
import NotificationContainer from '@/components/NotificationContainer'
import "../../../styles/globals.css"
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  const navItems = [
    { name: 'Dashboard', href: '/admin', icon: '📊' },
    { name: 'Products', href: '/admin/products', icon: '📦' },
    { name: 'Categories', href: '/admin/categories', icon: '🏷️' },
    { name: 'Orders', href: '/admin/orders', icon: '🛒' },
    { name: 'Customers', href: '/admin/customers', icon: '👥' },
    { name: 'Settings', href: '/admin/settings', icon: '⚙️' }
  ]

  const isActive = (href: string) => {
    if (href === '/admin') {
      return pathname === href
    }
    return pathname.startsWith(href)
  }

  return (
    <ThemeProvider>
      <NotificationProvider>
        <div className="min-h-screen bg-gray-50 dark:bg-plas-darker light:bg-gray-50">
          {/* Admin Header */}
          <header className="bg-white dark:bg-plas-gray-800 light:bg-white border-b border-gray-200 dark:border-plas-gray-700 light:border-gray-200 sticky top-0 z-50 shadow-sm">
            <div className="px-8 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Link href="/" className="text-2xl font-bold">
                    <span className="text-plas-green-500">PLAS</span>
                    <span className="text-plas-orange-500">RUBBER</span>
                    <span className="ml-2 text-gray-600 dark:text-plas-gray-400 light:text-gray-600">Admin</span>
                  </Link>
                  <span className="px-3 py-1 bg-plas-green-500/10 text-plas-green-600 dark:text-plas-green-400 text-xs font-semibold rounded-full">
                    ADMIN PANEL
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <Link
                    href="/"
                    className="px-4 py-2 text-sm text-gray-600 dark:text-plas-gray-400 light:text-gray-600 hover:text-plas-green-500 transition-colors font-medium"
                  >
                    ← Back to Site
                  </Link>
                  <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-plas-gray-700 light:bg-gray-100 rounded-lg">
                    <div className="w-8 h-8 bg-plas-green-500 rounded-full flex items-center justify-center text-white font-semibold">
                      A
                    </div>
                    <span className="text-sm font-medium text-gray-900 dark:text-white light:text-gray-900">Admin</span>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <div className="flex">
            {/* Sidebar Navigation */}
            <aside className="w-64 bg-white dark:bg-plas-gray-800 light:bg-white border-r border-gray-200 dark:border-plas-gray-700 light:border-gray-200 min-h-[calc(100vh-73px)] sticky top-[73px]">
              <nav className="p-4">
                <ul className="space-y-1">
                  {navItems.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`
                          flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200
                          ${
                            isActive(item.href)
                              ? 'bg-plas-green-500 text-white shadow-md'
                              : 'text-gray-600 dark:text-plas-gray-400 light:text-gray-600 hover:bg-gray-100 dark:hover:bg-plas-gray-700 light:hover:bg-gray-100 hover:text-plas-green-500'
                          }
                        `}
                      >
                        <span className="text-xl">{item.icon}</span>
                        <span className="font-medium">{item.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 bg-gray-50 dark:bg-plas-darker light:bg-gray-50">
              <div className="max-w-7xl mx-auto">{children}</div>
            </main>
          </div>

          {/* Notification Container */}
          <NotificationContainer />
        </div>
      </NotificationProvider>
    </ThemeProvider>
  )
}
