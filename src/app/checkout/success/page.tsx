'use client'

import Link from 'next/link'
import { CheckCircle, ShoppingBag } from 'lucide-react'

export default function SuccessPage() {
  const orderNumber = Math.random().toString(36).substring(2, 10).toUpperCase()

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-md mx-auto bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
          {/* Иконка успеха */}
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>

          {/* Сообщение */}
          <h1 className="text-2xl font-bold mb-4">
            Заказ успешно оформлен!
          </h1>
          <p className="text-gray-600 mb-2">
            Номер вашего заказа:
          </p>
          <p className="text-3xl font-bold text-primary-600 mb-6">
            #{orderNumber}
          </p>
          <p className="text-gray-600 mb-8">
            Мы отправили подтверждение на вашу электронную почту.
            Менеджер свяжется с вами в течение 15 минут.
          </p>

          {/* Кнопки */}
          <div className="space-y-4">
            <Link
              href="/catalog"
              className="block w-full py-4 bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-600 transition-colors"
            >
              Перейти в каталог
            </Link>
            <Link
              href="/"
              className="block w-full py-4 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              Вернуться на главную
            </Link>
          </div>

          {/* Инфо */}
          <div className="mt-8 pt-8 border-t border-gray-100">
            <div className="flex items-center justify-center text-sm text-gray-500">
              <ShoppingBag className="w-4 h-4 mr-2" />
              <span>Следите за статусом заказа в личном кабинете</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
