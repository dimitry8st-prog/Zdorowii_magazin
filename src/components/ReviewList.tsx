'use client';

import { Star } from 'lucide-react';
import { reviews, Review } from '@/data/reviews';

interface ReviewListProps {
  productId: string;
  productRating: number;
  productReviewCount: number;
}

export default function ReviewList({ productId, productRating, productReviewCount }: ReviewListProps) {
  const productReviews = reviews.filter((r) => r.productId === productId);

  const ratingDistribution = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: productReviews.filter((r) => r.rating === star).length,
  }));

  return (
    <div>
      {/* Общая оценка */}
      <div className="flex items-start gap-8 mb-8">
        <div className="text-center">
          <div className="text-4xl font-bold text-gray-800">{productRating}</div>
          <div className="flex items-center gap-0.5 mt-1">
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i} className={`text-lg ${i < Math.round(productRating) ? 'text-yellow-500' : 'text-gray-300'}`}>★</span>
            ))}
          </div>
          <div className="text-sm text-gray-500 mt-1">{productReviewCount} отзывов</div>
        </div>

        <div className="flex-1 space-y-1">
          {ratingDistribution.map(({ star, count }) => (
            <div key={star} className="flex items-center gap-2 text-sm">
              <span className="w-8 text-gray-500">{star} ★</span>
              <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-yellow-400 rounded-full"
                  style={{ width: `${productReviews.length ? (count / productReviews.length) * 100 : 0}%` }}
                />
              </div>
              <span className="w-6 text-right text-gray-400">{count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Список отзывов */}
      <div className="space-y-6">
        {productReviews.length === 0 ? (
          <p className="text-gray-500 text-center py-8">Пока нет отзывов. Будьте первым!</p>
        ) : (
          productReviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))
        )}
      </div>
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="border-b border-gray-100 pb-6 last:border-0">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-sm font-medium">
            {review.author[0]}
          </div>
          <div>
            <span className="font-medium text-gray-800">{review.author}</span>
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }, (_, i) => (
                <span key={i} className={`text-xs ${i < review.rating ? 'text-yellow-500' : 'text-gray-300'}`}>★</span>
              ))}
            </div>
          </div>
        </div>
        <span className="text-sm text-gray-400">{new Date(review.date).toLocaleDateString('ru-RU')}</span>
      </div>
      <p className="text-gray-600 text-sm leading-relaxed">{review.text}</p>
      <div className="mt-2 text-xs text-gray-400">
        Полезно: {review.helpful}
      </div>
    </div>
  );
}
