import "../styles/globals.css"
import React from 'react'
import Image from 'next/image'
import Sidebar from '../components/Sidebar'
import { Oswald } from 'next/font/google'

const oswald = Oswald({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
})

export const metadata = { title: 'PlasRubber', description: 'Plastics & Rubbers eCommerce' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={oswald.className}>
        <header className="flex items-center justify-between px-8 py-4 border-b border-border bg-white sticky top-0 z-50">
          <div className="flex items-center gap-3">
            <Image src="/logo.svg" alt="PlasRubber" width={180} height={40} className="text-primary" />
          </div>
          <div className="flex items-center gap-6">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                className="px-4 py-2 border border-border rounded-md w-80 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="flex items-center gap-4">
              <button className="text-secondary hover:text-primary transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </button>
              <button className="text-secondary hover:text-primary transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </button>
            </div>
          </div>
        </header>
        <div className="flex">
          <Sidebar />
          <main className="flex-1 p-8 bg-white">{children}</main>
        </div>
      </body>
    </html>
  )
}
