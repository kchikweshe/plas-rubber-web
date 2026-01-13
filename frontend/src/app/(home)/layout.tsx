
import React from 'react'
import { Inter, Playfair_Display } from 'next/font/google'
import ClientLayout from '@/components/ClientLayout'
import PageContainer from '@/components/PageContainer'
import "../../../styles/globals.css"
// Body font - Inter
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

// Display font - Playfair Display
const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700', '800'],
})

export const metadata = { title: 'PlasRubber - Industrial Plastics & Rubber', description: 'Premium plastics and rubber products for industrial and commercial applications' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const footer = (
    <footer className="bg-plas-dark dark:bg-plas-dark light:bg-gray-100 border-t border-plas-gray-800 dark:border-plas-gray-800 light:border-gray-200 shadow-dark">
      <div className="max-w-[1920px] mx-auto px-6 lg:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-8">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-2">
              <span className="text-plas-green-500">PLAS</span>
              <span className="text-plas-orange-500">RUBBER</span>
            </h2>
            <p className="text-sm text-plas-gray-400 dark:text-plas-gray-400 light:text-gray-600 mb-4 max-w-md">
              Your premium destination for industrial plastics and rubber products. Quality materials for every application.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-plas-gray-800 dark:bg-plas-gray-800 light:bg-gray-200 hover:bg-plas-green-500 rounded-brand transition-all text-plas-gray-300 dark:text-plas-gray-300 light:text-gray-700 hover:text-white shadow-dark hover:shadow-glow-green">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-plas-gray-800 dark:bg-plas-gray-800 light:bg-gray-200 hover:bg-plas-green-500 rounded-brand transition-all text-plas-gray-300 dark:text-plas-gray-300 light:text-gray-700 hover:text-white shadow-dark hover:shadow-glow-green">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-white dark:text-white light:text-gray-900 mb-4 text-sm uppercase tracking-wider">Products</h3>
            <ul className="space-y-2 text-sm text-plas-gray-400 dark:text-plas-gray-400 light:text-gray-600">
              <li><a href="/products" className="hover:text-plas-green-400 transition-colors">All Products</a></li>
              <li><a href="/category/plastics" className="hover:text-plas-green-400 transition-colors">Plastics</a></li>
              <li><a href="/category/rubbers" className="hover:text-plas-green-400 transition-colors">Rubbers</a></li>
              <li><a href="/search" className="hover:text-plas-green-400 transition-colors">Discover</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white dark:text-white light:text-gray-900 mb-4 text-sm uppercase tracking-wider">Company</h3>
            <ul className="space-y-2 text-sm text-plas-gray-400 dark:text-plas-gray-400 light:text-gray-600">
              <li><a href="/about" className="hover:text-plas-green-400 transition-colors">About Us</a></li>
              <li><a href="/contact" className="hover:text-plas-green-400 transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-plas-green-400 transition-colors">Careers</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white dark:text-white light:text-gray-900 mb-4 text-sm uppercase tracking-wider">Support</h3>
            <ul className="space-y-2 text-sm text-plas-gray-400 dark:text-plas-gray-400 light:text-gray-600">
              <li><a href="#" className="hover:text-plas-green-400 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-plas-green-400 transition-colors">Shipping Info</a></li>
              <li><a href="#" className="hover:text-plas-green-400 transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-plas-green-400 transition-colors">FAQ</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-plas-gray-800 dark:border-plas-gray-800 light:border-gray-300 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-plas-gray-500 dark:text-plas-gray-500 light:text-gray-600">
            © 2025 PlasRubber. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-plas-gray-500 dark:text-plas-gray-500 light:text-gray-600">
            <a href="#" className="hover:text-plas-green-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-plas-green-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-plas-green-400 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className={inter.className}>
        <ClientLayout footer={footer}>
          <PageContainer>
            {children}
          </PageContainer>
        </ClientLayout>
      </body>
    </html>
  )
}
