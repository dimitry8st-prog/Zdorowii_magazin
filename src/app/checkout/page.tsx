import Link from 'next/link';

export default function CheckoutPage() {
  return (
    <section className="max-w-3xl mx-auto px-4 py-16 text-center">
      <h1 className="text-3xl font-serif font-bold mb-4">Демонстрационная корзина</h1>
      <p className="mb-8">Заказы и платежи отключены. Товары останутся в корзине на этом устройстве.</p>
      <Link href="/cart" className="btn-primary">Вернуться в корзину</Link>
    </section>
  );
}
