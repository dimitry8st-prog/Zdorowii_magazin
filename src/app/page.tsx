'use client'

import Link from 'next/link'
import { ArrowRight, Truck, Shield, Heart, Star } from 'lucide-react'
import ProductCard from '@/components/ProductCard'
import KittyMascot from '@/components/KittyMascot'
import { products } from '@/data/products'
import { useRef, useState, useEffect } from 'react'

export default function Home() {
  const popularProducts = products.slice(0, 4)
  const catalogButtonRef = useRef<HTMLAnchorElement>(null)
  const [showKitty, setShowKitty] = useState(false)
  const [kittyMessage, setKittyMessage] = useState('')

  // Показываем котика через 2 секунды после загрузки
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowKitty(true)
      setKittyMessage('Здесь вкусно! 🐱')
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  const handleCatalogClick = () => {
    setKittyMessage('Давай посмотрим! 🐾')
  }

  return (
    <div>
      {/* Котик-маскот */}
      <KittyMascot
        show={showKitty}
        message={kittyMessage}
        onClose={() => {
          setShowKitty(false)
          setKittyMessage('')
        }}
      />
      {/* Hero секция */}
      <section className="relative bg-gradient-to-r from-primary-500 to-primary-600 text-white py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Органические продукты
              <br />
              для здорового образа жизни
            </h1>
            <p className="text-lg text-primary-50 mb-8">
              Доставка свежих органических продуктов, БАДов и спортивного питания
              прямо к вашей двери. Только проверенные поставщики и качество.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/catalog"
                onClick={handleCatalogClick}
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors relative"
              >
                Перейти в каталог
                <ArrowRight className="w-5 h-5 ml-2" />
                {/* Анимация пульсации для привлечения внимания */}
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full animate-ping" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-colors"
              >
                Узнать больше
              </Link>
            </div>
          </div>
        </div>
        
        {/* Декоративный элемент */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
      </section>

      {/* Преимущества */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="font-semibold mb-2">Быстрая доставка</h3>
              <p className="text-gray-600 text-sm">
                Доставка в день заказа при оформлении до 15:00
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="font-semibold mb-2">Гарантия качества</h3>
              <p className="text-gray-600 text-sm">
                Все товары сертифицированы и проверены
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="font-semibold mb-2">Только органика</h3>
              <p className="text-gray-600 text-sm">
                Работаем только с проверенными поставщиками
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="font-semibold mb-2">Лучшие цены</h3>
              <p className="text-gray-600 text-sm">
                Регулярные скидки и акции для постоянных клиентов
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Популярные товары */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Популярные товары</h2>
            <Link
              href="/catalog"
              className="text-primary-600 hover:text-primary-700 font-semibold flex items-center"
            >
              Все товары
              <ArrowRight className="w-5 h-5 ml-1" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Категории */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Категории товаров</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { name: 'Крупы и мюсли', emoji: '🌾', href: '/catalog?category=cereals' },
              { name: 'Снеки', emoji: '🥜', href: '/catalog?category=snacks' },
              { name: 'БАДы', emoji: '💊', href: '/catalog?category=supplements' },
              { name: 'Спортпит', emoji: '💪', href: '/catalog?category=sports' },
              { name: 'Чай и кофе', emoji: '🍵', href: '/catalog?category=tea-coffee' },
              { name: 'Сухофрукты', emoji: '🍇', href: '/catalog?category=dried-fruits' },
            ].map((category) => (
              <Link
                key={category.name}
                href={category.href}
                onClick={() => setKittyMessage(`О, ${category.name}! 😺`)}
                className="group p-6 bg-gray-50 rounded-xl text-center hover:bg-primary-50 transition-all hover:scale-105"
              >
                <div className="text-4xl mb-3 group-hover:animate-bounce inline-block">
                  {category.emoji}
                </div>
                <span className="text-sm font-medium group-hover:text-primary-600 transition-colors">
                  {category.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA секция */}
      <section className="py-16 bg-primary-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Готовы начать здоровый образ жизни?
          </h2>
          <p className="text-lg text-primary-50 mb-8 max-w-2xl mx-auto">
            Первый заказ со скидкой 15% по промокоду HEALTHY15
          </p>
          <Link
            href="/catalog"
            onClick={() => setKittyMessage('Скидка ждет! 🎁')}
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Сделать первый заказ
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>
    </div>
  )
}
