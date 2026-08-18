import { NextRequest, NextResponse } from 'next/server';
import { products } from '@/data/products';

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  const product = products.find(
    (p) => p.slug === params.slug || p.id === params.slug
  );

  if (!product) {
    return NextResponse.json(
      { code: 'NOT_FOUND', message: 'Товар не найден' },
      { status: 404 }
    );
  }

  return NextResponse.json(product);
}
