import Link from 'next/link'
import { Heart, Instagram, Facebook, Youtube } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* О компании */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-xl font-bold">H</span>
              </div>
              <span className="text-xl font-bold text-white">HealthyStore</span>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Магазин здоровой пищи с доставкой на дом. Только качественные
              органические продукты.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-primary-400 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-primary-400 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-primary-400 transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Каталог */}
          <div>
            <h3 className="text-white font-semibold mb-4">Каталог</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/catalog?category=cereals" className="hover:text-primary-400 transition-colors">
                  Крупы и мюсли
                </Link>
              </li>
              <li>
                <Link href="/catalog?category=snacks" className="hover:text-primary-400 transition-colors">
                  Снеки
                </Link>
              </li>
              <li>
                <Link href="/catalog?category=supplements" className="hover:text-primary-400 transition-colors">
                  БАДы
                </Link>
              </li>
              <li>
                <Link href="/catalog?category=sports" className="hover:text-primary-400 transition-colors">
                  Спортивное питание
                </Link>
              </li>
              <li>
                <Link href="/catalog?category=tea-coffee" className="hover:text-primary-400 transition-colors">
                  Чай и кофе
                </Link>
              </li>
            </ul>
          </div>

          {/* Клиентам */}
          <div>
            <h3 className="text-white font-semibold mb-4">Клиентам</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/delivery" className="hover:text-primary-400 transition-colors">
                  Доставка и оплата
                </Link>
              </li>
              <li>
                <Link href="/returns" className="hover:text-primary-400 transition-colors">
                  Возврат товара
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-primary-400 transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-primary-400 transition-colors">
                  Политика конфиденциальности
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-primary-400 transition-colors">
                  Оферта
                </Link>
              </li>
            </ul>
          </div>

          {/* Контакты */}
          <div>
            <h3 className="text-white font-semibold mb-4">Контакты</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="tel:+74951234567" className="hover:text-primary-400 transition-colors">
                  +7 (495) 123-45-67
                </a>
              </li>
              <li>
                <a href="mailto:info@healthystore.ru" className="hover:text-primary-400 transition-colors">
                  info@healthystore.ru
                </a>
              </li>
              <li className="text-gray-400">
                г. Москва, ул. Примерная, 123
              </li>
              <li className="text-gray-400">
                Ежедневно с 9:00 до 21:00
              </li>
            </ul>
          </div>
        </div>

        {/* Нижняя панель */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">
            © 2024 HealthyStore. Все права защищены.
          </p>
          <p className="text-sm text-gray-400 mt-2 md:mt-0 flex items-center">
            Сделано с <Heart className="w-4 h-4 text-red-500 mx-1" /> для ЗОЖ
          </p>
        </div>
      </div>
    </footer>
  )
}
