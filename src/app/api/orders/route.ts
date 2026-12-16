import { NextResponse } from 'next/server';

export function POST() {
  return NextResponse.json(
    { code: 'DEMO_ONLY', message: 'Заказы в демоверсии недоступны.' },
    { status: 503, headers: { 'Cache-Control': 'no-store' } }
  );
}
