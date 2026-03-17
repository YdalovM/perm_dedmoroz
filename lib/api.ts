import { GalleryItem, ApiReview, ReviewStats } from '../types'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'

class ApiClient {
  private baseURL: string

  constructor() {
    this.baseURL = API_BASE_URL
  }

  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${this.baseURL}${endpoint}`

    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    })

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`)
    }

    return response.json()
  }

  // Галерея
  async getGallery(category?: string): Promise<GalleryItem[]> {
    const params = category ? `?category=${category}` : ''
    return this.request<GalleryItem[]>(`/gallery${params}`)
  }

  async uploadPhoto(formData: FormData): Promise<GalleryItem> {
    const response = await fetch(`${this.baseURL}/gallery`, {
      method: 'POST',
      body: formData,
    })
    return response.json()
  }

  // Отзывы
  async getReviews(filters?: {
    type?: string
    eventType?: string
    featured?: boolean
    limit?: number
  }): Promise<ApiReview[]> {
    const params = new URLSearchParams()
    if (filters?.type) params.append('type', filters.type)
    if (filters?.eventType) params.append('eventType', filters.eventType)
    if (filters?.featured) params.append('featured', 'true')
    if (filters?.limit) params.append('limit', filters.limit.toString())

    const query = params.toString() ? `?${params.toString()}` : ''
    return this.request<ApiReview[]>(`/reviews${query}`)
  }

  async createReview(reviewData: any): Promise<ApiReview> {
    return this.request<ApiReview>('/reviews', {
      method: 'POST',
      body: JSON.stringify(reviewData),
    })
  }

  async getReviewStats(): Promise<ReviewStats> {
    return this.request<ReviewStats>('/reviews/stats')
  }

  // Заказы
  async createOrder(orderData: any) {
    return this.request('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    })
  }

  async getOrders() {
    return this.request('/orders')
  }
}

export const api = new ApiClient()
export default api
