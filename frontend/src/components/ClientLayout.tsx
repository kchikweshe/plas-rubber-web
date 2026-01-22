'use client'
import React, { ReactNode } from 'react'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { CartProvider } from '@/contexts/CartContext'
import { NotificationProvider } from '@/contexts/NotificationContext'
import { DevPanelProvider } from '@/contexts/DevPanelContext'
import Header from './Header'
import NotificationContainer from './NotificationContainer'
import GlobalDevPanel from './GlobalDevPanel'

interface ClientLayoutProps {
  children: ReactNode
  footer: ReactNode
}

export default function ClientLayout({ children, footer }: ClientLayoutProps) {
  return (
    <ThemeProvider>
      <DevPanelProvider>
        <NotificationProvider>
          <CartProvider>
            <Header />
            <main className="dark:bg-plas-darker light:bg-gray-50 min-h-screen p-3.5">
              {children}
            </main>
            {footer}
            <NotificationContainer />
            {/* GlobalDevPanel - automatically collects state from all useDevPanel hooks */}
            <GlobalDevPanel />
          </CartProvider>
        </NotificationProvider>
      </DevPanelProvider>
    </ThemeProvider>
  )
}
