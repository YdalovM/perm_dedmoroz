/**
 * Form validation utilities
 */

export interface ValidationRule {
  required?: boolean
  minLength?: number
  maxLength?: number
  pattern?: RegExp
  custom?: (value: string) => boolean
}

export interface ValidationResult {
  isValid: boolean
  errors: string[]
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Validate phone number (Russian format)
 */
export function isValidPhone(phone: string): boolean {
  const phoneRegex =
    /^(\+7|7|8)?[\s-]?\(?[489][0-9]{2}\)?[\s-]?[0-9]{3}[\s-]?[0-9]{2}[\s-]?[0-9]{2}$/
  return phoneRegex.test(phone.replace(/\s/g, ''))
}

/**
 * Validate field with rules
 */
export function validateField(value: string, rules: ValidationRule): ValidationResult {
  const errors: string[] = []

  if (rules.required && !value.trim()) {
    errors.push('Поле обязательно для заполнения')
  }

  if (rules.minLength && value.length < rules.minLength) {
    errors.push(`Минимальная длина: ${rules.minLength} символов`)
  }

  if (rules.maxLength && value.length > rules.maxLength) {
    errors.push(`Максимальная длина: ${rules.maxLength} символов`)
  }

  if (rules.pattern && !rules.pattern.test(value)) {
    errors.push('Неверный формат')
  }

  if (rules.custom && !rules.custom(value)) {
    errors.push('Значение не прошло проверку')
  }

  return {
    isValid: errors.length === 0,
    errors,
  }
}

/**
 * Validate form data
 */
export function validateForm(
  data: Record<string, string>,
  rules: Record<string, ValidationRule>
): Record<string, ValidationResult> {
  const results: Record<string, ValidationResult> = {}

  Object.keys(rules).forEach(field => {
    const rule = rules[field]
    if (rule) {
      results[field] = validateField(data[field] || '', rule)
    }
  })

  return results
}

/**
 * Check if form is valid
 */
export function isFormValid(validationResults: Record<string, ValidationResult>): boolean {
  return Object.values(validationResults).every(result => result.isValid)
}
