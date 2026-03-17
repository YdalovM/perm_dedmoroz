import { describe, it, expect } from 'vitest'
import { cn, formatPhone, slugify, debounce } from '@/lib/utils'

describe('Utils', () => {
  describe('cn', () => {
    it('should merge class names correctly', () => {
      const condition = false
      expect(cn('class1', 'class2')).toBe('class1 class2')
      expect(cn('class1', undefined, 'class2')).toBe('class1 class2')
      expect(cn('class1', condition && 'class2', 'class3')).toBe('class1 class3')
    })
  })

  describe('formatPhone', () => {
    it('should format Russian phone number correctly', () => {
      expect(formatPhone('79123456789')).toBe('+7 (912) 345-67-89')
      expect(formatPhone('+7 912 345 67 89')).toBe('+7 (912) 345-67-89')
    })

    it('should return original string if format does not match', () => {
      expect(formatPhone('123')).toBe('123')
    })
  })

  describe('slugify', () => {
    it('should create SEO-friendly slugs', () => {
      expect(slugify('Hello World!')).toBe('hello-world')
      expect(slugify('Тест на русском')).toBe('тест-на-русском')
      expect(slugify('  Multiple   Spaces  ')).toBe('multiple-spaces')
    })
  })

  describe('debounce', () => {
    it('should debounce function calls', async () => {
      const mockFn = vi.fn()
      const debouncedFn = debounce(mockFn, 100)

      debouncedFn()
      debouncedFn()
      debouncedFn()

      expect(mockFn).not.toHaveBeenCalled()

      await new Promise(resolve => setTimeout(resolve, 150))
      expect(mockFn).toHaveBeenCalledTimes(1)
    })
  })
})
