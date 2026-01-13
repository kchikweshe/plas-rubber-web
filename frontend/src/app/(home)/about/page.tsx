import React from 'react'
import PageContainer from '@/components/PageContainer'
import Breadcrumb from '@/components/Breadcrumb'

export default function AboutPage() {
  return (
    <PageContainer>
      {/* Breadcrumb */}
      <div className="max-w-[1920px] mx-auto px-6 lg:px-12 py-6">
        <Breadcrumb items={[{ label: 'About', active: true }]} />
      </div>

      <PageContainer.Header title="About PlasRubber" />

      {/* Company Profile Section */}
      <PageContainer.Section>
        <div className="bg-white border border-border rounded-lg p-8 shadow-md">
          <h2 className="text-3xl font-bold text-primary mb-6">Company Profile</h2>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Our Story</h3>
              <p className="text-secondary leading-relaxed">
                Founded in 2003, PlasRubber has grown from a small local supplier to a leading
                provider of industrial plastics and rubber products. Our commitment to quality
                and customer satisfaction has been the cornerstone of our success for over two decades.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Our Mission</h3>
              <p className="text-secondary leading-relaxed">
                To deliver superior quality plastic and rubber materials that meet the evolving
                needs of industries worldwide. We strive to build lasting partnerships through
                exceptional service, innovation, and reliability.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-cardBg p-6 rounded-lg text-center">
              <div className="text-4xl font-bold text-primary mb-2">20+</div>
              <div className="text-secondary font-medium">Years of Experience</div>
            </div>
            <div className="bg-cardBg p-6 rounded-lg text-center">
              <div className="text-4xl font-bold text-primary mb-2">5000+</div>
              <div className="text-secondary font-medium">Happy Customers</div>
            </div>
            <div className="bg-cardBg p-6 rounded-lg text-center">
              <div className="text-4xl font-bold text-primary mb-2">1000+</div>
              <div className="text-secondary font-medium">Products Available</div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-primary mb-3">Core Values</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <div>
                  <h4 className="font-semibold text-secondary mb-1">Quality First</h4>
                  <p className="text-secondary text-sm">
                    We never compromise on product quality and maintain strict quality control standards.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <div>
                  <h4 className="font-semibold text-secondary mb-1">Customer Focus</h4>
                  <p className="text-secondary text-sm">
                    Our customers' success drives everything we do, from product selection to support.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <div>
                  <h4 className="font-semibold text-secondary mb-1">Innovation</h4>
                  <p className="text-secondary text-sm">
                    We continuously adapt to industry changes and embrace new technologies.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <div>
                  <h4 className="font-semibold text-secondary mb-1">Sustainability</h4>
                  <p className="text-secondary text-sm">
                    Committed to environmentally responsible practices and sustainable materials.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </PageContainer.Section>

      {/* About Content */}
      <PageContainer.Section className="space-y-6 text-secondary text-lg">
        <p>
          PlasRubber is your trusted source for industrial-grade plastics and rubber materials.
          With over 20 years of experience, we provide high-quality products for manufacturing,
          construction, and industrial applications.
        </p>
        <p>
          Our extensive catalog includes PVC pipes, rubber sheeting, conveyor belts, gaskets,
          seals, and much more. We pride ourselves on delivering exceptional quality and
          reliable service to businesses of all sizes.
        </p>
      </PageContainer.Section>

      {/* Why Choose Us */}
      <PageContainer.Section className="bg-cardBg p-8 rounded-lg">
        <h2 className="text-2xl font-bold text-primary mb-6">Why Choose Us</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="flex items-center gap-3">
            <span className="text-primary text-xl">✓</span>
            <span className="text-secondary">Premium quality materials</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-primary text-xl">✓</span>
            <span className="text-secondary">Competitive pricing</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-primary text-xl">✓</span>
            <span className="text-secondary">Fast shipping nationwide</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-primary text-xl">✓</span>
            <span className="text-secondary">Expert customer support</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-primary text-xl">✓</span>
            <span className="text-secondary">Custom solutions available</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-primary text-xl">✓</span>
            <span className="text-secondary">Industry certifications</span>
          </div>
        </div>
      </PageContainer.Section>
    </PageContainer>
  )
}
