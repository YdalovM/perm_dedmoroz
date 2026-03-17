import { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Аниматоры в Перми - Заказать детский праздник | Дуэт Снигиревых',
    description: 'Профессиональные аниматоры в Перми. Организуем незабываемые детские праздники, дни рождения. Дед Мороз и Снегурочка. Звоните: 89058620690',
    keywords: ['аниматоры Пермь', 'детские праздники Пермь', 'аниматор на дом Пермь'],
}

export default function AnimatoryPermPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
            <div className="container mx-auto px-4 py-16">
                <h1 className="text-4xl font-bold text-white mb-8 text-center">
                    Аниматоры в Перми - Дуэт Снигиревых
                </h1>

                <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-md rounded-2xl p-8 text-white">
                    <h2 className="text-2xl font-semibold mb-6">Почему выбирают нас?</h2>

                    <div className="grid md:grid-cols-2 gap-6 mb-8">
                        <div>
                            <h3 className="text-xl font-medium mb-3">🎭 Профессиональные аниматоры</h3>
                            <p>Опытные артисты с театральным образованием. Работаем в Перми более 5 лет.</p>
                        </div>

                        <div>
                            <h3 className="text-xl font-medium mb-3">🎪 Разнообразные программы</h3>
                            <p>Дед Мороз, Снегурочка, супергерои, принцессы - программы для любого возраста.</p>
                        </div>

                        <div>
                            <h3 className="text-xl font-medium mb-3">🏠 Выезд по всей Перми</h3>
                            <p>Работаем во всех районах: Ленинский, Свердловский, Дзержинский, Мотовилихинский, Индустриальный, Орджоникидзевский, Кировский.</p>
                        </div>

                        <div>
                            <h3 className="text-xl font-medium mb-3">💰 Доступные цены</h3>
                            <p>Честные цены без скрытых доплат. Скидки при заказе нескольких программ.</p>
                        </div>
                    </div>

                    <h2 className="text-2xl font-semibold mb-4">Районы Перми, где мы работаем:</h2>
                    <ul className="grid md:grid-cols-3 gap-2 mb-8">
                        <li>• Ленинский район</li>
                        <li>• Свердловский район</li>
                        <li>• Дзержинский район</li>
                        <li>• Мотовилихинский район</li>
                        <li>• Индустриальный район</li>
                        <li>• Орджоникидзевский район</li>
                        <li>• Кировский район</li>
                    </ul>

                    <div className="text-center">
                        <h3 className="text-2xl font-bold mb-4">Заказать аниматора в Перми</h3>
                        <p className="text-xl mb-4">Телефон: <a href="tel:89058620690" className="text-yellow-300 hover:text-yellow-200">8 (905) 862-06-90</a></p>
                        <p>Работаем ежедневно с 9:00 до 21:00</p>
                    </div>
                </div>
            </div>
        </div>
    )
}