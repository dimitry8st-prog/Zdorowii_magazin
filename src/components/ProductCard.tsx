'use client';

import Link from 'next/link';
import { ShoppingCart, Heart } from 'lucide-react';
import { Product } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { useFavoritesStore } from '@/store/favoritesStore';
import { getCategoryStyle } from '@/lib/categoryEmoji';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const { toggle, has } = useFavoritesStore();
  const isFav = has(product.id);

  return (
    <div className="card group">
      <Link href={`/product/${product.slug}`}>
        <div className={`relative aspect-square overflow-hidden bg-gradient-to-br ${getCategoryStyle(product.category).bg}`}>
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-[5rem] drop-shadow-md select-none transition-transform duration-300 group-hover:scale-110">
              {getCategoryStyle(product.category).emoji}
            </span>
          </div>
          {product.compareAtPrice && (
            <span className="absolute top-2 left-2 bg-accent-500 text-white text-xs px-2 py-1 rounded-full">
              -{Math.round((1 - product.price / product.compareAtPrice) * 100)}%
            </span>
          )}
          <button
            onClick={(e) => { e.preventDefault(); toggle(product.id); }}
            aria-label={isFav ? 'Удалить из избранного' : 'Добавить в избранное'}
            className="absolute top-2 right-2 p-1.5 bg-white/80 rounded-full hover:bg-white transition-colors"
          >
            <Heart size={16} className={isFav ? 'fill-red-500 text-red-500' : 'text-gray-400'} />
          </button>
          {product.isNew && (
            <span className="absolute top-11 right-2 bg-primary-700 text-white text-xs px-2 py-1 rounded-full">
              Новинка
            </span>
          )}
        </div>
      </Link>

      <div className="p-4">
        <Link href={`/product/${product.slug}`}>
          <h3 className="font-medium text-gray-800 group-hover:text-primary-600 transition-colors line-clamp-2 mb-1">
            {product.name}
          </h3>
        </Link>

        <p className="text-sm text-gray-500 mb-2">{product.weight}</p>

        <div className="flex items-center gap-1 mb-2">
          <span className="text-sm text-yellow-500">★</span>
          <span className="text-sm text-gray-600">{product.rating}</span>
          <span className="text-sm text-gray-400">({product.reviewCount})</span>
        </div>

        <div className="flex flex-wrap gap-1 mb-3">
          {product.certifications.slice(0, 2).map((cert) => (
            <span key={cert} className="text-xs bg-secondary-50 text-secondary-700 px-2 py-0.5 rounded-full">
              {cert}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-gray-800">{product.price} ₽</span>
            {product.compareAtPrice && (
              <span className="text-sm text-gray-400 line-through">{product.compareAtPrice} ₽</span>
            )}
          </div>
          <button
            onClick={() => addItem(product)}
            aria-label={`Добавить ${product.name} в корзину`}
            className="p-2 bg-accent-500 text-white rounded-lg hover:bg-accent-600 transition-colors"
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
