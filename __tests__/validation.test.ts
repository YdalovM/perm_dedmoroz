import { describe, it, expect } from 'vitest'
import {
  isValidEmail,
  isValidPhone,
  validateField,
  validateForm,
  isFormValid,
} from '@/lib/validation'

describe('Validation', () => {
  describe('isValidEmail', () => {
    it('should validate correct email addresses', () => {
      expect(isValidEmail('test@example.com')).toBe(true)
      expect(isValidEmail('user.name@domain.co.uk')).toBe(true)
    })

    it('should reject invalid email addresses', () => {
      expect(isValidEmail('invalid-email')).toBe(false)
      expect(isValidEmail('test@')).toBe(false)
      expect(isValidEmail('@example.com')).toBe(false)
    })
  })

  describe('isValidPhone', () => {
    it('should validate Russian phone numbers', () => {
      expect(isValidPhone('+7 912 345 67 89')).toBe(true)
      expect(isValidPhone('8 (912) 345-67-89')).toBe(true)
      expect(isValidPhone('79123456789')).toBe(true)
    })

    it('should reject invalid phone numbers', () => {
      expect(isValidPhone('123')).toBe(false)
      expect(isValidPhone('+1 555 123 4567')).toBe(false)
    })
  })

  describe('validateField', () => {
    it('should validate required fields', () => {
      const result = validateField('', { required: true })
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('Поле обязательно для заполнения')
    })

    it('should validate field length', () => {
      const result = validateField('ab', { minLength: 3 })
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('Минимальная длина: 3 символов')
    })

    it('should validate with pattern', () => {
      const result = validateField('abc', { pattern: /^\d+$/ })
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('Неверный формат')
    })
  })

  describe('validateForm', () => {
    it('should validate entire form', () => {
      const data = {
        name: '',
        email: 'invalid-email',
      }

      const rules = {
        name: { required: true },
        email: { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
      }

      const results = validateForm(data, rules)

      expect(results.name?.isValid).toBe(false)
      expect(results.email?.isValid).toBe(false)
      expect(isFormValid(results)).toBe(false)
    })
  })
})
