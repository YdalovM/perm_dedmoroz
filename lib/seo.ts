import type { Metadata } from 'next'
import type { SEOData } from '@/types'

/**
 * Generate metadata for pages
 */
export function generateMetadata(seoData: SEOData): Metadata {
  const { title, description, keywords = [], ogImage = '/og-image.jpg', canonical } = seoData

  return {
    title,
    description,
    keywords: keywords.join(', '),
    openGraph: {
      title,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
    alternates: canonical ? { canonical } : undefined,
  }
}

/**
 * Generate structured data for organization
 */
export function generateOrganizationSchema(data: {
  name: string
  url: string
  logo: string
  description: string
  address?: string
  phone?: string
  email?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: data.name,
    url: data.url,
    logo: data.logo,
    description: data.description,
    address: data.address
      ? {
          '@type': 'PostalAddress',
          streetAddress: data.address,
        }
      : undefined,
    contactPoint:
      data.phone || data.email
        ? {
            '@type': 'ContactPoint',
            telephone: data.phone,
            email: data.email,
            contactType: 'customer service',
          }
        : undefined,
  }
}

/**
 * Generate breadcrumb structured data
 */
export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}
