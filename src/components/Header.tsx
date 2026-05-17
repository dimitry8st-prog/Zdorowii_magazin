'use client'

import Link from 'next/link'
import { ShoppingBag, Menu, User, Search } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { useState } from 'react'

export default function Header() {
  const itemCount = useCartStore((state) => state.getItemCount())
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Логотип */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-xl font-bold">H</span>
            </div>
            <span className="text-xl font-bold text-gray-800 hidden sm:block">
              HealthyStore
            </span>
          </Link>

          {/* Навигация - десктоп */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/catalog"
              className="text-gray-600 hover:text-primary-600 transition-colors"
            >
              Каталог
            </Link>
            <Link
              href="/about"
              className="text-gray-600 hover:text-primary-600 transition-colors"
            >
              О нас
            </Link>
            <Link
              href="/blog"
              className="text-gray-600 hover:text-primary-600 transition-colors"
            >
              Блог
            </Link>
            <Link
              href="/contacts"
              className="text-gray-600 hover:text-primary-600 transition-colors"
            >
              Контакты
            </Link>
          </nav>

          {/* Иконки действий */}
          <div className="flex items-center space-x-4">
            {/* Поиск */}
            <button className="p-2 text-gray-600 hover:text-primary-600 transition-colors">
              <Search className="w-5 h-5" />
            </button>

            {/* Профиль */}
            <Link
              href="/account"
              className="p-2 text-gray-600 hover:text-primary-600 transition-colors"
            >
              <User className="w-5 h-5" />
            </Link>

            {/* Корзина */}
            <Link href="/cart" className="relative p-2">
              <ShoppingBag className="w-5 h-5 text-gray-600 hover:text-primary-600 transition-colors" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>

            {/* Мобильное меню */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-600"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Мобильное меню */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col space-y-3">
              <Link
                href="/catalog"
                className="text-gray-600 hover:text-primary-600 transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Каталог
              </Link>
              <Link
                href="/about"
                className="text-gray-600 hover:text-primary-600 transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                О нас
              </Link>
              <Link
                href="/blog"
                className="text-gray-600 hover:text-primary-600 transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Блог
              </Link>
              <Link
                href="/contacts"
                className="text-gray-600 hover:text-primary-600 transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Контакты
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
