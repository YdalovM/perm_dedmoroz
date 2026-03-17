/**
 * Analytics utilities for performance tracking
 */

declare global {
  interface Window {
    gtag?: (...args: any[]) => void
    ym?: (...args: any[]) => void
  }
}

/**
 * Google Analytics event tracking
 */
export function trackEvent(action: string, category: string, label?: string, value?: number) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    })
  }
}

/**
 * Yandex Metrica event tracking
 */
export function trackYandexEvent(target: string, params?: Record<string, any>) {
  if (typeof window !== 'undefined' && window.ym) {
    window.ym(process.env.NEXT_PUBLIC_YANDEX_METRICA_ID, 'reachGoal', target, params)
  }
}

/**
 * Track page view
 */
export function trackPageView(url: string) {
  if (typeof window !== 'undefined') {
    if (window.gtag) {
      window.gtag('config', process.env.NEXT_PUBLIC_GA_ID, {
        page_path: url,
      })
    }

    if (window.ym) {
      window.ym(process.env.NEXT_PUBLIC_YANDEX_METRICA_ID, 'hit', url)
    }
  }
}

/**
 * Performance monitoring
 */
export function reportWebVitals(metric: any) {
  if (process.env.NODE_ENV === 'production') {
    console.log(metric)

    // Send to analytics
    trackEvent('web_vitals', metric.name, metric.id, Math.round(metric.value))
  }
}
