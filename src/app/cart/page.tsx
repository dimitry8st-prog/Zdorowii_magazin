'use client'

import Link from 'next/link'
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import KittyMascot from '@/components/KittyMascot'

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotal } = useCartStore()
  const router = useRouter()
  const total = getTotal()
  const deliveryCost = total > 3000 ? 0 : 300
  const [showKitty, setShowKitty] = useState(true)
  const [kittyMessage, setKittyMessage] = useState('Не забудь оформить заказ! 🐾')

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center max-w-md">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-10 h-10 text-gray-400" />
          </div>
          <h1 className="text-2xl font-bold mb-4">Корзина пуста</h1>
          <p className="text-gray-600 mb-8">
            Добавьте товары в корзину, чтобы оформить заказ
          </p>
          <Link
            href="/catalog"
            className="inline-block px-8 py-3 bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-600 transition-colors"
          >
            Перейти в каталог
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      {/* Котик-маскот */}
      <KittyMascot
        show={showKitty && items.length > 0}
        message={kittyMessage}
        onClose={() => setShowKitty(false)}
      />

      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Корзина</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Список товаров */}
          <div className="flex-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              {items.map((item, index) => (
                <div
                  key={item.product.id}
                  className={`p-6 flex flex-col sm:flex-row sm:items-center gap-4 ${
                    index !== items.length - 1 ? 'border-b border-gray-100' : ''
                  }`}
                >
                  {/* Изображение */}
                  <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-3xl">
                      {item.product.category === 'cereals' && '🌾'}
                      {item.product.category === 'snacks' && '🥜'}
                      {item.product.category === 'supplements' && '💊'}
                      {item.product.category === 'sports' && '💪'}
                      {item.product.category === 'tea-coffee' && '🍵'}
                      {item.product.category === 'dried-fruits' && '🍇'}
                      {item.product.category === 'health-goods' && '📦'}
                    </span>
                  </div>

                  {/* Информация */}
                  <div className="flex-1">
                    <Link
                      href={`/product/${item.product.id}`}
                      className="font-semibold hover:text-primary-600 transition-colors"
                    >
                      {item.product.name}
                    </Link>
                    <p className="text-sm text-gray-500 mt-1">
                      {item.product.weight}
                    </p>
                    <p className="text-lg font-bold mt-2">
                      {item.product.price} ₽
                    </p>
                  </div>

                  {/* Количество */}
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity - 1)
                      }
                      className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center font-semibold">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity + 1)
                      }
                      className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Сумма */}
                  <div className="text-right">
                    <p className="text-lg font-bold">
                      {item.product.price * item.quantity} ₽
                    </p>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="mt-2 text-red-500 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Итого */}
          <div className="lg:w-96">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-6">Итого</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Товары ({items.length})</span>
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
                {total < 3000 && (
                  <p className="text-sm text-gray-500">
                    Добавьте ещё{' '}
                    {3000 - total} ₽ для бесплатной доставки
                  </p>
                )}
                <div className="border-t pt-4 flex justify-between font-bold text-lg">
                  <span>К оплате</span>
                  <span>{total + deliveryCost} ₽</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setKittyMessage('Отличный выбор! 😻')
                  router.push('/checkout')
                }}
                onMouseEnter={() => setKittyMessage('Жду у кассы! 🐱')}
                onMouseLeave={() => setKittyMessage('Не забудь оформить заказ! 🐾')}
                className="w-full py-4 bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-600 transition-colors relative"
              >
                Оформить заказ
                {/* Анимация для привлечения внимания */}
                <span className="absolute top-0 right-0 w-full h-full rounded-lg bg-yellow-400 animate-ping opacity-20" />
              </button>

              <Link
                href="/catalog"
                className="block text-center mt-4 text-primary-600 hover:text-primary-700 transition-colors"
              >
                Продолжить покупки
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
