import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'BioBalance Store — Магазин здоровых продуктов',
  description: 'Интернет-магазин органических и здоровых продуктов с прозрачным составом и доставкой по России',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body className="min-h-screen flex flex-col">
        <Header />
        <p className="text-center text-sm py-2 bg-amber-50">Демо магазина. Товары и цены приведены для примера. Заказы отключены.</p>
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
