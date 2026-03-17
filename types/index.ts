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

// API Response Types
export interface GalleryItem {
  id: string
  title: string
  description?: string
  filename: string
  originalName: string
  mimeType: string
  size: number
  category: 'birthday' | 'new_year' | 'corporate' | 'wedding' | 'other'
  isActive: boolean
  sortOrder: number
  createdAt: string
  updatedAt: string
}

export interface ApiReview {
  id: string
  authorName: string
  authorPhoto?: string
  childName?: string
  childAge?: number
  content: string
  rating: number
  type: 'text' | 'video' | 'photo' | 'audio'
  eventType?: 'birthday' | 'new_year' | 'corporate' | 'wedding' | 'graduation' | 'other'
  eventDate?: string
  eventLocation?: string
  videoUrl?: string
  audioUrl?: string
  photoUrls?: string[]
  emotions?: string[]
  tags?: string[]
  entertainmentRating?: number
  professionalismRating?: number
  punctualityRating?: number
  creativityRating?: number
  communicationRating?: number
  isRecommended: boolean
  isRepeatClient: boolean
  favoriteCharacter?: string
  suggestions?: string
  isApproved: boolean
  isActive: boolean
  isFeatured: boolean
  helpfulCount: number
  createdAt: string
  updatedAt: string
}

export interface ReviewStats {
  total: number
  averageRating: number
  byRating: Array<{ rating: number; count: number }>
  byType: Array<{ type: string; count: number }>
  byEventType: Array<{ eventType: string; count: number }>
  featured: number
  approved: number
}

export interface ButtonVariant {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}
