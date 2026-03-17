import { useState, useEffect } from 'react'
import { api } from '../api'
import { GalleryItem, ApiReview, ReviewStats } from '../../types'

export function useGallery(category?: string) {
  const [data, setData] = useState<GalleryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchGallery() {
      try {
        setLoading(true)
        const result = await api.getGallery(category)
        setData(result)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Ошибка загрузки галереи')
      } finally {
        setLoading(false)
      }
    }

    fetchGallery()
  }, [category])

  return { data, loading, error }
}

export function useReviews(filters?: {
  type?: string
  eventType?: string
  featured?: boolean
  limit?: number
}) {
  const [data, setData] = useState<ApiReview[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchReviews() {
      try {
        setLoading(true)
        const result = await api.getReviews(filters)
        setData(result)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Ошибка загрузки отзывов')
      } finally {
        setLoading(false)
      }
    }

    fetchReviews()
  }, [filters])

  return { data, loading, error }
}

export function useReviewStats() {
  const [data, setData] = useState<ReviewStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchStats() {
      try {
        setLoading(true)
        const result = await api.getReviewStats()
        setData(result)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Ошибка загрузки статистики')
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  return { data, loading, error }
}
