import { Metadata } from 'next'

export type SEOProps = {
  title: string
  description: string
  keywords?: string[]
  ogImage?: string
  ogType?: 'website' | 'article' | 'product'
  canonicalUrl?: string
}

export function generateMetadata({
  title,
  description,
  keywords = [],
  ogImage = '/og-image.jpg',
  ogType = 'website',
  canonicalUrl
}: SEOProps): Metadata {
  const siteName = 'PlasRubber'
  const fullTitle = title.includes(siteName) ? title : `${title} | ${siteName}`

  return {
    title: fullTitle,
    description,
    keywords: keywords.join(', '),
    openGraph: {
      title: fullTitle,
      description,
      type: ogType,
      siteName,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage]
    },
    alternates: canonicalUrl
      ? {
          canonical: canonicalUrl
        }
      : undefined,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1
      }
    }
  }
}

export const defaultSEO: SEOProps = {
  title: 'PlasRubber - Industrial Plastics & Rubber Materials',
  description:
    'Leading supplier of industrial-grade plastics and rubber materials. Browse PVC pipes, conveyor belts, rubber sheeting, and more. Quality products with fast shipping.',
  keywords: [
    'industrial plastics',
    'rubber materials',
    'PVC pipes',
    'conveyor belts',
    'rubber sheeting',
    'automotive rubbers',
    'plumbing supplies',
    'moulded plastics',
    'industrial supplies'
  ]
}
