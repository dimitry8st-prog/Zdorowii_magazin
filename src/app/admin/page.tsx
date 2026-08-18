'use client';

import { useState } from 'react';
import { Package, ShoppingCart, FileText, Settings } from 'lucide-react';
import { products } from '@/data/products';

type Tab = 'products' | 'orders' | 'content' | 'settings';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<Tab>('products');

  const tabs = [
    { key: 'products' as const, label: 'Товары', icon: Package },
    { key: 'orders' as const, label: 'Заказы', icon: ShoppingCart },
    { key: 'content' as const, label: 'Контент', icon: FileText },
    { key: 'settings' as const, label: 'Настройки', icon: Settings },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-serif font-bold text-gray-800 mb-8">Админ-панель</h1>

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
          {activeTab === 'products' && (
            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Товары ({products.length})</h2>
                <button className="btn-primary text-sm">+ Добавить товар</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-2 font-medium text-gray-600">Название</th>
                      <th className="text-left py-3 px-2 font-medium text-gray-600">Категория</th>
                      <th className="text-left py-3 px-2 font-medium text-gray-600">Цена</th>
                      <th className="text-left py-3 px-2 font-medium text-gray-600">В наличии</th>
                      <th className="text-left py-3 px-2 font-medium text-gray-600">Действия</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p.id} className="border-b border-gray-100">
                        <td className="py-3 px-2">{p.name}</td>
                        <td className="py-3 px-2 text-gray-500">{p.category}</td>
                        <td className="py-3 px-2">{p.price} ₽</td>
                        <td className="py-3 px-2">
                          <span className={`inline-block w-2 h-2 rounded-full ${p.inStock ? 'bg-green-500' : 'bg-red-500'}`} />
                        </td>
                        <td className="py-3 px-2">
                          <button className="text-primary-600 hover:text-primary-700 text-xs">Редактировать</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="card p-6">
              <h2 className="text-lg font-semibold mb-4">Заказы</h2>
              <p className="text-gray-500">Заказов пока нет.</p>
            </div>
          )}

          {activeTab === 'content' && (
            <div className="card p-6">
              <h2 className="text-lg font-semibold mb-4">Контент</h2>
              <p className="text-gray-500">Управление статьями, рецептами и страницами.</p>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="card p-6">
              <h2 className="text-lg font-semibold mb-4">Настройки магазина</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Название магазина</label>
                  <input className="input-field" defaultValue="BioBalance Store" />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Email для уведомлений</label>
                  <input className="input-field" type="email" defaultValue="admin@biobalance.ru" />
                </div>
              </div>
              <button className="btn-primary mt-6">Сохранить</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
