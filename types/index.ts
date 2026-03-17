// Common types for the application

export interface BaseComponent {
  className?: string
  children?: React.ReactNode
}

export interface SEOData {
  title: string
  description: string
  keywords?: string[]
  ogImage?: string
  canonical?: string
}

export interface NavigationItem {
  href: string
  label: string
  external?: boolean
}

export interface ContactInfo {
  phone: string
  email: string
  address: string
  workingHours: string
}

export interface ServiceItem {
  id: string
  title: string
  description: string
  icon?: string
  features?: string[]
}

export interface TeamMember {
  id: string
  name: string
  position: string
  photo: string
  bio?: string
}

export interface Review {
  id: string
  author: string
  rating: number
  text: string
  date: string
}

export interface ButtonVariant {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}
