import { NextRequest, NextResponse } from 'next/server';
import { products } from '@/data/products';

interface ValidatedItem {
  productId: string;
  valid: boolean;
  error?: string;
  price?: number;
  quantity?: number;
  total?: number;
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { items } = body as { items: { productId: string; quantity: number }[] };

  if (!items || !Array.isArray(items)) {
    return NextResponse.json(
      { code: 'VALIDATION_ERROR', message: 'items must be an array' },
      { status: 400 }
    );
  }

  const validated: ValidatedItem[] = items.map((item) => {
    const product = products.find((p) => p.id === item.productId);
    if (!product) {
      return { productId: item.productId, valid: false, error: 'Товар не найден' };
    }
    if (!product.inStock) {
      return { productId: item.productId, valid: false, error: 'Нет в наличии' };
    }
    if (item.quantity <= 0) {
      return { productId: item.productId, valid: false, error: 'Некорректное количество' };
    }
    return {
      productId: item.productId,
      valid: true,
      price: product.price,
      quantity: item.quantity,
      total: product.price * item.quantity,
    };
  });

  const allValid = validated.every((v) => v.valid);
  let orderTotal = 0;
  for (const v of validated) {
    if (v.valid && v.total) {
      orderTotal += v.total;
    }
  }

  return NextResponse.json({
    valid: allValid,
    items: validated,
    total: orderTotal,
  });
}
