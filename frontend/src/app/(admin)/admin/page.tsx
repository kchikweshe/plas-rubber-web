'use client'
import React from 'react'
import Link from 'next/link'
import PageContainer from '@/components/PageContainer'

export default function AdminDashboard() {
  const stats = [
    { label: 'Total Products', value: '1,234', change: '+12%', icon: '📦', color: 'bg-blue-500' },
    { label: 'Total Orders', value: '856', change: '+8%', icon: '🛒', color: 'bg-green-500' },
    { label: 'Customers', value: '5,432', change: '+15%', icon: '👥', color: 'bg-purple-500' },
    { label: 'Revenue', value: '$45.2K', change: '+23%', icon: '💰', color: 'bg-yellow-500' }
  ]

  const recentOrders = [
    { id: '#1234', customer: 'John Doe', product: 'PVC Pipe', amount: '$125.00', status: 'Completed' },
    { id: '#1235', customer: 'Jane Smith', product: 'Rubber Sheeting', amount: '$250.00', status: 'Processing' },
    { id: '#1236', customer: 'Bob Johnson', product: 'Conveyor Belt', amount: '$450.00', status: 'Pending' },
    { id: '#1237', customer: 'Alice Brown', product: 'Vee Belt', amount: '$99.99', status: 'Completed' }
  ]

  const quickActions = [
    { label: 'Add New Product', href: '/admin/products', icon: '➕', color: 'bg-primary' },
    { label: 'View Orders', href: '/admin/orders', icon: '📋', color: 'bg-blue-500' },
    { label: 'Manage Categories', href: '/admin/categories', icon: '🏷️', color: 'bg-purple-500' },
    { label: 'Customer List', href: '/admin/customers', icon: '👥', color: 'bg-green-500' }
  ]

  return (
    <div>
      <section
        className="bg-white rounded-lg p-6 shadow-md border border-border mb-6">
        <h1 className="text-2xl font-bold text-primary mb-2">Welcome back, Admin!</h1>
        <p className="text-secondary text-sm">Here's a summary of your store's performance.</p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-lg p-6 shadow-md border border-border">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center text-2xl`}>
                {stat.icon}
              </div>
              <span className="text-sm font-semibold text-green-600">{stat.change}</span>
            </div>
            <div>
              <p className="text-secondary text-sm mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-primary">{stat.value}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="bg-white rounded-lg p-6 shadow-md border border-border">
        <h2 className="text-xl font-bold text-primary mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className="flex flex-col items-center gap-3 p-4 rounded-lg border-2 border-border hover:border-primary transition-all duration-200 hover:shadow-md"
            >
              <div className={`w-14 h-14 ${action.color} rounded-full flex items-center justify-center text-2xl`}>
                {action.icon}
              </div>
              <span className="text-sm font-semibold text-secondary text-center">{action.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-lg shadow-md border border-border">
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-primary">Recent Orders</h2>
            <Link href="/admin/orders" className="text-sm text-primary hover:underline">
              View All →
            </Link>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-cardBg">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-secondary uppercase tracking-wider">
                  Order ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-secondary uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-secondary uppercase tracking-wider">
                  Product
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-secondary uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-secondary uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-cardBg transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-primary">
                    {order.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary">{order.customer}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary">{order.product}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-secondary">
                    {order.amount}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-3 py-1 text-xs font-semibold rounded-full ${order.status === 'Completed'
                          ? 'bg-green-100 text-green-800'
                          : order.status === 'Processing'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
