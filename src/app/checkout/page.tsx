'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';

type FormData = {
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  deliveryMethod: 'courier' | 'pickup';
  paymentMethod: 'card' | 'cash';
  comment: string;
};

const DELIVERY_COST = 300;

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getSubtotal, getDiscount, getTotal, clearCart, promo } = useCartStore();
  const subtotal = getSubtotal();
  const discount = getDiscount();
  const total = getTotal();
  const deliveryCost = items.length > 0 ? DELIVERY_COST : 0;

  const [form, setForm] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    deliveryMethod: 'courier',
    paymentMethod: 'card',
    comment: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validate = (): boolean => {
    const e: Partial<Record<keyof FormData, string>> = {};
    if (!form.name.trim()) e.name = 'Обязательное поле';
    if (!form.phone.trim()) e.phone = 'Обязательное поле';
    if (!/^\+7\s?\(?\d{3}\)?\s?\d{3}-?\d{2}-?\d{2}$/.test(form.phone.replace(/\s/g, ''))) {
      e.phone = 'Формат: +7 (999) 123-45-67';
    }
    if (!form.email.trim()) e.email = 'Обязательное поле';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Некорректный email';
    if (form.deliveryMethod === 'courier' && !form.address.trim()) e.address = 'Обязательное поле для курьера';
    if (!form.city.trim()) e.city = 'Обязательное поле';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map((item) => ({ productId: item.product.id, quantity: item.quantity })),
          customer: { name: form.name, phone: form.phone, email: form.email, address: form.address, city: form.city },
          deliveryMethod: form.deliveryMethod,
          paymentMethod: form.paymentMethod,
          comment: form.comment || undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setSubmitError(data.message || 'Ошибка при создании заказа');
        return;
      }

      clearCart();
      router.push(`/checkout/success?orderId=${data.id}`);
    } catch {
      setSubmitError('Ошибка сети. Попробуйте ещё раз.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const update = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Корзина пуста</h1>
        <Link href="/catalog" className="text-primary-600 hover:text-primary-700">
          Вернуться в каталог
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-primary-600">Главная</Link>
        <ChevronRight size={14} />
        <Link href="/cart" className="hover:text-primary-600">Корзина</Link>
        <ChevronRight size={14} />
        <span className="text-gray-800">Оформление заказа</span>
      </nav>

      <h1 className="text-3xl font-serif font-bold text-gray-800 mb-8">Оформление заказа</h1>

      <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-8">
        {/* Форма */}
        <div className="flex-1 space-y-8">
          {/* Контактные данные */}
          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Контактные данные</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Имя *</label>
                <input className="input-field" value={form.name} onChange={(e) => update('name', e.target.value)} />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Телефон *</label>
                <input className="input-field" placeholder="+7 (999) 123-45-67" value={form.phone} onChange={(e) => update('phone', e.target.value)} />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm text-gray-600 mb-1">Email *</label>
                <input className="input-field" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>
            </div>
          </div>

          {/* Доставка */}
          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Доставка</h2>
            <div className="flex gap-4 mb-4">
              {[
                { value: 'courier', label: '🚚 Курьер', price: '300 ₽' },
                { value: 'pickup', label: '🏪 Самовывоз', price: 'Бесплатно' },
              ].map((opt) => (
                <label key={opt.value} className={`flex-1 card p-4 cursor-pointer border-2 transition-colors ${form.deliveryMethod === opt.value ? 'border-primary-500' : 'border-transparent'}`}>
                  <input type="radio" name="delivery" value={opt.value} className="sr-only" checked={form.deliveryMethod === opt.value} onChange={(e) => update('deliveryMethod', e.target.value)} />
                  <span className="font-medium">{opt.label}</span>
                  <span className="block text-sm text-gray-500">{opt.price}</span>
                </label>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Город *</label>
                <input className="input-field" value={form.city} onChange={(e) => update('city', e.target.value)} />
                {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
              </div>
              {form.deliveryMethod === 'courier' && (
                <div className="sm:col-span-2">
                  <label className="block text-sm text-gray-600 mb-1">Адрес доставки *</label>
                  <input className="input-field" value={form.address} onChange={(e) => update('address', e.target.value)} />
                  {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                </div>
              )}
            </div>
          </div>

          {/* Оплата */}
          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Оплата</h2>
            <div className="flex gap-4">
              {[
                { value: 'card', label: '💳 Карта онлайн' },
                { value: 'cash', label: '💵 При получении' },
              ].map((opt) => (
                <label key={opt.value} className={`flex-1 card p-4 cursor-pointer border-2 transition-colors ${form.paymentMethod === opt.value ? 'border-primary-500' : 'border-transparent'}`}>
                  <input type="radio" name="payment" value={opt.value} className="sr-only" checked={form.paymentMethod === opt.value} onChange={(e) => update('paymentMethod', e.target.value)} />
                  <span className="font-medium">{opt.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Комментарий */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Комментарий</label>
            <textarea className="input-field" rows={3} value={form.comment} onChange={(e) => update('comment', e.target.value)} />
          </div>
        </div>

        {/* Ваш заказ */}
        <div className="lg:w-80">
          <div className="card p-6 sticky top-20">
            <h2 className="font-semibold text-gray-800 mb-4">Ваш заказ</h2>
            <div className="space-y-3 mb-4">
              {items.map((item) => (
                <div key={item.product.id} className="flex justify-between text-sm">
                  <span className="text-gray-600">{item.product.name} × {item.quantity}</span>
                  <span>{item.product.price * item.quantity} ₽</span>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-200 pt-3 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Товары</span>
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
                <span>{deliveryCost} ₽</span>
              </div>
              <div className="flex justify-between font-semibold text-lg pt-2 border-t border-gray-200">
                <span>К оплате</span>
                <span>{total + deliveryCost} ₽</span>
              </div>
            </div>
            <button type="submit" className="btn-primary w-full mt-6" disabled={isSubmitting}>
              {isSubmitting ? 'Оформление...' : 'Подтвердить заказ'}
            </button>
            {submitError && <p className="text-red-500 text-sm mt-2 text-center">{submitError}</p>}
          </div>
        </div>
      </form>
    </div>
  );
}
