import React from 'react'
import PageContainer from '@/components/PageContainer'
import Breadcrumb from '@/components/Breadcrumb'

export default function ContactPage() {
  return (
    <PageContainer variant="narrow">
      {/* Breadcrumb */}
      <div className="max-w-[1920px] mx-auto px-6 lg:px-12 py-6">
        <Breadcrumb items={[{ label: 'Contact', active: true }]} />
      </div>

      <PageContainer.Header
        title="Contact Us"
        description="Get in touch with our team. We're here to help with your industrial materials needs."
      />

      <div className="space-y-8">

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-cardBg p-6 rounded-lg">
            <h2 className="text-xl font-bold text-primary mb-4">Contact Information</h2>
            <div className="space-y-3 text-secondary">
              <div>
                <p className="font-semibold">Phone</p>
                <p>+1 (555) 123-4567</p>
              </div>
              <div>
                <p className="font-semibold">Email</p>
                <p>info@plasrubber.com</p>
              </div>
              <div>
                <p className="font-semibold">Address</p>
                <p>123 Industrial Blvd<br />Manufacturing City, ST 12345</p>
              </div>
            </div>
          </div>

          <div className="bg-cardBg p-6 rounded-lg">
            <h2 className="text-xl font-bold text-primary mb-4">Business Hours</h2>
            <div className="space-y-2 text-secondary">
              <div className="flex justify-between">
                <span>Monday - Friday:</span>
                <span className="font-semibold">8:00 AM - 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday:</span>
                <span className="font-semibold">9:00 AM - 2:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday:</span>
                <span className="font-semibold">Closed</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-border p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-primary mb-6">Send us a message</h2>
          <form className="space-y-4">
            <div>
              <label className="block text-secondary font-semibold mb-2">Name</label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-secondary font-semibold mb-2">Email</label>
              <input
                type="email"
                className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-secondary font-semibold mb-2">Message</label>
              <textarea
                rows={5}
                className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="How can we help you?"
              />
            </div>
            <button
              type="submit"
              className="px-8 py-3 bg-primary text-white rounded-md hover:bg-hover transition-colors duration-200 font-semibold"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </PageContainer>
  )
}
