'use client';

import { FilterState } from '@/types';
import { categories, features } from '@/data/products';

interface FilterSidebarProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
}

export default function FilterSidebar({ filters, onChange }: FilterSidebarProps) {
  const toggleCategory = (cat: string) => {
    onChange({
      ...filters,
      categories: filters.categories.includes(cat)
        ? filters.categories.filter((c) => c !== cat)
        : [...filters.categories, cat],
    });
  };

  const toggleFeature = (feat: string) => {
    onChange({
      ...filters,
      features: filters.features.includes(feat)
        ? filters.features.filter((f) => f !== feat)
        : [...filters.features, feat],
    });
  };

  const reset = () => {
    onChange({
      categories: [],
      features: [],
      priceRange: { min: 0, max: 10000 },
      sort: 'popular',
    });
  };

  return (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="sticky top-20 space-y-6">
        {/* Категории */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-3">Категория</h3>
          <div className="space-y-2">
            {categories.map((cat) => (
              <label key={cat.name} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="checkbox"
                  checked={filters.categories.includes(cat.name)}
                  onChange={() => toggleCategory(cat.name)}
                />
                <span className="text-sm text-gray-600">
                  {cat.emoji} {cat.name}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Особенности */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-3">Особенности</h3>
          <div className="flex flex-wrap gap-2">
            {features.map((feat) => (
              <button
                key={feat}
                onClick={() => toggleFeature(feat)}
                className={`text-sm px-3 py-1.5 rounded-full border transition-colors ${
                  filters.features.includes(feat)
                    ? 'bg-primary-500 text-white border-primary-500'
                    : 'bg-white text-gray-600 border-gray-300 hover:border-primary-300'
                }`}
              >
                {feat}
              </button>
            ))}
          </div>
        </div>

        {/* Цена */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-3">Цена</h3>
          <div className="flex items-center gap-2">
            <input
              type="number"
              placeholder="От"
              className="input-field text-sm"
              value={filters.priceRange.min || ''}
              onChange={(e) =>
                onChange({
                  ...filters,
                  priceRange: { ...filters.priceRange, min: Number(e.target.value) || 0 },
                })
              }
            />
            <span className="text-gray-400">—</span>
            <input
              type="number"
              placeholder="До"
              className="input-field text-sm"
              value={filters.priceRange.max === 10000 ? '' : filters.priceRange.max}
              onChange={(e) =>
                onChange({
                  ...filters,
                  priceRange: { ...filters.priceRange, max: Number(e.target.value) || 10000 },
                })
              }
            />
          </div>
        </div>

        <button onClick={reset} className="text-sm text-primary-600 hover:text-primary-700">
          Сбросить фильтры
        </button>
      </div>
    </aside>
  );
}
