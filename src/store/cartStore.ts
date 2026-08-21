'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { CartItem, Product } from '@/types';

const PROMO_CODES: Record<string, { discount: number; label: string }> = {
  HEALTHY15: { discount: 15, label: 'Скидка 15%' },
  SPRING10: { discount: 10, label: 'Скидка 10%' },
  NEWYEAR20: { discount: 20, label: 'Скидка 20%' },
};

interface PromoState {
  code: string;
  discount: number;
  label: string;
}

interface CartStore {
  items: CartItem[];
  promo: PromoState | null;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  applyPromo: (code: string) => { ok: boolean; message: string };
  removePromo: () => void;
  getSubtotal: () => number;
  getDiscount: () => number;
  getTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      promo: null,

      addItem: (product, quantity = 1) => {
        set((state) => {
          const existing = state.items.find((item) => item.product.id === product.id);
          if (existing) {
            return {
              items: state.items.map((item) =>
                item.product.id === product.id
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              ),
            };
          }
          return { items: [...state.items, { product, quantity }] };
        });
      },

      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((item) => item.product.id !== productId),
        }));
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        set((state) => ({
          items: state.items.map((item) =>
            item.product.id === productId ? { ...item, quantity } : item
          ),
        }));
      },

      clearCart: () => set({ items: [], promo: null }),

      applyPromo: (code) => {
        const upper = code.trim().toUpperCase();
        const promoData = PROMO_CODES[upper];
        if (!promoData) {
          return { ok: false, message: 'Промокод не найден' };
        }
        set({ promo: { code: upper, discount: promoData.discount, label: promoData.label } });
        return { ok: true, message: promoData.label };
      },

      removePromo: () => set({ promo: null }),

      getSubtotal: () => {
        return get().items.reduce(
          (total, item) => total + item.product.price * item.quantity,
          0
        );
      },

      getDiscount: () => {
        const { promo } = get();
        if (!promo) return 0;
        return Math.round(get().getSubtotal() * promo.discount / 100);
      },

      getTotal: () => {
        return get().getSubtotal() - get().getDiscount();
      },

      getItemCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      },
    }),
    {
      name: 'cart-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
