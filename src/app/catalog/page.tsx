'use client';

import { useState, useMemo } from 'react';
import { products } from '@/data/products';
import { FilterState } from '@/types';
import ProductCard from '@/components/ProductCard';
import FilterSidebar from '@/components/FilterSidebar';

const ITEMS_PER_PAGE = 6;

export default function CatalogPage() {
  const [filters, updateFilters] = useState<FilterState>({
    categories: [],
    features: [],
    priceRange: { min: 0, max: 10000 },
    sort: 'popular',
  });

  const [search, updateSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Сброс на страницу 1 при изменении фильтров
  function setFilters(next: FilterState) { updateFilters(next); setCurrentPage(1); }
  function setSearch(next: string) { updateSearch(next); setCurrentPage(1); }

  const filtered = useMemo(() => {
    let result = [...products];

    // Поиск
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.ingredients.toLowerCase().includes(q)
      );
    }

    // Категории
    if (filters.categories.length > 0) {
      result = result.filter((p) => filters.categories.includes(p.category));
    }

    // Особенности (сертификаты)
    if (filters.features.length > 0) {
      result = result.filter((p) =>
        filters.features.some((f) =>
          p.certifications.some((c) => c.toLowerCase().includes(f.toLowerCase()))
        )
      );
    }

    // Цена
    result = result.filter(
      (p) => p.price >= filters.priceRange.min && p.price <= filters.priceRange.max
    );

    // Сортировка
    switch (filters.sort) {
      case 'price_asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case 'popular':
      default:
        result.sort((a, b) => b.reviewCount - a.reviewCount);
    }

    return result;
  }, [filters, search]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginatedProducts = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-serif font-bold text-gray-800 mb-2">Каталог товаров</h1>
      <p className="text-gray-500 mb-6">Найдено: {filtered.length}</p>

      {/* Поиск и сортировка */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Поиск по названию и составу..."
          className="input-field flex-1"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="input-field w-full sm:w-48"
          value={filters.sort}
          onChange={(e) => setFilters({ ...filters, sort: e.target.value as FilterState['sort'] })}
        >
          <option value="popular">По популярности</option>
          <option value="price_asc">Цена: по возрастанию</option>
          <option value="price_desc">Цена: по убыванию</option>
          <option value="newest">Сначала новинки</option>
        </select>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <FilterSidebar filters={filters} onChange={setFilters} />

        <div className="flex-1">
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">Товары не найдены</p>
              <button
                onClick={() => {
                  setFilters({
                    categories: [],
                    features: [],
                    priceRange: { min: 0, max: 10000 },
                    sort: 'popular',
                  });
                  setSearch('');
                }}
                className="mt-4 text-primary-600 hover:text-primary-700"
              >
                Сбросить фильтры
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {paginatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Пагинация */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-8">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    Назад
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${
                        page === currentPage
                          ? 'bg-primary-500 text-white'
                          : 'border border-gray-300 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="px-3 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    Вперёд
                  </button>
                </div>
              )}

              <p className="text-center text-sm text-gray-400 mt-3">
                Страница {currentPage} из {totalPages}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}