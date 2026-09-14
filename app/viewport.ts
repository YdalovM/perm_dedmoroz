import type { Viewport } from 'next'

/** `theme-color` выводится из `viewport` - не дублируйте `<meta name="theme-color">` в layout. */
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#faf8f5',
}
