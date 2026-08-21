import Link from 'next/link';
import { Truck, Shield, Heart, Star, ArrowRight } from 'lucide-react';
import { products, categories } from '@/data/products';
import ProductCard from '@/components/ProductCard';

const popularProducts = products.filter((p) => p.isPopular);

const advantages = [
  { icon: Truck, title: 'Быстрая доставка', desc: 'Доставим за 1-2 дня по Москве и МО' },
  { icon: Shield, title: 'Гарантия качества', desc: 'Сертификаты на каждый товар' },
  { icon: Heart, title: 'Только органика', desc: 'Натуральный состав без ГМО' },
  { icon: Star, title: 'Лучшие цены', desc: 'Прямые поставки от производителей' },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-500 to-primary-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 leading-tight">
              Органические продукты<br />для здорового образа жизни
            </h1>
            <p className="text-lg text-primary-100 mb-8">
              Доставка свежих органических продуктов с прозрачным составом.
              Каждый товар — с информацией о БЖУ, аллергенах и сертификатах.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/catalog" className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
                Перейти в каталог
              </Link>
              <Link href="/#about" className="btn-secondary border-white text-white hover:bg-white/10">
                Узнать больше
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Преимущества */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {advantages.map((a) => (
              <div key={a.title} className="text-center">
                <div className="w-12 h-12 bg-secondary-50 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <a.icon size={24} className="text-secondary-600" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-1">{a.title}</h3>
                <p className="text-sm text-gray-500">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Популярные товары */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-gray-800">
              Популярные товары
            </h2>
            <Link href="/catalog" className="text-primary-600 hover:text-primary-700 flex items-center gap-1 text-sm font-medium">
              Все товары <ArrowRight size={16} />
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
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-gray-800 text-center mb-8">
            Категории
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href={`/catalog?category=${encodeURIComponent(cat.name)}`}
                className="card p-6 text-center hover:shadow-md transition-shadow group"
              >
                <span className="text-4xl mb-3 block">{cat.emoji}</span>
                <h3 className="font-medium text-gray-800 group-hover:text-primary-600 transition-colors">
                  {cat.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-accent-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-4">
            Готовы начать здоровый образ жизни?
          </h2>
          <p className="text-accent-100 mb-6">
            Первый заказ со скидкой 15% по промокоду <strong>HEALTHY15</strong>
          </p>
          <Link href="/catalog" className="btn-primary bg-white text-accent-600 hover:bg-gray-100">
            Сделать первый заказ
          </Link>
        </div>
      </section>
    </>
  );
}
