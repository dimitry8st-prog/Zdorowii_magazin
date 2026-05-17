'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCartStore } from '@/store/cartStore'
import { Check, Truck, Store } from 'lucide-react'
import KittyMascot from '@/components/KittyMascot'

export default function CheckoutPage() {
  const { items, getTotal, clearCart } = useCartStore()
  const router = useRouter()
  const total = getTotal()
  const deliveryCost = total > 3000 ? 0 : 300
  const [showKitty, setShowKitty] = useState(true)
  const [kittyMessage, setKittyMessage] = useState('Заполни все поля, пожалуйста! 🐾')

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: 'Москва',
    deliveryMethod: 'courier' as 'courier' | 'pickup',
    paymentMethod: 'card' as 'card' | 'cash',
    comment: '',
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Введите имя'
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Введите телефон'
    } else if (!/^[\d\+\-\(\)\s]{10,}$/.test(formData.phone)) {
      newErrors.phone = 'Введите корректный номер телефона'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Введите email'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Введите корректный email'
    }

    if (formData.deliveryMethod === 'courier' && !formData.address.trim()) {
      newErrors.address = 'Введите адрес доставки'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsSubmitting(true)

    // Имитация отправки заказа
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Здесь должна быть отправка данных на сервер
    console.log('Заказ:', {
      items,
      customer: formData,
      total: total + deliveryCost,
    })

    // Очистка корзины и переход на страницу успеха
    clearCart()
    setIsSubmitting(false)
    router.push('/checkout/success')
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      {/* Котик-маскот */}
      <KittyMascot
        show={showKitty}
        message={kittyMessage}
        onClose={() => setShowKitty(false)}
      />

      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl font-bold mb-8">Оформление заказа</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Форма */}
            <div className="lg:col-span-2 space-y-6">
              {/* Контактные данные */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-bold mb-6">Контактные данные</h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Имя *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                        errors.name ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Иван Иванов"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Телефон *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                          errors.phone ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="+7 (999) 123-45-67"
                      />
                      {errors.phone && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                          errors.email ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="ivan@example.com"
                      />
                      {errors.email && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Доставка */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-bold mb-6">Доставка</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <label
                    className={`border-2 rounded-xl p-4 cursor-pointer transition-colors ${
                      formData.deliveryMethod === 'courier'
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onMouseEnter={() => setKittyMessage('Курьер привезёт быстрее! 🚚')}
                    onMouseLeave={() => setKittyMessage('Заполни все поля, пожалуйста! 🐾')}
                  >
                    <input
                      type="radio"
                      name="deliveryMethod"
                      value="courier"
                      checked={formData.deliveryMethod === 'courier'}
                      onChange={handleInputChange}
                      className="hidden"
                    />
                    <Truck className="w-8 h-8 text-primary-500 mb-2" />
                    <div className="font-semibold">Курьером</div>
                    <div className="text-sm text-gray-600">
                      {deliveryCost === 0 ? 'Бесплатно' : `${deliveryCost} ₽`}
                    </div>
                  </label>

                  <label
                    className={`border-2 rounded-xl p-4 cursor-pointer transition-colors ${
                      formData.deliveryMethod === 'pickup'
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onMouseEnter={() => setKittyMessage('Самовывоз - экономия! 💰')}
                    onMouseLeave={() => setKittyMessage('Заполни все поля, пожалуйста! 🐾')}
                  >
                    <input
                      type="radio"
                      name="deliveryMethod"
                      value="pickup"
                      checked={formData.deliveryMethod === 'pickup'}
                      onChange={handleInputChange}
                      className="hidden"
                    />
                    <Store className="w-8 h-8 text-primary-500 mb-2" />
                    <div className="font-semibold">Самовывоз</div>
                    <div className="text-sm text-gray-600">Бесплатно</div>
                  </label>
                </div>

                {formData.deliveryMethod === 'courier' && (
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Адрес доставки *
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                        errors.address ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Улица, дом, квартира"
                    />
                    {errors.address && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.address}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Оплата */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-bold mb-6">Оплата</h2>

                <div className="space-y-4">
                  <label
                    className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-colors ${
                      formData.paymentMethod === 'card'
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={formData.paymentMethod === 'card'}
                      onChange={handleInputChange}
                      className="hidden"
                    />
                    <div className="flex-1">
                      <div className="font-semibold">Картой онлайн</div>
                      <div className="text-sm text-gray-600">
                        Безопасная оплата картой на сайте
                      </div>
                    </div>
                    <Check
                      className={`w-5 h-5 ${
                        formData.paymentMethod === 'card'
                          ? 'text-primary-500'
                          : 'text-gray-300'
                      }`}
                    />
                  </label>

                  <label
                    className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-colors ${
                      formData.paymentMethod === 'cash'
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cash"
                      checked={formData.paymentMethod === 'cash'}
                      onChange={handleInputChange}
                      className="hidden"
                    />
                    <div className="flex-1">
                      <div className="font-semibold">При получении</div>
                      <div className="text-sm text-gray-600">
                        Наличными или картой курьеру
                      </div>
                    </div>
                    <Check
                      className={`w-5 h-5 ${
                        formData.paymentMethod === 'cash'
                          ? 'text-primary-500'
                          : 'text-gray-300'
                      }`}
                    />
                  </label>
                </div>
              </div>

              {/* Комментарий */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-bold mb-4">Комментарий к заказу</h2>
                <textarea
                  name="comment"
                  value={formData.comment}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="Укажите особые пожелания..."
                />
              </div>
            </div>

            {/* Итого */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-24">
                <h2 className="text-xl font-bold mb-6">Ваш заказ</h2>

                <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex justify-between text-sm">
                      <span className="text-gray-600">
                        {item.product.name} × {item.quantity}
                      </span>
                      <span className="font-medium">
                        {item.product.price * item.quantity} ₽
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-4 space-y-3">
                  <div className="flex justify-between text-gray-600">
                    <span>Товары</span>
                    <span>{total} ₽</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Доставка</span>
                    <span>
                      {deliveryCost === 0 ? (
                        <span className="text-green-600">Бесплатно</span>
                      ) : (
                        `${deliveryCost} ₽`
                      )}
                    </span>
                  </div>
                  <div className="border-t pt-3 flex justify-between font-bold text-lg">
                    <span>К оплате</span>
                    <span>{total + deliveryCost} ₽</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  onClick={() => setKittyMessage('Спасибо за заказ! 😻')}
                  onMouseEnter={() => setKittyMessage('Жду с нетерпением! 🐱')}
                  onMouseLeave={() => setKittyMessage('Заполни все поля, пожалуйста! 🐾')}
                  className="w-full mt-6 py-4 bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed relative"
                >
                  {isSubmitting ? 'Обработка...' : 'Подтвердить заказ'}
                  {/* Анимация для привлечения внимания */}
                  {!isSubmitting && (
                    <span className="absolute top-0 right-0 w-full h-full rounded-lg bg-yellow-400 animate-ping opacity-20" />
                  )}
                </button>

                <p className="text-xs text-gray-500 text-center mt-4">
                  Нажимая кнопку, вы соглашаетесь с{' '}
                  <a href="/terms" className="text-primary-600 hover:underline">
                    офертой
                  </a>{' '}
                  и{' '}
                  <a href="/privacy" className="text-primary-600 hover:underline">
                    политикой конфиденциальности
                  </a>
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
