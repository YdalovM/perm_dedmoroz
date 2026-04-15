'use client'

import React, { useState } from 'react'

import { siteContent } from '@/content/site'
import {
  orderFormFieldErrors,
  orderFormSchema,
  type OrderFormInput,
} from '@/lib/order-form-schema'
import { ORDER_API_URL } from '@/lib/site'

const { contact, cta } = siteContent

const eventTypes = [
  { value: 'birthday', label: 'День рождения' },
  { value: 'new-year', label: 'Новогодняя программа' },
  { value: 'corporate', label: 'Корпоратив' },
  { value: 'maslenitsa', label: 'Масленица' },
  { value: 'graduation', label: 'Выпускной' },
  { value: 'other', label: 'Другое' },
]

/** Пустое состояние до выбора типа: `eventType` в UI — `''`, zod отсекает при отправке. */
const emptyForm = {
  clientName: '',
  clientPhone: '',
  clientEmail: '',
  eventType: '',
  eventDate: '',
  eventTime: '',
  guestCount: 10,
  childAge: undefined,
  eventAddress: '',
  specialRequests: '',
} as unknown as OrderFormInput

export default function OrderForm() {
  const [formData, setFormData] = useState<OrderFormInput>(emptyForm)
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof OrderFormInput, string>>
  >({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target
    const key = name as keyof OrderFormInput
    setFieldErrors((prev) => {
      const next = { ...prev }
      delete next[key]
      return next
    })
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'number' ? Number(value) : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitStatus('idle')
    setFieldErrors({})

    const parsed = orderFormSchema.safeParse(formData)
    if (!parsed.success) {
      setFieldErrors(orderFormFieldErrors(parsed.error))
      return
    }

    setIsSubmitting(true)

    try {
      const payload = Object.fromEntries(
        Object.entries(parsed.data).filter(([, v]) => v !== '' && v !== undefined && v !== null)
      )

      const response = await fetch(ORDER_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (response.ok) {
        setSubmitStatus('success')
        setFormData(emptyForm)
        setFieldErrors({})
      } else {
        setSubmitStatus('error')
      }
    } catch {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClasses =
    'input-no-spin min-h-[48px] w-full rounded-lg border border-[var(--dl-border)]/90 bg-[color-mix(in_srgb,var(--dl-page)_42%,transparent)] px-3 py-3 text-base text-stone-900 placeholder:text-stone-400 transition-colors ' +
    'focus:border-[var(--dl-gold)]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dl-gold)]/25 sm:min-h-[44px] sm:text-sm'
  const labelClasses = 'mb-1.5 block text-sm font-medium text-stone-600'
  const sectionTitleClasses =
    'font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500'

  return (
    <section className="section-lg section-atmosphere section-atmosphere-ember">
      <div className="container">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-sm font-medium text-[var(--dl-gold)] dl-text-neon-gold mb-4 tracking-wide uppercase">
            Оформление заявки
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium mb-6">
            Заказать праздник
          </h1>
          <p className="text-lg text-stone-500 text-pretty">
            Заполните форму, и мы свяжемся с вами в течение часа для уточнения деталей
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <form
            onSubmit={handleSubmit}
            className="dl-form-panel min-w-0 rounded-2xl p-4 transition-[border-color,box-shadow] duration-300 sm:p-5 md:p-8"
          >
            <div className="dl-form-fields-panel">
              {/* Contact Info */}
              <div>
                <h3 className={`${sectionTitleClasses} mb-4`}>Контактные данные</h3>
                <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="clientName" className={labelClasses}>
                    Ваше имя <span className="text-[var(--dl-gold)] dl-text-neon-gold">*</span>
                  </label>
                  <input
                    type="text"
                    id="clientName"
                    name="clientName"
                    value={formData.clientName}
                    onChange={handleInputChange}
                    required
                    placeholder="Как к вам обращаться?"
                    className={inputClasses}
                  />
                  {fieldErrors.clientName && (
                    <p className="mt-1 text-xs text-red-600">{fieldErrors.clientName}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="clientPhone" className={labelClasses}>
                    Телефон <span className="text-[var(--dl-gold)] dl-text-neon-gold">*</span>
                  </label>
                  <input
                    type="tel"
                    id="clientPhone"
                    name="clientPhone"
                    value={formData.clientPhone}
                    onChange={handleInputChange}
                    required
                    placeholder="+7 (900) 123-45-67"
                    className={inputClasses}
                  />
                  {fieldErrors.clientPhone && (
                    <p className="mt-1 text-xs text-red-600">{fieldErrors.clientPhone}</p>
                  )}
                </div>
                </div>
              </div>

              {/* Event Details */}
              <div>
                <h3 className={`${sectionTitleClasses} mb-4`}>Детали мероприятия</h3>
                <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="eventType" className={labelClasses}>
                    Тип мероприятия <span className="text-[var(--dl-gold)] dl-text-neon-gold">*</span>
                  </label>
                  <select
                    id="eventType"
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleInputChange}
                    required
                    className={inputClasses}
                  >
                    <option value="">Выберите тип</option>
                    {eventTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.eventType && (
                    <p className="mt-1 text-xs text-red-600">{fieldErrors.eventType}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="eventDate" className={labelClasses}>
                    Дата <span className="text-[var(--dl-gold)] dl-text-neon-gold">*</span>
                  </label>
                  <input
                    type="date"
                    id="eventDate"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleInputChange}
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className={inputClasses}
                  />
                  {fieldErrors.eventDate && (
                    <p className="mt-1 text-xs text-red-600">{fieldErrors.eventDate}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="eventTime" className={labelClasses}>
                    Время начала <span className="text-[var(--dl-gold)] dl-text-neon-gold">*</span>
                  </label>
                  <input
                    type="time"
                    id="eventTime"
                    name="eventTime"
                    value={formData.eventTime}
                    onChange={handleInputChange}
                    required
                    className={inputClasses}
                  />
                  {fieldErrors.eventTime && (
                    <p className="mt-1 text-xs text-red-600">{fieldErrors.eventTime}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="guestCount" className={labelClasses}>
                    Количество гостей
                  </label>
                  <input
                    type="number"
                    id="guestCount"
                    name="guestCount"
                    value={formData.guestCount}
                    onChange={handleInputChange}
                    min="1"
                    max="100"
                    className={inputClasses}
                  />
                  {fieldErrors.guestCount && (
                    <p className="mt-1 text-xs text-red-600">{fieldErrors.guestCount}</p>
                  )}
                </div>
                </div>
              </div>

              {/* Address */}
              <div>
                <label htmlFor="eventAddress" className={labelClasses}>
                Адрес проведения <span className="text-[var(--dl-gold)] dl-text-neon-gold">*</span>
              </label>
              <input
                type="text"
                id="eventAddress"
                name="eventAddress"
                value={formData.eventAddress}
                onChange={handleInputChange}
                required
                placeholder="г. Пермь, ул. Ленина, д. 1"
                className={inputClasses}
              />
                {fieldErrors.eventAddress && (
                  <p className="mt-1 text-xs text-red-600">{fieldErrors.eventAddress}</p>
                )}
              </div>

              {/* Special Requests */}
              <div>
                <label htmlFor="specialRequests" className={labelClasses}>
                Особые пожелания
              </label>
              <textarea
                id="specialRequests"
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleInputChange}
                rows={4}
                placeholder="Расскажите о ваших пожеланиях к программе..."
                className={inputClasses}
              />
                {fieldErrors.specialRequests && (
                  <p className="mt-1 text-xs text-red-600">{fieldErrors.specialRequests}</p>
                )}
              </div>
            </div>

            {/* Submit */}
            <div className="mt-6 space-y-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary w-full disabled:opacity-60"
              >
                {isSubmitting ? 'Отправляем...' : 'Отправить заявку'}
              </button>

              {submitStatus === 'success' && (
                <div className="p-4 rounded-lg bg-green-50 text-green-800 text-center">
                  Заявка успешно отправлена! Мы свяжемся с вами в течение часа.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="p-4 rounded-lg bg-red-50 text-red-800 text-center">
                  Произошла ошибка. Позвоните нам:{' '}
                  <a href={`tel:${contact.phoneTel}`} className="underline">
                    {contact.phoneDisplay}
                  </a>
                </div>
              )}
            </div>
          </form>

          {/* Alternative Contact */}
          <div className="mt-8 text-center">
            <p className="text-stone-500 mb-4">Или свяжитесь напрямую:</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href={`tel:${contact.phoneTel}`} className="btn btn-outline">
                {contact.phoneDisplay}
              </a>
              <a
                href={contact.vkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--dl-gold)] dl-text-neon-gold hover:underline"
              >
                {cta.writeVk}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
