'use client'

import React, { useState } from 'react'
import styles from './styles.module.scss'
import { Button } from '@/components/ui'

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
    { value: 'wedding', label: 'Свадьба' },
    { value: 'graduation', label: 'Выпускной' },
    { value: 'theme-party', label: 'Тематическая вечеринка' },
    { value: 'other', label: 'Другое' }
]

const OrderForm: React.FC = () => {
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
        specialRequests: ''
    })

    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: type === 'number' ? Number(value) : value
        }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)
        setSubmitStatus('idle')

        try {
            const response = await fetch('/api/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            })

            const result = await response.json()

            if (result.success) {
                setSubmitStatus('success')
                // Сброс формы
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
                    specialRequests: ''
                })
            } else {
                setSubmitStatus('error')
            }
        } catch (error) {
            console.error('Ошибка отправки формы:', error)
            setSubmitStatus('error')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <section className={styles.orderForm}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2>Заказать праздник</h2>
                    <p>Заполните форму, и мы свяжемся с вами в течение часа для уточнения деталей</p>
                </div>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.row}>
                        <div className={styles.field}>
                            <label htmlFor="name">Ваше имя *</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                required
                                placeholder="Как к вам обращаться?"
                            />
                        </div>

                        <div className={styles.field}>
                            <label htmlFor="phone">Телефон *</label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                value={formData.phone}
                                onChange={handleInputChange}
                                required
                                placeholder="+7 (900) 123-45-67"
                            />
                        </div>
                    </div>

                    <div className={styles.row}>
                        <div className={styles.field}>
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                placeholder="your@email.com"
                            />
                        </div>

                        <div className={styles.field}>
                            <label htmlFor="eventType">Тип мероприятия *</label>
                            <select
                                id="eventType"
                                name="eventType"
                                value={formData.eventType}
                                onChange={handleInputChange}
                                required
                            >
                                <option value="">Выберите тип</option>
                                {eventTypes.map(type => (
                                    <option key={type.value} value={type.value}>
                                        {type.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className={styles.row}>
                        <div className={styles.field}>
                            <label htmlFor="eventDate">Дата мероприятия *</label>
                            <input
                                type="date"
                                id="eventDate"
                                name="eventDate"
                                value={formData.eventDate}
                                onChange={handleInputChange}
                                required
                                min={new Date().toISOString().split('T')[0]}
                            />
                        </div>

                        <div className={styles.field}>
                            <label htmlFor="eventTime">Время начала *</label>
                            <input
                                type="time"
                                id="eventTime"
                                name="eventTime"
                                value={formData.eventTime}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                    </div>

                    <div className={styles.row}>
                        <div className={styles.field}>
                            <label htmlFor="duration">Продолжительность (часы) *</label>
                            <input
                                type="number"
                                id="duration"
                                name="duration"
                                value={formData.duration}
                                onChange={handleInputChange}
                                required
                                min="1"
                                max="8"
                            />
                        </div>

                        <div className={styles.field}>
                            <label htmlFor="guestCount">Количество гостей *</label>
                            <input
                                type="number"
                                id="guestCount"
                                name="guestCount"
                                value={formData.guestCount}
                                onChange={handleInputChange}
                                required
                                min="1"
                                max="100"
                            />
                        </div>
                    </div>

                    {(formData.eventType === 'birthday' || formData.eventType === 'graduation') && (
                        <div className={styles.field}>
                            <label htmlFor="childAge">Возраст именинника</label>
                            <input
                                type="number"
                                id="childAge"
                                name="childAge"
                                value={formData.childAge || ''}
                                onChange={handleInputChange}
                                min="1"
                                max="18"
                                placeholder="Сколько лет исполняется?"
                            />
                        </div>
                    )}

                    <div className={styles.field}>
                        <label htmlFor="address">Адрес проведения *</label>
                        <input
                            type="text"
                            id="address"
                            name="address"
                            value={formData.address}
                            onChange={handleInputChange}
                            required
                            placeholder="г. Пермь, ул. Ленина, д. 1, кв. 1"
                        />
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="budget">Примерный бюджет</label>
                        <select
                            id="budget"
                            name="budget"
                            value={formData.budget}
                            onChange={handleInputChange}
                        >
                            <option value="">Выберите диапазон</option>
                            <option value="3000-5000">3 000 - 5 000 ₽</option>
                            <option value="5000-8000">5 000 - 8 000 ₽</option>
                            <option value="8000-12000">8 000 - 12 000 ₽</option>
                            <option value="12000+">От 12 000 ₽</option>
                        </select>
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="specialRequests">Особые пожелания</label>
                        <textarea
                            id="specialRequests"
                            name="specialRequests"
                            value={formData.specialRequests}
                            onChange={handleInputChange}
                            rows={4}
                            placeholder="Расскажите о ваших пожеланиях к программе, любимых персонажах ребенка, особенностях мероприятия..."
                        />
                    </div>

                    <div className={styles.submitSection}>
                        <Button
                            type="submit"
                            disabled={isSubmitting}
                            className={styles.submitButton}
                        >
                            {isSubmitting ? 'Отправляем...' : 'Заказать праздник'}
                        </Button>

                        {submitStatus === 'success' && (
                            <div className={styles.successMessage}>
                                ✅ Заказ успешно отправлен! Мы свяжемся с вами в течение часа.
                            </div>
                        )}

                        {submitStatus === 'error' && (
                            <div className={styles.errorMessage}>
                                ❌ Произошла ошибка. Попробуйте еще раз или позвоните нам:
                                <a href="tel:+79058620690">+7 (905) 862-06-90</a>
                            </div>
                        )}
                    </div>
                </form>

                <div className={styles.contactInfo}>
                    <p>Или свяжитесь с нами напрямую:</p>
                    <div className={styles.contacts}>
                        <a href="tel:+79058620690" className={styles.phone}>
                            📞 +7 (905) 862-06-90
                        </a>
                        <a href="https://vk.com/duetsnigirevs" className={styles.vk}>
                            💬 Написать ВКонтакте
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default OrderForm