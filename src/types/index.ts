export interface Nutrition {
  protein: number;
  fat: number;
  carbs: number;
  calories: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  category: string;
  images: string[];
  nutrition: Nutrition;
  ingredients: string;
  allergens: string[];
  shelfLife: string;
  storage: string;
  certifications: string[];
  weight: string;
  inStock: boolean;
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  isPopular?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  deliveryCost: number;
  status: 'new' | 'confirmed' | 'assembled' | 'delivering' | 'completed' | 'cancelled';
  customer: {
    name: string;
    phone: string;
    email: string;
    address: string;
    city: string;
  };
  deliveryMethod: 'courier' | 'pickup';
  paymentMethod: 'card' | 'cash';
  createdAt: string;
}

export interface FilterState {
  categories: string[];
  features: string[];
  priceRange: { min: number; max: number };
  sort: 'popular' | 'price_asc' | 'price_desc' | 'newest';
}
