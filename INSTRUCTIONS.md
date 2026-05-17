# Инструкция по запуску интернет-магазина HealthyStore

## Быстрый старт

### 1. Установка зависимостей
```bash
npm install
```

### 2. Запуск в режиме разработки
```bash
npm run dev
```
Сайт будет доступен по адресу: http://localhost:3000

### 3. Сборка для продакшена
```bash
npm run build
npm run start
```

## Структура проекта

```
healthystore/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Корневой layout
│   │   ├── page.tsx            # Главная страница
│   │   ├── catalog/page.tsx    # Каталог товаров
│   │   ├── cart/page.tsx       # Корзина
│   │   ├── checkout/           # Оформление заказа
│   │   │   ├── page.tsx
│   │   │   └── success/page.tsx
│   │   └── product/[id]/       # Карточка товара
│   ├── components/             # React компоненты
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── ProductCard.tsx
│   │   └── FilterSidebar.tsx
│   ├── data/
│   │   └── products.ts         # Моковые данные товаров
│   ├── store/
│   │   └── cartStore.ts        # Zustand store для корзины
│   ├── types/
│   │   └── index.ts            # TypeScript типы
│   └── globals.css             # Глобальные стили
├── public/                     # Статические файлы
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── next.config.js
└── README.md                   # Техническое задание
```

## Функционал

### Главная страница
- Hero-секция с призывом к действию
- Блок преимуществ
- Популярные товары
- Категории
- CTA-секция с промокодом

### Каталог
- Фильтрация по категориям
- Фильтрация по особенностям (веган, без глютена и т.д.)
- Фильтрация по цене
- Сортировка (популярность, цена, новизна)
- Адаптивный дизайн

### Карточка товара
- Галерея изображений
- Информация о ББЖУ
- Состав и аллергены
- Условия хранения
- Сертификаты
- Добавление в корзину

### Корзина
- Изменение количества товаров
- Удаление товаров
- Расчёт итоговой суммы
- Бесплатная доставка от 3000 ₽

### Оформление заказа
- Контактные данные
- Выбор способа доставки (курьер/самовывоз)
- Выбор способа оплаты (карта/наличные)
- Валидация форм
- Подтверждение заказа

## Стек технологий

- **Next.js 14** - React фреймворк с SSR/SSG
- **TypeScript** - типизация
- **Tailwind CSS** - утилитарная стилизация
- **Zustand** - управление состоянием (корзина)
- **Lucide React** - иконки

## Настройка для продакшена

### 1. Переменные окружения
Создайте `.env.local`:
```env
NEXT_PUBLIC_API_URL=https://api.yoursite.com
NEXT_PUBLIC_PAYMENT_KEY=your_payment_key
```

### 2. Интеграция с платёжной системой
Замените моковую обработку заказа в `checkout/page.tsx` на реальный API:

```typescript
// Пример интеграции с CloudPayments
const handlePayment = async () => {
  const response = await fetch('/api/payment', {
    method: 'POST',
    body: JSON.stringify({
      items: orderItems,
      customer: formData,
      total: total + deliveryCost,
    }),
  });
  // Обработка ответа
};
```

### 3. Подключение реальной базы данных
Замените `src/data/products.ts` на API запросы к БД:

```typescript
// Пример с Prisma
import { prisma } from '@/lib/prisma';

const products = await prisma.product.findMany();
```

## Деплой

### Vercel (рекомендуется)
```bash
npm i -g vercel
vercel login
vercel
```

### Railway
```bash
npm i -g railway
railway login
railway up
```

## Дополнительные команды

```bash
npm run lint          # Проверка кода ESLint
npm run type-check    # Проверка типов TypeScript
npm run build         # Сборка для продакшена
```

## Контакты

- Email: info@healthystore.ru
- Телефон: +7 (495) 123-45-67
