'use client'

import React, { useState } from 'react'

interface OrderFormData {
  name: string
  phone: string
  email: string
  eventType: string
  eventDate: string
  eventTime: string
  duration: number
  guestCount: number
  childAge?: number
  address: string
  budget: string
  specialRequests: string
}

const eventTypes = [
  { value: 'birthday', label: 'День рождения' },
  { value: 'new-year', label: 'Новогодняя программа' },
  { value: 'corporate', label: 'Корпоратив' },
  { value: 'maslenitsa', label: 'Масленица' },
  { value: 'graduation', label: 'Выпускной' },
  { value: 'other', label: 'Другое' },
]

export default function OrderForm() {
  const [formData, setFormData] = useState<OrderFormData>({
    name: '',
    phone: '',
    email: '',
    eventType: '',
    eventDate: '',
    eventTime: '',
    duration: 2,
    guestCount: 10,
    childAge: undefined,
    address: '',
    budget: '',
    specialRequests: '',
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'number' ? Number(value) : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (result.success) {
        setSubmitStatus('success')
        setFormData({
          name: '',
          phone: '',
          email: '',
          eventType: '',
          eventDate: '',
          eventTime: '',
          duration: 2,
          guestCount: 10,
          childAge: undefined,
          address: '',
          budget: '',
          specialRequests: '',
        })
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
    'w-full px-4 py-3 rounded-lg border border-stone-200 bg-white text-stone-900 focus:outline-none focus:ring-2 focus:ring-rose-800/20 focus:border-rose-800 transition-colors'
  const labelClasses = 'block text-sm font-medium text-stone-900 mb-2'

  return (
    <section className="section-lg">
      <div className="container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-sm font-medium text-rose-800 mb-4 tracking-wide uppercase">
            Оформление заявки
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium mb-6 text-stone-900">
            Заказать праздник
          </h1>
          <p className="text-lg text-stone-500">
            Заполните форму, и мы свяжемся с вами в течение часа для уточнения деталей
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 sm:p-10 border border-stone-200 shadow-sm">
            {/* Contact Info */}
            <div className="mb-8">
              <h3 className="font-serif text-xl font-medium mb-6 text-stone-900">Контактные данные</h3>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className={labelClasses}>
                    Ваше имя <span className="text-rose-800">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Как к вам обращаться?"
                    className={inputClasses}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className={labelClasses}>
                    Телефон <span className="text-rose-800">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    placeholder="+7 (900) 123-45-67"
                    className={inputClasses}
                  />
                </div>
              </div>
            </div>

            {/* Event Details */}
            <div className="mb-8">
              <h3 className="font-serif text-xl font-medium mb-6 text-stone-900">Детали мероприятия</h3>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="eventType" className={labelClasses}>
                    Тип мероприятия <span className="text-rose-800">*</span>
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
                </div>
                <div>
                  <label htmlFor="eventDate" className={labelClasses}>
                    Дата <span className="text-rose-800">*</span>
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
                </div>
                <div>
                  <label htmlFor="eventTime" className={labelClasses}>
                    Время начала <span className="text-rose-800">*</span>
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
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="mb-8">
              <label htmlFor="address" className={labelClasses}>
                Адрес проведения <span className="text-rose-800">*</span>
              </label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                required
                placeholder="г. Пермь, ул. Ленина, д. 1"
                className={inputClasses}
              />
            </div>

            {/* Special Requests */}
            <div className="mb-8">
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
            </div>

            {/* Submit */}
            <div className="space-y-4">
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
                  <a href="tel:+79058620690" className="underline">
                    +7 905 862-06-90
                  </a>
                </div>
              )}
            </div>
          </form>

          {/* Alternative Contact */}
          <div className="mt-8 text-center">
            <p className="text-stone-500 mb-4">Или свяжитесь напрямую:</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="tel:+79058620690" className="btn btn-outline">
                +7 905 862-06-90
              </a>
              <a
                href="https://vk.com/duetsnigirevs"
                target="_blank"
                rel="noopener noreferrer"
                className="text-rose-800 hover:underline"
              >
                Написать ВКонтакте
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
