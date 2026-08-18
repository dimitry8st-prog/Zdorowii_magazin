'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ShoppingCart, Minus, Plus, ChevronRight } from 'lucide-react';
import { products } from '@/data/products';
import { useCartStore } from '@/store/cartStore';

type Tab = 'description' | 'nutrition' | 'storage';

export default function ProductPage() {
  const params = useParams();
  const product = products.find((p) => p.slug === params.id || p.id === params.id);
  const addItem = useCartStore((s) => s.addItem);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<Tab>('description');

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Товар не найден</h1>
        <Link href="/catalog" className="text-primary-600 hover:text-primary-700">
          Вернуться в каталог
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product, quantity);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-primary-600">Главная</Link>
        <ChevronRight size={14} />
        <Link href="/catalog" className="hover:text-primary-600">Каталог</Link>
        <ChevronRight size={14} />
        <span className="text-gray-800">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Фото */}
        <div className="aspect-square bg-gray-50 rounded-xl flex items-center justify-center text-gray-300 text-8xl font-serif">
          {product.name.charAt(0)}
        </div>

        {/* Информация */}
        <div>
          <h1 className="text-3xl font-serif font-bold text-gray-800 mb-2">{product.name}</h1>

          <div className="flex items-center gap-2 mb-4">
            <span className="text-yellow-500">★</span>
            <span className="text-gray-600">{product.rating}</span>
            <span className="text-gray-400">({product.reviewCount} отзывов)</span>
          </div>

          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-3xl font-bold text-gray-800">{product.price} ₽</span>
            {product.compareAtPrice && (
              <span className="text-lg text-gray-400 line-through">{product.compareAtPrice} ₽</span>
            )}
            <span className="text-sm text-gray-500">/ {product.weight}</span>
          </div>

          {/* БЖУ */}
          <div className="grid grid-cols-4 gap-3 mb-6">
            {[
              { label: 'Белки', value: `${product.nutrition.protein}г` },
              { label: 'Жиры', value: `${product.nutrition.fat}г` },
              { label: 'Углеводы', value: `${product.nutrition.carbs}г` },
              { label: 'Калории', value: `${product.nutrition.calories}ккал` },
            ].map((item) => (
              <div key={item.label} className="bg-gray-50 rounded-lg p-3 text-center">
                <div className="text-sm text-gray-500">{item.label}</div>
                <div className="font-semibold text-gray-800">{item.value}</div>
              </div>
            ))}
          </div>

          {/* Количество + корзина */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border border-gray-300 rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 hover:bg-gray-50 transition-colors"
              >
                <Minus size={16} />
              </button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-3 hover:bg-gray-50 transition-colors"
              >
                <Plus size={16} />
              </button>
            </div>
            <button onClick={handleAddToCart} className="btn-primary flex-1 flex items-center justify-center gap-2">
              <ShoppingCart size={18} />
              Добавить в корзину
            </button>
          </div>

          {/* Мета */}
          <div className="space-y-2 text-sm text-gray-600 mb-6">
            <p>✅ В наличии, отправка сегодня</p>
            <p>🛡️ Сертификаты: {product.certifications.join(', ')}</p>
            <p>⏰ Срок годности: {product.shelfLife}</p>
          </div>

          {/* Вкладки */}
          <div className="border-t border-gray-200 pt-6">
            <div className="flex gap-6 mb-4">
              {([
                { key: 'description', label: 'Описание' },
                { key: 'nutrition', label: 'Состав и БЖУ' },
                { key: 'storage', label: 'Хранение' },
              ] as const).map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`pb-2 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.key
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="text-gray-600 text-sm leading-relaxed">
              {activeTab === 'description' && <p>{product.description}</p>}
              {activeTab === 'nutrition' && (
                <div>
                  <p className="mb-2"><strong>Состав:</strong> {product.ingredients}</p>
                  <p className="mb-2"><strong>Аллергены:</strong> {product.allergens.length ? product.allergens.join(', ') : 'нет'}</p>
                  <p><strong>Пищевая ценность на 100г:</strong> белки {product.nutrition.protein}г, жиры {product.nutrition.fat}г, углеводы {product.nutrition.carbs}г, {product.nutrition.calories} ккал</p>
                </div>
              )}
              {activeTab === 'storage' && <p>{product.storage}</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
