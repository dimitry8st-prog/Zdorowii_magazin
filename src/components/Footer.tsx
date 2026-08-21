import Link from 'next/link';

export default function Footer() {
  return (
    <footer id="contacts" className="bg-primary-900 text-primary-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-serif font-bold text-white mb-3">BioBalance Store</h3>
            <p className="text-sm text-primary-200">
              Магазин здоровых продуктов с прозрачным составом и доставкой по России.
            </p>
          </div>

          {/* Каталог */}
          <div>
            <h4 className="text-white font-semibold mb-3">Каталог</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/catalog?category=Крупы" className="hover:text-primary-400 transition-colors">Крупы</Link></li>
              <li><Link href="/catalog?category=Снеки" className="hover:text-primary-400 transition-colors">Снеки</Link></li>
              <li><Link href="/catalog?category=БАДы" className="hover:text-primary-400 transition-colors">БАДы</Link></li>
              <li><Link href="/catalog?category=Спортивное питание" className="hover:text-primary-400 transition-colors">Спортивное питание</Link></li>
              <li><Link href="/catalog?category=Чай и кофе" className="hover:text-primary-400 transition-colors">Чай и кофе</Link></li>
            </ul>
          </div>

          {/* Покупателям */}
          <div>
            <h4 className="text-white font-semibold mb-3">Покупателям</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/#delivery" className="hover:text-primary-400 transition-colors">Доставка</Link></li>
              <li><Link href="/#payment" className="hover:text-primary-400 transition-colors">Оплата</Link></li>
              <li><Link href="/#returns" className="hover:text-primary-400 transition-colors">Возврат</Link></li>
              <li><Link href="/#contacts" className="hover:text-primary-400 transition-colors">Контакты</Link></li>
            </ul>
          </div>

          {/* Контакты */}
          <div>
            <h4 className="text-white font-semibold mb-3">Контакты</h4>
            <ul className="space-y-2 text-sm">
              <li>info@biobalance.ru</li>
              <li>+7 (495) 123-45-67</li>
              <li>Пн-Пт: 9:00 — 18:00</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-primary-700 text-sm text-primary-300 text-center">
          © 2026 BioBalance Store. Все права защищены.
        </div>
      </div>
    </footer>
  );
}
