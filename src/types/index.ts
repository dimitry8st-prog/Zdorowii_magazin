// Типы данных для интернет-магазина

export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: ProductCategory
  images: string[]
  nutrition: NutritionInfo
  ingredients: string
  allergens: string[]
  shelfLife: string
  storage: string
  certifications: string[]
  weight: string
  inStock: boolean
  rating: number
  reviewsCount: number
}

export interface NutritionInfo {
  protein: number // г на 100г
  fat: number // г на 100г
  carbs: number // г на 100г
  calories: number // ккал на 100г
}

export type ProductCategory =
  | 'cereals' // Крупы и мюсли
  | 'snacks' // Снеки
  | 'supplements' // БАДы
  | 'sports' // Спортивное питание
  | 'tea-coffee' // Чай и кофе
  | 'dried-fruits' // Сухофрукты
  | 'health-goods' // Товары для ЗОЖ

export interface CartItem {
  product: Product
  quantity: number
}

export interface Order {
  id: string
  items: CartItem[]
  customer: CustomerInfo
  delivery: DeliveryInfo
  payment: PaymentInfo
  total: number
  status: OrderStatus
  createdAt: Date
}

export interface CustomerInfo {
  name: string
  phone: string
  email: string
  address?: string
  city: string
}

export interface DeliveryInfo {
  method: 'courier' | 'pickup'
  cost: number
  address?: string
  time?: string
}

export interface PaymentInfo {
  method: 'card' | 'cash'
  status: 'pending' | 'paid' | 'failed'
}

export type OrderStatus =
  | 'new'
  | 'confirmed'
  | 'collected'
  | 'delivering'
  | 'completed'
  | 'cancelled'

export interface FilterState {
  categories: ProductCategory[]
  priceMin: number
  priceMax: number
  features: string[]
  search: string
}

export const PRODUCT_CATEGORIES: Record<ProductCategory, string> = {
  'cereals': 'Крупы и мюсли',
  'snacks': 'Снеки',
  'supplements': 'БАДы',
  'sports': 'Спортивное питание',
  'tea-coffee': 'Чай и кофе',
  'dried-fruits': 'Сухофрукты',
  'health-goods': 'Товары для ЗОЖ',
}

export const PRODUCT_FEATURES = [
  'vegan',
  'gluten-free',
  'lactose-free',
  'organic',
  'no-gmo',
  'sugar-free',
] as const

export const FEATURE_LABELS: Record<string, string> = {
  'vegan': 'Веган',
  'gluten-free': 'Без глютена',
  'lactose-free': 'Без лактозы',
  'organic': 'Organic',
  'no-gmo': 'Без ГМО',
  'sugar-free': 'Без сахара',
}
