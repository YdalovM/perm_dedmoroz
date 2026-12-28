'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'

import { MaxWriteButton } from '@/components/ui'
import { siteContent } from '@/content/site'
import { getOrderFormPrefill } from '@/lib/order-form-prefill'
import {
  orderFormFieldErrors,
  orderFormSchema,
  type OrderFormInput,
} from '@/lib/order-form-schema'
import { ORDER_API_URL } from '@/lib/site'

const { contact, cta } = siteContent

const eventTypes: EventTypeOption[] = [
  { value: 'birthday', label: 'День рождения' },
  { value: 'new-year', label: 'Новогодняя программа' },
  { value: 'corporate', label: 'Корпоратив' },
  { value: 'maslenitsa', label: 'Масленица' },
  { value: 'graduation', label: 'Выпускной' },
  { value: 'other', label: 'Другое' },
]

type OrderFormDraft = Omit<OrderFormInput, 'eventType'> & {
  /** В UI до выбора держим пустую строку, а zod валидирует уже при отправке. */
  eventType: OrderFormInput['eventType'] | ''
}

const emptyForm: OrderFormDraft = {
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
}

function formatDatePreview(value: string) {
  if (!value) return 'Выберите дату'

  const date = new Date(`${value}T00:00:00`)
  if (Number.isNaN(date.getTime())) return value

  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

function formatTimePreview(value: string) {
  return value || 'Выберите время'
}

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

function parseIsoDate(value: string) {
  if (!value) return null

  const [year, month, day] = value.split('-').map(Number)
  if (!year || !month || !day) return null

  return new Date(year, month - 1, day)
}

function toIsoDate(date: Date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function getMonthLabel(date: Date) {
  return new Intl.DateTimeFormat('ru-RU', {
    month: 'long',
    year: 'numeric',
  }).format(date)
}

function getCalendarDays(viewDate: Date) {
  const year = viewDate.getFullYear()
  const month = viewDate.getMonth()
  const firstDay = new Date(year, month, 1)
  const firstWeekDay = (firstDay.getDay() + 6) % 7
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  return Array.from({ length: firstWeekDay + daysInMonth }, (_, index) => {
    if (index < firstWeekDay) return null
    return new Date(year, month, index - firstWeekDay + 1)
  })
}

type EventTypeOption = {
  value: OrderFormDraft['eventType']
  label: string
}

function DateField({
  id,
  value,
  min,
  onChange,
}: {
  id: string
  value: string
  min: string
  onChange: (value: string) => void
}) {
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const minDate = startOfDay(parseIsoDate(min) ?? new Date())
  const selectedDate = parseIsoDate(value)
  const [viewDate, setViewDate] = useState<Date>(() => {
    const baseDate = selectedDate ?? minDate
    return new Date(baseDate.getFullYear(), baseDate.getMonth(), 1)
  })

  useEffect(() => {
    if (!isOpen) return

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen])

  useEffect(() => {
    const baseDate = selectedDate ?? minDate
    setViewDate(new Date(baseDate.getFullYear(), baseDate.getMonth(), 1))
  }, [value, min])

  const days = getCalendarDays(viewDate)
  const canGoPrev =
    viewDate.getFullYear() > minDate.getFullYear() ||
    (viewDate.getFullYear() === minDate.getFullYear() && viewDate.getMonth() > minDate.getMonth())

  const changeMonth = (delta: number) => {
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + delta, 1))
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        id={id}
        type="button"
        data-open={isOpen}
        className="dl-field-trigger flex items-center justify-between gap-3 text-left sm:min-h-[44px] sm:text-sm"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className={value ? 'text-stone-900' : 'text-stone-400'}>{formatDatePreview(value)}</span>
        <svg
          className="h-5 w-5 shrink-0 text-[var(--dl-gold-bright)]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 7V3m8 4V3m-9 8h10m-11 9h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2Z"
          />
        </svg>
      </button>

      {isOpen ? (
        <div className="dl-picker-surface absolute left-0 right-0 top-full z-[1000] mt-2 p-3">
          <div className="mb-3 flex items-center justify-between gap-3">
            <button
              type="button"
              className="dl-picker-cell h-9 w-9 shrink-0"
              onClick={() => changeMonth(-1)}
              disabled={!canGoPrev}
              aria-label="Предыдущий месяц"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m15 19-7-7 7-7" />
              </svg>
            </button>
            <p className="text-sm font-medium capitalize text-stone-900">{getMonthLabel(viewDate)}</p>
            <button
              type="button"
              className="dl-picker-cell h-9 w-9 shrink-0"
              onClick={() => changeMonth(1)}
              aria-label="Следующий месяц"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m9 5 7 7-7 7" />
              </svg>
            </button>
          </div>

          <div className="mb-2 grid grid-cols-7 gap-1 text-center text-[11px] uppercase tracking-[0.12em] text-stone-500">
            {['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map((day) => (
              <span key={day} className="py-1">
                {day}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {days.map((day, index) => {
              if (!day) {
                return <span key={`empty-${index}`} />
              }

              const isoDate = toIsoDate(day)
              const isDisabled = startOfDay(day) < minDate
              const isSelected = value === isoDate
              const isToday = isoDate === toIsoDate(new Date())

              return (
                <button
                  key={isoDate}
                  type="button"
                  className="dl-picker-cell aspect-square text-sm"
                  data-selected={isSelected}
                  data-accent={isToday && !isSelected}
                  disabled={isDisabled}
                  onClick={() => {
                    onChange(isoDate)
                    setIsOpen(false)
                  }}
                >
                  {day.getDate()}
                </button>
              )
            })}
          </div>
        </div>
      ) : null}
    </div>
  )
}

function TimeField({
  id,
  value,
  onChange,
}: {
  id: string
  value: string
  onChange: (value: string) => void
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [draftHour, setDraftHour] = useState<string | null>(null)
  const [draftMinute, setDraftMinute] = useState<string | null>(null)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) return

    const [hour = null, minute = null] = value ? value.split(':') : []
    setDraftHour(hour)
    setDraftMinute(minute)
  }, [isOpen, value])

  useEffect(() => {
    if (!isOpen) return

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen])

  const selectHour = (hour: string) => {
    if (draftMinute) {
      onChange(`${hour}:${draftMinute}`)
      setIsOpen(false)
      return
    }

    setDraftHour(hour)
  }

  const selectMinute = (minute: string) => {
    if (draftHour) {
      onChange(`${draftHour}:${minute}`)
      setIsOpen(false)
      return
    }

    setDraftMinute(minute)
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        id={id}
        type="button"
        data-open={isOpen}
        className="dl-field-trigger flex items-center justify-between gap-3 text-left sm:min-h-[44px] sm:text-sm"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className={value ? 'text-stone-900' : 'text-stone-400'}>{formatTimePreview(value)}</span>
        <svg
          className="h-5 w-5 shrink-0 text-[var(--dl-gold-bright)]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        </svg>
      </button>

      {isOpen ? (
        <div className="dl-picker-surface absolute left-0 right-0 top-full z-[1000] mt-2 p-3">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-stone-900">Выберите время</p>
            <p className="text-xs text-stone-500">
              {draftHour ?? '--'}:{draftMinute ?? '--'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="dl-picker-column p-2">
              <p className="mb-2 text-[11px] uppercase tracking-[0.12em] text-stone-500">Часы</p>
              <div className="dl-field-options-scroll grid max-h-52 grid-cols-3 gap-1 overflow-y-auto pr-1">
                {Array.from({ length: 24 }, (_, index) => {
                  const hour = String(index).padStart(2, '0')
                  return (
                    <button
                      key={hour}
                      type="button"
                      className="dl-picker-cell text-sm"
                      data-selected={draftHour === hour}
                      onClick={() => selectHour(hour)}
                    >
                      {hour}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="dl-picker-column p-2">
              <p className="mb-2 text-[11px] uppercase tracking-[0.12em] text-stone-500">Минуты</p>
              <div className="dl-field-options-scroll grid max-h-52 grid-cols-3 gap-1 overflow-y-auto pr-1">
                {Array.from({ length: 60 }, (_, index) => {
                  const minute = String(index).padStart(2, '0')
                  return (
                    <button
                      key={minute}
                      type="button"
                      className="dl-picker-cell text-sm"
                      data-selected={draftMinute === minute}
                      onClick={() => selectMinute(minute)}
                    >
                      {minute}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}

function EventTypeSelect({
  id,
  value,
  options,
  onChange,
}: {
  id: string
  value: OrderFormDraft['eventType']
  options: EventTypeOption[]
  onChange: (value: EventTypeOption['value']) => void
}) {
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  const selectedOption = options.find((option) => option.value === value)
  const selectedIndex = options.findIndex((option) => option.value === value)

  useEffect(() => {
    if (!isOpen) return

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen])

  const selectByIndex = (index: number) => {
    const option = options[index]
    if (!option) return

    onChange(option.value)
    setIsOpen(false)
  }

  const handleButtonKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (!isOpen) {
        setIsOpen(true)
        return
      }

      selectByIndex(selectedIndex < options.length - 1 ? selectedIndex + 1 : 0)
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (!isOpen) {
        setIsOpen(true)
        return
      }

      selectByIndex(selectedIndex > 0 ? selectedIndex - 1 : options.length - 1)
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      setIsOpen((prev) => !prev)
    }
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        data-open={isOpen}
        className="dl-field-trigger flex items-center justify-between gap-3 text-left sm:min-h-[44px] sm:text-sm"
        onClick={() => setIsOpen((prev) => !prev)}
        onKeyDown={handleButtonKeyDown}
      >
        <span className={selectedOption ? 'text-stone-900' : 'text-stone-400'}>
          {selectedOption?.label ?? 'Выберите тип'}
        </span>
        <svg
          className={`h-4 w-4 shrink-0 text-stone-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {isOpen ? (
        <div className="absolute left-0 right-0 z-[1000] mt-2 overflow-hidden rounded-xl border border-[var(--dl-border)] bg-[var(--dl-page)] shadow-[0_18px_40px_rgba(15,10,10,0.28)] backdrop-blur-sm">
          <ul
            role="listbox"
            aria-labelledby={id}
            className="dl-field-options-scroll max-h-72 overflow-y-auto py-2"
          >
            {options.map((option, index) => {
              const isSelected = option.value === value

              return (
                <li key={option.value}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    data-selected={isSelected}
                    className="dl-field-option flex items-center justify-between text-sm"
                    onClick={() => selectByIndex(index)}
                  >
                    <span>{option.label}</span>
                    {isSelected ? (
                      <svg
                        className="h-4 w-4 text-[var(--dl-gold-bright)]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                        aria-hidden
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    ) : null}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      ) : null}
    </div>
  )
}

export default function OrderForm() {
  const searchParams = useSearchParams()
  const prefilledForm = useMemo(
    () =>
      // Заполняем форму из URL, чтобы переходы с карточек услуг не дублировали логику в JSX.
      ({
        ...emptyForm,
        ...getOrderFormPrefill(searchParams),
      }) as OrderFormDraft,
    [searchParams]
  )

  const [formData, setFormData] = useState<OrderFormDraft>(prefilledForm)
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof OrderFormDraft, string>>
  >({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  useEffect(() => {
    setFormData(prefilledForm)
    setFieldErrors({})
    setSubmitStatus('idle')
  }, [prefilledForm])

  const setFieldValue = <TKey extends keyof OrderFormDraft>(
    name: TKey,
    value: OrderFormDraft[TKey]
  ) => {
    setFieldErrors((prev) => {
      const next = { ...prev }
      delete next[name]
      return next
    })

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target
    const key = name as keyof OrderFormDraft
    setFieldValue(key, (type === 'number' ? Number(value) : value) as OrderFormDraft[typeof key])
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
        setFormData(prefilledForm)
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
  const todayIsoDate = new Date().toISOString().split('T')[0] ?? ''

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
                  <EventTypeSelect
                    id="eventType"
                    value={formData.eventType}
                    options={eventTypes}
                    onChange={(value) => setFieldValue('eventType', value)}
                  />
                  {fieldErrors.eventType && (
                    <p className="mt-1 text-xs text-red-600">{fieldErrors.eventType}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="eventDate" className={labelClasses}>
                    Дата <span className="text-[var(--dl-gold)] dl-text-neon-gold">*</span>
                  </label>
                  <DateField
                    id="eventDate"
                    value={formData.eventDate}
                    min={todayIsoDate}
                    onChange={(value) => setFieldValue('eventDate', value)}
                  />
                  {fieldErrors.eventDate && (
                    <p className="mt-1 text-xs text-red-600">{fieldErrors.eventDate}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="eventTime" className={labelClasses}>
                    Время начала <span className="text-[var(--dl-gold)] dl-text-neon-gold">*</span>
                  </label>
                  <TimeField
                    id="eventTime"
                    value={formData.eventTime}
                    onChange={(value) => setFieldValue('eventTime', value)}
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
              <MaxWriteButton variant="inline" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
