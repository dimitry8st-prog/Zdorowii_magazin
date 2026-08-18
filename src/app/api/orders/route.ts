import { NextRequest, NextResponse } from 'next/server';

interface OrderRequest {
  items: { productId: string; quantity: number }[];
  customer: {
    name: string;
    phone: string;
    email: string;
    address: string;
    city: string;
  };
  deliveryMethod: 'courier' | 'pickup';
  paymentMethod: 'card' | 'cash';
  comment?: string;
}

export async function POST(request: NextRequest) {
  const body = await request.json() as OrderRequest;

  // Валидация
  const errors: string[] = [];
  if (!body.customer?.name) errors.push('name is required');
  if (!body.customer?.phone) errors.push('phone is required');
  if (!body.customer?.email) errors.push('email is required');
  if (!body.customer?.city) errors.push('city is required');
  if (body.deliveryMethod === 'courier' && !body.customer?.address) {
    errors.push('address is required for courier delivery');
  }
  if (!body.items?.length) errors.push('items are required');

  if (errors.length > 0) {
    return NextResponse.json(
      { code: 'VALIDATION_ERROR', message: 'Validation failed', fieldErrors: errors },
      { status: 400 }
    );
  }

  // Mock: создаём заказ
  const orderId = `BB-${Date.now()}`;

  return NextResponse.json({
    id: orderId,
    status: 'new',
    message: 'Заказ успешно создан',
  }, { status: 201 });
}
