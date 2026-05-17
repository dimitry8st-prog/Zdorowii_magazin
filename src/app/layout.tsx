import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'HealthyStore — Магазин здоровой пищи',
  description: 'Органические продукты, БАДы, спортивное питание. Доставка по городу.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}
