'use client';

import Link from 'next/link';
import { Search, User, ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useCartStore } from '@/store/cartStore';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const itemCount = useCartStore((s) => s.getItemCount());

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-primary-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-serif font-bold text-primary-900">
              BioBalance
            </span>
            <span className="text-sm font-semibold text-accent-500 hidden sm:inline">Store</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/catalog" className="text-gray-600 hover:text-primary-600 transition-colors">
              Каталог
            </Link>
            <Link href="/#about" className="text-gray-600 hover:text-primary-600 transition-colors">
              О нас
            </Link>
            <Link href="/#quality" className="text-gray-600 hover:text-primary-600 transition-colors">
              Качество
            </Link>
            <Link href="/#contacts" className="text-gray-600 hover:text-primary-600 transition-colors">
              Контакты
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button aria-label="Открыть поиск" className="p-2 text-gray-600 hover:text-primary-600 transition-colors">
              <Search size={20} />
            </button>
            <Link href="/account" aria-label="Личный кабинет" className="p-2 text-gray-600 hover:text-primary-600 transition-colors hidden sm:block">
              <User size={20} />
            </Link>
            <Link href="/cart" aria-label={`Корзина, товаров: ${itemCount}`} className="relative p-2 text-gray-600 hover:text-primary-600 transition-colors">
              <ShoppingBag size={20} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
            <button
              aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 text-gray-600"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col gap-3">
              <Link href="/catalog" className="px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg" onClick={() => setMobileMenuOpen(false)}>
                Каталог
              </Link>
              <Link href="/#about" className="px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg" onClick={() => setMobileMenuOpen(false)}>
                О нас
              </Link>
              <Link href="/#quality" className="px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg" onClick={() => setMobileMenuOpen(false)}>
                Качество
              </Link>
              <Link href="/#contacts" className="px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg" onClick={() => setMobileMenuOpen(false)}>
                Контакты
              </Link>
              <Link href="/account" className="px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg" onClick={() => setMobileMenuOpen(false)}>
                Личный кабинет
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
