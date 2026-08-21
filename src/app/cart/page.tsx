'use client';

import Link from 'next/link';
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { getCategoryStyle } from '@/lib/categoryEmoji';
import PromoInput from '@/components/PromoInput';

const FREE_DELIVERY_THRESHOLD = 3000;
const DELIVERY_COST = 300;

export default function CartPage() {
  const { items, updateQuantity, removeItem, getSubtotal, getDiscount, getTotal, promo } = useCartStore();
  const subtotal = getSubtotal();
  const discount = getDiscount();
  const total = getTotal();
  const deliveryCost = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_COST;
  const totalWithDelivery = total + deliveryCost;
  const remaining = FREE_DELIVERY_THRESHOLD - subtotal;

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-serif font-bold text-gray-800 mb-4">Корзина пуста</h1>
        <p className="text-gray-500 mb-6">Добавьте товары из каталога</p>
        <Link href="/catalog" className="btn-primary">
          Перейти в каталог
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-serif font-bold text-gray-800 mb-8">Корзина</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Товары */}
        <div className="flex-1 space-y-4">
          {items.map((item) => (
            <div key={item.product.id} className="card p-4 flex gap-4">
              <div className={`w-20 h-20 rounded-lg overflow-hidden bg-gradient-to-br ${getCategoryStyle(item.product.category).bg} flex items-center justify-center shrink-0`}>
                <span className="text-3xl select-none">
                  {getCategoryStyle(item.product.category).emoji}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <Link href={`/product/${item.product.slug}`} className="font-medium text-gray-800 hover:text-primary-600 line-clamp-1">
                  {item.product.name}
                </Link>
                <p className="text-sm text-gray-500">{item.product.weight}</p>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="p-1.5 hover:bg-gray-50"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="p-1.5 hover:bg-gray-50"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold">{item.product.price * item.quantity} ₽</span>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {remaining > 0 && (
            <p className="text-sm text-primary-600">
              Добавьте ещё {remaining} ₽ для бесплатной доставки
            </p>
          )}
        </div>

        {/* Итого */}
        <div className="lg:w-80">
          <div className="card p-6 sticky top-20">
            <h2 className="font-semibold text-gray-800 mb-4">Итого</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Товары ({items.length})</span>
                <span>{subtotal} ₽</span>
              </div>
              {promo && (
                <div className="flex justify-between text-secondary-600">
                  <span>{promo.label}</span>
                  <span>-{discount} ₽</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-gray-500">Доставка</span>
                <span>{deliveryCost === 0 ? 'Бесплатно' : `${deliveryCost} ₽`}</span>
              </div>
              <div className="border-t border-gray-200 pt-3 flex justify-between font-semibold text-lg">
                <span>К оплате</span>
                <span>{totalWithDelivery} ₽</span>
              </div>
            </div>
            <div className="mt-4">
              <PromoInput />
            </div>
            <Link href="/checkout" className="btn-primary w-full mt-6 flex items-center justify-center gap-2">
              Оформить заказ <ArrowRight size={16} />
            </Link>
            <Link href="/catalog" className="block text-center text-sm text-primary-600 mt-3 hover:text-primary-700">
              Продолжить покупки
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
