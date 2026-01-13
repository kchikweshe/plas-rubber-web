'use client'
import React, { ReactNode } from 'react'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { CartProvider } from '@/contexts/CartContext'
import { NotificationProvider } from '@/contexts/NotificationContext'
import Header from './Header'
import NotificationContainer from './NotificationContainer'

interface ClientLayoutProps {
  children: ReactNode
  footer: ReactNode
}

export default function ClientLayout({ children, footer }: ClientLayoutProps) {
  return (
    <ThemeProvider>
      <NotificationProvider>
        <CartProvider>
          <Header />
          <main className="dark:bg-plas-darker light:bg-gray-50 min-h-screen">
            {children}
          </main>
          {footer}
          <NotificationContainer />
        </CartProvider>
      </NotificationProvider>
    </ThemeProvider>
  )
}
