import Link from 'next/link';
import { CheckCircle } from 'lucide-react';

export default function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: { orderId?: string };
}) {
  const orderId = searchParams.orderId || 'N/A';

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 text-center">
      <CheckCircle size={64} className="text-primary-500 mx-auto mb-6" />
      <h1 className="text-3xl font-serif font-bold text-gray-800 mb-4">
        Заказ оформлен!
      </h1>
      <p className="text-gray-500 mb-2">
        Номер заказа: <strong>#{orderId}</strong>
      </p>
      <p className="text-gray-500 mb-8">
        Мы отправим подтверждение на ваш email и SMS с номером заказа.
      </p>
      <div className="flex justify-center gap-4">
        <Link href="/catalog" className="btn-primary">
          Продолжить покупки
        </Link>
        <Link href="/" className="btn-secondary">
          На главную
        </Link>
      </div>
    </div>
  );
}
