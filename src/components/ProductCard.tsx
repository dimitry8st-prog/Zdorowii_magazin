'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Product } from '@/types'
import { ShoppingCart, Star } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { PRODUCT_CATEGORIES } from '@/types'
import { useState } from 'react'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem)
  const categoryLabel = PRODUCT_CATEGORIES[product.category]
  const [isHovered, setIsHovered] = useState(false)
  const [showKittyTip, setShowKittyTip] = useState(false)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem(product)
    setShowKittyTip(false)
  }

  return (
    <div 
      className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-300"
      onMouseEnter={() => {
        setIsHovered(true)
        setTimeout(() => setShowKittyTip(true), 500)
      }}
      onMouseLeave={() => {
        setIsHovered(false)
        setShowKittyTip(false)
      }}
    >
      {/* Изображение */}
      <Link href={`/product/${product.id}`}>
        <div className="relative aspect-square bg-gray-100">
          {/* Заглушка для изображения */}
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <span className="text-6xl">
              {product.category === 'cereals' && '🌾'}
              {product.category === 'snacks' && '🥜'}
              {product.category === 'supplements' && '💊'}
              {product.category === 'sports' && '💪'}
              {product.category === 'tea-coffee' && '🍵'}
              {product.category === 'dried-fruits' && '🍇'}
              {product.category === 'health-goods' && '📦'}
            </span>
          </div>
          
          {/* Бейдж "В наличии" */}
          {product.inStock ? (
            <span className="absolute top-3 left-3 bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded">
              В наличии
            </span>
          ) : (
            <span className="absolute top-3 left-3 bg-gray-500 text-white text-xs font-semibold px-2 py-1 rounded">
              Нет в наличии
            </span>
          )}

          {/* Бейдж "Хит" */}
          {product.rating >= 4.8 && (
            <span className="absolute top-3 right-3 bg-primary-500 text-white text-xs font-semibold px-2 py-1 rounded">
              Хит
            </span>
          )}
        </div>
      </Link>

      {/* Информация о товаре */}
      <div className="p-4">
        {/* Категория */}
        <span className="text-xs text-gray-500">{categoryLabel}</span>

        {/* Название */}
        <Link href={`/product/${product.id}`}>
          <h3 className="font-semibold text-gray-800 mt-1 mb-2 line-clamp-2 hover:text-primary-600 transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Рейтинг */}
        <div className="flex items-center mb-2">
          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
          <span className="text-sm text-gray-600 ml-1">
            {product.rating}
          </span>
          <span className="text-sm text-gray-400 ml-1">
            ({product.reviewsCount})
          </span>
        </div>

        {/* ББЖУ */}
        <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
          <span>Б: {product.nutrition.protein}г</span>
          <span>Ж: {product.nutrition.fat}г</span>
          <span>У: {product.nutrition.carbs}г</span>
          <span>{product.nutrition.calories} ккал</span>
        </div>

        {/* Цена и кнопка */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xl font-bold text-gray-800">
              {product.price} ₽
            </span>
            <span className="text-xs text-gray-500 ml-1">
              / {product.weight}
            </span>
          </div>
          
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            onMouseEnter={() => setShowKittyTip(true)}
            onMouseLeave={() => setShowKittyTip(false)}
            className={`p-2 rounded-full transition-colors relative ${
              product.inStock
                ? 'bg-primary-500 hover:bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            {/* Анимация для привлечения внимания */}
            {product.inStock && showKittyTip && (
              <span className="absolute inset-0 rounded-full bg-yellow-400 animate-ping opacity-75" />
            )}
            <ShoppingCart className="w-5 h-5 relative z-10" />
            
            {/* Подсказка от котика */}
            {showKittyTip && product.inStock && (
              <div className="absolute bottom-full right-0 mb-2 bg-white px-3 py-2 rounded-lg shadow-lg border border-primary-200 whitespace-nowrap">
                <p className="text-xs text-gray-700 font-medium">Возьми меня! 🐱</p>
                <div className="absolute bottom-0 right-4 w-2 h-2 bg-white transform rotate-45 translate-y-1/2 border-r border-b border-primary-200" />
              </div>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
