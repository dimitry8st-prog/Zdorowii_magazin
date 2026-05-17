'use client'

import { ProductCategory } from '@/types'
import { PRODUCT_CATEGORIES, features, FEATURE_LABELS } from '@/types'
import { X } from 'lucide-react'

interface FilterSidebarProps {
  isOpen: boolean
  onClose: () => void
  selectedCategories: ProductCategory[]
  onCategoryChange: (category: ProductCategory) => void
  selectedFeatures: string[]
  onFeatureChange: (feature: string) => void
  priceRange: [number, number]
  onPriceRangeChange: (range: [number, number]) => void
  onReset: () => void
}

export default function FilterSidebar({
  isOpen,
  onClose,
  selectedCategories,
  onCategoryChange,
  selectedFeatures,
  onFeatureChange,
  priceRange,
  onPriceRangeChange,
  onReset,
}: FilterSidebarProps) {
  if (!isOpen) return null

  return (
    <>
      {/* Затемнение фона для мобильных */}
      <div
        className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        onClick={onClose}
      />

      {/* Сайдбар */}
      <div className="fixed top-0 left-0 h-full w-80 bg-white z-50 overflow-y-auto lg:static lg:h-auto lg:w-full lg:z-0">
        <div className="p-6">
          {/* Заголовок */}
          <div className="flex items-center justify-between mb-6 lg:hidden">
            <h2 className="text-xl font-bold">Фильтры</h2>
            <button onClick={onClose} className="p-2">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Сброс фильтров */}
          <button
            onClick={onReset}
            className="w-full mb-6 py-2 px-4 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition-colors"
          >
            Сбросить все фильтры
          </button>

          {/* Категории */}
          <div className="mb-8">
            <h3 className="font-semibold mb-4">Категория</h3>
            <div className="space-y-2">
              {Object.entries(PRODUCT_CATEGORIES).map(([key, label]) => (
                <label
                  key={key}
                  className="flex items-center space-x-2 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(key as ProductCategory)}
                    onChange={() => onCategoryChange(key as ProductCategory)}
                    className="rounded border-gray-300 text-primary-500 focus:ring-primary-500"
                  />
                  <span className="text-sm">{label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Особенности */}
          <div className="mb-8">
            <h3 className="font-semibold mb-4">Особенности</h3>
            <div className="flex flex-wrap gap-2">
              {features.map((feature) => (
                <button
                  key={feature.key}
                  onClick={() => onFeatureChange(feature.key)}
                  className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                    selectedFeatures.includes(feature.key)
                      ? 'bg-primary-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {feature.label}
                </button>
              ))}
            </div>
          </div>

          {/* Цена */}
          <div className="mb-6">
            <h3 className="font-semibold mb-4">Цена</h3>
            <div className="flex items-center space-x-4">
              <div className="flex-1">
                <label className="text-xs text-gray-500 block mb-1">От</label>
                <input
                  type="number"
                  value={priceRange[0]}
                  onChange={(e) =>
                    onPriceRangeChange([Number(e.target.value), priceRange[1]])
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="0"
                />
              </div>
              <span className="text-gray-400">-</span>
              <div className="flex-1">
                <label className="text-xs text-gray-500 block mb-1">До</label>
                <input
                  type="number"
                  value={priceRange[1]}
                  onChange={(e) =>
                    onPriceRangeChange([priceRange[0], Number(e.target.value)])
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="5000"
                />
              </div>
            </div>
          </div>

          {/* Применить (мобильная версия) */}
          <button
            onClick={onClose}
            className="w-full lg:hidden mt-6 py-3 bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-600 transition-colors"
          >
            Применить
          </button>
        </div>
      </div>
    </>
  )
}
