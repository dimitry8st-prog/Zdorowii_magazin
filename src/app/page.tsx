import Link from 'next/link';
import { Truck, ShieldCheck, Heart, Star, ArrowRight, Leaf, BadgeCheck, RotateCcw, CreditCard } from 'lucide-react';
import { products, categories } from '@/data/products';
import ProductCard from '@/components/ProductCard';

const popularProducts = products.filter((p) => p.isPopular);

const advantages = [
  { icon: Truck, title: 'Быстрая доставка', desc: 'Доставим за 1-2 дня по Москве и МО' },
  { icon: ShieldCheck, title: 'Гарантия качества', desc: 'Сертификаты на каждый товар' },
  { icon: Heart, title: 'Только органика', desc: 'Натуральный состав без ГМО' },
  { icon: Star, title: 'Лучшие цены', desc: 'Прямые поставки от производителей' },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-primary-600 text-white">
        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-accent-500/20 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-52 w-52 rounded-full bg-secondary-400/20 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium mb-6">
              <Leaf size={16} className="text-secondary-300" />
              Осознанный выбор без сложных этикеток
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 leading-tight">
              Полезные продукты<br />с прозрачным составом
            </h1>
            <p className="text-lg text-primary-100 mb-8 max-w-2xl">
              БЖУ, аллергены, условия хранения и сертификаты собраны в одном месте.
              Выбирайте быстрее и заказывайте с удобной доставкой.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/catalog" className="btn-primary bg-accent-500 text-white hover:bg-accent-600">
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
      <section id="about" className="py-16 bg-white">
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
      <section className="py-16 bg-[#f7f9fc]">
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

      {/* Контроль качества */}
      <section id="quality" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center rounded-3xl bg-primary-50 p-8 md:p-12 border border-primary-100">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-secondary-600">Доверие начинается с фактов</span>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary-900 mt-3 mb-4">
                Проверяем главное до публикации товара
              </h2>
              <p className="text-gray-600 mb-6">
                В карточке показываем состав, пищевую ценность, аллергены, срок годности и условия хранения — без скрытой важной информации.
              </p>
              <Link href="/catalog" className="inline-flex items-center gap-2 font-semibold text-primary-700 hover:text-accent-600 transition-colors">
                Посмотреть карточки товаров <ArrowRight size={18} />
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: BadgeCheck, title: 'Документы', text: 'Сертификаты и сведения о производителе' },
                { icon: Leaf, title: 'Состав', text: 'Ингредиенты и особенности питания' },
                { icon: ShieldCheck, title: 'Аллергены', text: 'Заметная маркировка важных ограничений' },
                { icon: Star, title: 'Отзывы', text: 'Рейтинг и опыт покупателей' },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl bg-white p-5 border border-primary-100">
                  <item.icon className="text-secondary-600 mb-3" size={24} />
                  <h3 className="font-semibold text-primary-900 mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-500">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Доставка и оплата */}
      <section id="delivery" className="py-16 bg-[#f7f9fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary-900 mb-3">Покупка без лишних шагов</h2>
            <p className="text-gray-600">Понятные условия заказа, оплаты и возврата до перехода к оформлению.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { id: 'delivery-info', icon: Truck, title: 'Доставка', text: 'Курьером по Москве и области или бесплатный самовывоз.' },
              { id: 'payment', icon: CreditCard, title: 'Оплата', text: 'Банковской картой онлайн или при получении заказа.' },
              { id: 'returns', icon: RotateCcw, title: 'Возврат', text: 'Поможем решить вопрос по качеству и комплектации заказа.' },
            ].map((item) => (
              <article id={item.id} key={item.title} className="card p-7">
                <div className="w-12 h-12 rounded-xl bg-accent-50 text-accent-600 flex items-center justify-center mb-4">
                  <item.icon size={24} />
                </div>
                <h3 className="text-lg font-semibold text-primary-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.text}</p>
              </article>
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
      <section className="py-16 bg-gradient-to-r from-accent-600 to-accent-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-4">
            Готовы начать здоровый образ жизни?
          </h2>
          <p className="text-white/90 mb-6">
            Первый заказ со скидкой 15% по промокоду <strong>HEALTHY15</strong>
          </p>
          <Link href="/catalog" className="btn-primary bg-white text-accent-700 hover:bg-primary-50">
            Сделать первый заказ
          </Link>
        </div>
      </section>
    </>
  );
}
