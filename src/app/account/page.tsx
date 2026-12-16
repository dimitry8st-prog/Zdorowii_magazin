'use client';

import { useState } from 'react';
import { User, Package, Heart, Settings } from 'lucide-react';
import { useFavoritesStore } from '@/store/favoritesStore';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';

type Tab = 'orders' | 'profile' | 'favorites' | 'settings';

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState<Tab>('orders');
  const { ids } = useFavoritesStore();
  const favProducts = products.filter((p) => ids.includes(p.id));

  const tabs = [
    { key: 'orders' as const, label: 'Заказы', icon: Package },
    { key: 'profile' as const, label: 'Профиль', icon: User },
    { key: 'favorites' as const, label: 'Избранное', icon: Heart },
    { key: 'settings' as const, label: 'Настройки', icon: Settings },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-serif font-bold text-gray-800 mb-8">Личный кабинет</h1>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="md:w-56">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.key
                    ? 'bg-primary-50 text-primary-600'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1">
          {activeTab === 'orders' && (
            <div className="card p-6">
              <h2 className="text-lg font-semibold mb-4">Мои заказы</h2>
              <p className="text-gray-500">У вас пока нет заказов.</p>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="card p-6">
              <h2 className="text-lg font-semibold mb-4">Профиль</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Имя</label>
                  <input disabled className="input-field" placeholder="Ваше имя" />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Телефон</label>
                  <input disabled className="input-field" placeholder="+7 (999) 123-45-67" />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Email</label>
                  <input disabled className="input-field" type="email" placeholder="email@example.com" />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Город</label>
                  <input disabled className="input-field" placeholder="Москва" />
                </div>
              </div>
              <button disabled className="btn-primary mt-6">Сохранить</button>
            </div>
          )}

          {activeTab === 'favorites' && (
            <div>
              <h2 className="text-lg font-semibold mb-4">Избранное ({favProducts.length})</h2>
              {favProducts.length === 0 ? (
                <div className="card p-6">
                  <p className="text-gray-500">Список избранного пуст.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {favProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="card p-6">
              <h2 className="text-lg font-semibold mb-4">Настройки</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Новый пароль</label>
                  <input disabled className="input-field" type="password" placeholder="••••••••" />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Повторите пароль</label>
                  <input disabled className="input-field" type="password" placeholder="••••••••" />
                </div>
              </div>
              <button disabled className="btn-primary mt-6">Изменить пароль</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
