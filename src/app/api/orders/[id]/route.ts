import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  // Mock: возвращаем статус заказа
  return NextResponse.json({
    id: params.id,
    status: 'confirmed',
    tracking: null,
    estimatedDelivery: '2026-08-20',
  });
}
