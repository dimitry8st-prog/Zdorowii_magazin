'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { ShoppingCart, Star, Truck, Shield, Clock } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { products } from '@/data/products'
import { PRODUCT_CATEGORIES } from '@/types'
import Link from 'next/link'

export default function ProductPage() {
  const params = useParams()
  const { addItem } = useCartStore()
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState<'description' | 'nutrition' | 'storage'>('description')

  const product = products.find((p) => p.id === params.id)

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Товар не найден</h1>
          <Link href="/catalog" className="text-primary-600 hover:underline">
            Вернуться в каталог
          </Link>
        </div>
      </div>
    )
  }

  const categoryLabel = PRODUCT_CATEGORIES[product.category]

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Хлебные крошки */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-600">
            <li>
              <Link href="/" className="hover:text-primary-600">
                Главная
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/catalog" className="hover:text-primary-600">
                Каталог
              </Link>
            </li>
            <li>/</li>
            <li className="text-gray-400">{product.name}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Изображение */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
            <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
              <span className="text-9xl">
                {product.category === 'cereals' && '🌾'}
                {product.category === 'snacks' && '🥜'}
                {product.category === 'supplements' && '💊'}
                {product.category === 'sports' && '💪'}
                {product.category === 'tea-coffee' && '🍵'}
                {product.category === 'dried-fruits' && '🍇'}
                {product.category === 'health-goods' && '📦'}
              </span>
            </div>
          </div>

          {/* Информация */}
          <div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
              {/* Категория и название */}
              <span className="text-sm text-gray-500">{categoryLabel}</span>
              <h1 className="text-3xl font-bold mt-2 mb-4">{product.name}</h1>

              {/* Рейтинг */}
              <div className="flex items-center mb-6">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating)
                          ? 'text-yellow-400 fill-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="ml-2 text-gray-600">
                  {product.rating} ({product.reviewsCount} отзывов)
                </span>
              </div>

              {/* Цена */}
              <div className="mb-6">
                <span className="text-4xl font-bold">{product.price} ₽</span>
                <span className="text-lg text-gray-500 ml-2">/ {product.weight}</span>
              </div>

              {/* ББЖУ */}
              <div className="grid grid-cols-4 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                <div className="text-center">
                  <div className="text-sm text-gray-500">Белки</div>
                  <div className="font-bold">{product.nutrition.protein}г</div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-gray-500">Жиры</div>
                  <div className="font-bold">{product.nutrition.fat}г</div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-gray-500">Углеводы</div>
                  <div className="font-bold">{product.nutrition.carbs}г</div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-gray-500">Калории</div>
                  <div className="font-bold">{product.nutrition.calories}</div>
                </div>
              </div>

              {/* Количество */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">
                  Количество
                </label>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    -
                  </button>
                  <span className="w-12 text-center font-semibold text-lg">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Кнопки */}
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className={`flex-1 py-4 rounded-lg font-semibold flex items-center justify-center transition-colors ${
                    product.inStock
                      ? 'bg-primary-500 text-white hover:bg-primary-600'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  {product.inStock ? 'Добавить в корзину' : 'Нет в наличии'}
                </button>
              </div>

              {/* Статус */}
              <div className="space-y-3">
                {product.inStock && (
                  <div className="flex items-center text-green-600">
                    <Truck className="w-5 h-5 mr-2" />
                    <span>В наличии, отправка сегодня</span>
                  </div>
                )}
                <div className="flex items-center text-gray-600">
                  <Shield className="w-5 h-5 mr-2" />
                  <span>Сертификаты: {product.certifications.join(', ')}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Clock className="w-5 h-5 mr-2" />
                  <span>Срок годности: {product.shelfLife}</span>
                </div>
              </div>

              {/* Аллергены */}
              {product.allergens.length > 0 && (
                <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    <strong>Аллергены:</strong> {product.allergens.join(', ')}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Табы с информацией */}
        <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="border-b">
            <div className="flex">
              <button
                onClick={() => setActiveTab('description')}
                className={`px-6 py-4 font-medium transition-colors ${
                  activeTab === 'description'
                    ? 'text-primary-600 border-b-2 border-primary-600'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Описание
              </button>
              <button
                onClick={() => setActiveTab('nutrition')}
                className={`px-6 py-4 font-medium transition-colors ${
                  activeTab === 'nutrition'
                    ? 'text-primary-600 border-b-2 border-primary-600'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Состав и ББЖУ
              </button>
              <button
                onClick={() => setActiveTab('storage')}
                className={`px-6 py-4 font-medium transition-colors ${
                  activeTab === 'storage'
                    ? 'text-primary-600 border-b-2 border-primary-600'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Хранение
              </button>
            </div>
          </div>

          <div className="p-8">
            {activeTab === 'description' && (
              <div>
                <h3 className="font-semibold mb-4">Описание</h3>
                <p className="text-gray-700 leading-relaxed">
                  {product.description}
                </p>
              </div>
            )}

            {activeTab === 'nutrition' && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Состав</h3>
                  <p className="text-gray-700">{product.ingredients}</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Пищевая ценность (на 100г)</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="p-4 bg-gray-50 rounded-lg text-center">
                      <div className="text-sm text-gray-500">Белки</div>
                      <div className="text-xl font-bold">{product.nutrition.protein}г</div>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg text-center">
                      <div className="text-sm text-gray-500">Жиры</div>
                      <div className="text-xl font-bold">{product.nutrition.fat}г</div>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg text-center">
                      <div className="text-sm text-gray-500">Углеводы</div>
                      <div className="text-xl font-bold">{product.nutrition.carbs}г</div>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg text-center">
                      <div className="text-sm text-gray-500">Калорийность</div>
                      <div className="text-xl font-bold">{product.nutrition.calories} ккал</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'storage' && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Условия хранения</h3>
                  <p className="text-gray-700">{product.storage}</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Срок годности</h3>
                  <p className="text-gray-700">{product.shelfLife}</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Сертификаты</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.certifications.map((cert) => (
                      <span
                        key={cert}
                        className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium"
                      >
                        {cert === 'organic' && '🌿 Organic'}
                        {cert === 'no-gmo' && '🚫 Без ГМО'}
                        {cert === 'vegan' && '🌱 Веган'}
                        {cert === 'gluten-free' && '🌾 Без глютена'}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
