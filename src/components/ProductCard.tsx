'use client';

import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { Product } from '@/types';
import { useCartStore } from '@/store/cartStore';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);

  return (
    <div className="card group">
      <Link href={`/product/${product.slug}`}>
        <div className="relative aspect-square bg-gray-50 overflow-hidden">
          <div className="w-full h-full flex items-center justify-center text-gray-300 text-5xl font-serif">
            {product.name.charAt(0)}
          </div>
          {product.compareAtPrice && (
            <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
              -{Math.round((1 - product.price / product.compareAtPrice) * 100)}%
            </span>
          )}
          {product.isNew && (
            <span className="absolute top-2 right-2 bg-primary-500 text-white text-xs px-2 py-1 rounded-full">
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
            <span key={cert} className="text-xs bg-primary-50 text-primary-700 px-2 py-0.5 rounded-full">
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
            className="p-2 bg-primary-50 text-primary-600 rounded-lg hover:bg-primary-100 transition-colors"
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
