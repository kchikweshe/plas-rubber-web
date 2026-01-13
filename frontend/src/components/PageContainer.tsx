import React from 'react'

// ============================================================================
// Types
// ============================================================================

export type PageContainerVariant = 'default' | 'narrow' | 'full'
export type PageContainerLayout = 'standard' | 'sidebar'
export type SpacingVariant = 'compact' | 'normal' | 'relaxed'

export interface PageContainerProps {
  children: React.ReactNode
  /** Width constraint variant. Default: 'default' (max-w-7xl) */
  variant?: PageContainerVariant
  /** Layout type. Use 'sidebar' for pages with filter panels. Default: 'standard' */
  layout?: PageContainerLayout
  /** Custom className for additional styling */
  className?: string
  /** Vertical spacing between sections. Default: 'normal' */
  spacing?: SpacingVariant
}

export interface PageHeaderProps {
  /** Page title */
  title: string
  /** Optional description under title */
  description?: string
  /** Optional action buttons (e.g., Add Product button) */
  actions?: React.ReactNode
  /** Custom className for additional styling */
  className?: string
}

export interface PageSectionProps {
  children: React.ReactNode
  /** Custom className for additional styling */
  className?: string
}

export interface PageSidebarProps {
  children: React.ReactNode
  /** Custom className for additional styling */
  className?: string
  /** Sticky positioning. Default: true */
  sticky?: boolean
  /** Top offset for sticky positioning (accounts for header). Default: 'top-24' */
  stickyOffset?: string
}

export interface PageContentProps {
  children: React.ReactNode
  /** Custom className for additional styling */
  className?: string
}

// ============================================================================
// Style Mappings
// ============================================================================

const variantClasses: Record<PageContainerVariant, string> = {
  default: 'max-w-7xl mx-auto',
  narrow: 'max-w-4xl mx-auto',
  full: 'w-full'
}

const spacingClasses: Record<SpacingVariant, string> = {
  compact: 'space-y-6 p-6',
  normal: 'space-y-8 p-6',
  relaxed: 'space-y-12'
}

const layoutClasses: Record<PageContainerLayout, string> = {
  standard: '',
  sidebar: 'flex gap-8'
}

// ============================================================================
// Main PageContainer Component
// ============================================================================

/**
 * PageContainer - Main container component for consistent page layouts
 *
 * @example
 * // Standard page
 * <PageContainer>
 *   <PageContainer.Header title="Page Title" description="..." />
 *   <PageContainer.Section>Content</PageContainer.Section>
 * </PageContainer>
 *
 * @example
 * // Page with sidebar filter
 * <PageContainer>
 *   <PageContainer.Header title="Products" />
 *   <div className="flex gap-8">
 *     <PageContainer.Sidebar>
 *       <FilterPanel />
 *     </PageContainer.Sidebar>
 *     <PageContainer.Content>
 *       <ProductGrid />
 *     </PageContainer.Content>
 *   </div>
 * </PageContainer>
 */
export default function PageContainer({
  children,
  variant = 'default',
  layout = 'standard',
  className = '',
  spacing = 'normal'
}: PageContainerProps) {
  const containerClasses = `
    ${variantClasses[variant]}
    ${layout === 'standard' ? spacingClasses[spacing] : ''}
    ${layoutClasses[layout]}
    ${className}
  `.trim().replace(/\s+/g, ' ')

  return (
    <div className={containerClasses}>
      {children}
    </div>
  )
}

// ============================================================================
// Sub-Components
// ============================================================================

/**
 * PageHeader - Standardized page title and description
 *
 * @example
 * <PageContainer.Header
 *   title="Products"
 *   description="Manage your catalog"
 *   actions={<button>Add Product</button>}
 * />
 */
function PageHeader({
  title,
  description,
  actions,
  className = ''
}: PageHeaderProps) {
  return (
    <div className={`mb-8 ${className}`}>
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-4xl font-bold text-primary">{title}</h1>
        {actions && <div className="flex items-center gap-4">{actions}</div>}
      </div>
      {description && (
        <p className="text-secondary text-lg">{description}</p>
      )}
    </div>
  )
}

/**
 * PageSection - Wrapper for major content sections
 */
function PageSection({
  children,
  className = ''
}: PageSectionProps) {
  return (
    <section className={className}>
      {children}
    </section>
  )
}

/**
 * PageSidebar - Sidebar component for filter panels and side navigation
 *
 * @example
 * <PageContainer.Sidebar sticky stickyOffset="top-24">
 *   <FilterPanel />
 * </PageContainer.Sidebar>
 */
function PageSidebar({
  children,
  className = '',
  sticky = true,
  stickyOffset = 'top-24'
}: PageSidebarProps) {
  const sidebarClasses = `
    w-full lg:w-80 flex-shrink-0
    ${sticky ? `lg:sticky ${stickyOffset}` : ''}
    ${className}
  `.trim().replace(/\s+/g, ' ')

  return (
    <aside className={sidebarClasses}>
      {children}
    </aside>
  )
}

/**
 * PageContent - Main content area (companion to PageSidebar)
 *
 * @example
 * <PageContainer.Content>
 *   <ProductGrid />
 * </PageContainer.Content>
 */
function PageContent({
  children,
  className = ''
}: PageContentProps) {
  return (
    <div className={`flex-1 ${className}`}>
      {children}
    </div>
  )
}

// Attach sub-components to main component
PageContainer.Header = PageHeader
PageContainer.Section = PageSection
PageContainer.Sidebar = PageSidebar
PageContainer.Content = PageContent
