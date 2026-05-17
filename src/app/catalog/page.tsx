'use client'

import { useState, useMemo } from 'react'
import { Filter } from 'lucide-react'
import ProductCard from '@/components/ProductCard'
import FilterSidebar from '@/components/FilterSidebar'
import { products } from '@/data/products'
import { ProductCategory, FilterState } from '@/types'
import { PRODUCT_CATEGORIES } from '@/types'

export default function CatalogPage() {
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [selectedCategories, setSelectedCategories] = useState<ProductCategory[]>([])
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000])
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'price-desc' | 'new'>('popular')

  const filteredProducts = useMemo(() => {
    let result = [...products]

    // Фильтр по категориям
    if (selectedCategories.length > 0) {
      result = result.filter((product) =>
        selectedCategories.includes(product.category)
      )
    }

    // Фильтр по особенностям
    if (selectedFeatures.length > 0) {
      result = result.filter((product) =>
        selectedFeatures.every((feature) =>
          product.certifications.includes(feature)
        )
      )
    }

    // Фильтр по цене
    result = result.filter(
      (product) => product.price >= priceRange[0] && product.price <= priceRange[1]
    )

    // Сортировка
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'new':
        result.sort((a, b) => parseInt(b.id) - parseInt(a.id))
        break
      case 'popular':
      default:
        result.sort((a, b) => b.reviewsCount - a.reviewsCount)
        break
    }

    return result
  }, [selectedCategories, selectedFeatures, priceRange, sortBy])

  const handleCategoryChange = (category: ProductCategory) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    )
  }

  const handleFeatureChange = (feature: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(feature)
        ? prev.filter((f) => f !== feature)
        : [...prev, feature]
    )
  }

  const handleReset = () => {
    setSelectedCategories([])
    setSelectedFeatures([])
    setPriceRange([0, 5000])
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Заголовок */}
      <div className="bg-white border-b border-gray-100 py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold">Каталог товаров</h1>
          <p className="text-gray-600 mt-2">
            Найдено товаров: {filteredProducts.length}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Сайдбар фильтров */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="sticky top-24">
              <button
                onClick={() => setIsFilterOpen(true)}
                className="lg:hidden w-full mb-4 py-3 bg-primary-500 text-white rounded-lg font-semibold flex items-center justify-center"
              >
                <Filter className="w-5 h-5 mr-2" />
                Фильтры
              </button>

              <div className="hidden lg:block bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="font-semibold mb-6">Фильтры</h2>

                {/* Категории */}
                <div className="mb-6">
                  <h3 className="font-medium mb-3">Категория</h3>
                  <div className="space-y-2">
                    {Object.entries(PRODUCT_CATEGORIES).map(([key, label]) => (
                      <label key={key} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(key as ProductCategory)}
                          onChange={() => handleCategoryChange(key as ProductCategory)}
                          className="rounded border-gray-300 text-primary-500 focus:ring-primary-500"
                        />
                        <span className="text-sm">{label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Особенности */}
                <div className="mb-6">
                  <h3 className="font-medium mb-3">Особенности</h3>
                  <div className="flex flex-wrap gap-2">
                    {['vegan', 'gluten-free', 'organic', 'no-gmo'].map((feature) => (
                      <button
                        key={feature}
                        onClick={() => handleFeatureChange(feature)}
                        className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                          selectedFeatures.includes(feature)
                            ? 'bg-primary-500 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {feature === 'vegan' && 'Веган'}
                        {feature === 'gluten-free' && 'Без глютена'}
                        {feature === 'organic' && 'Organic'}
                        {feature === 'no-gmo' && 'Без ГМО'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Цена */}
                <div className="mb-6">
                  <h3 className="font-medium mb-3">Цена</h3>
                  <div className="flex items-center space-x-2">
                    <input
                      type="number"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      placeholder="От"
                    />
                    <span>-</span>
                    <input
                      type="number"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      placeholder="До"
                    />
                  </div>
                </div>

                {/* Сброс */}
                <button
                  onClick={handleReset}
                  className="w-full py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition-colors"
                >
                  Сбросить фильтры
                </button>
              </div>
            </div>
          </aside>

          {/* Список товаров */}
          <main className="flex-1">
            {/* Сортировка */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Сортировать:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="popular">По популярности</option>
                  <option value="price-asc">Сначала дешевле</option>
                  <option value="price-desc">Сначала дороже</option>
                  <option value="new">Новинки</option>
                </select>
              </div>
            </div>

            {/* Сетка товаров */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
                <p className="text-gray-600 text-lg">
                  Товары не найдены
                </p>
                <p className="text-gray-500 mt-2">
                  Попробуйте изменить параметры фильтрации
                </p>
                <button
                  onClick={handleReset}
                  className="mt-4 px-6 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
                >
                  Сбросить фильтры
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Мобильный фильтр */}
      <FilterSidebar
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        selectedCategories={selectedCategories}
        onCategoryChange={handleCategoryChange}
        selectedFeatures={selectedFeatures}
        onFeatureChange={handleFeatureChange}
        priceRange={priceRange}
        onPriceRangeChange={setPriceRange}
        onReset={handleReset}
      />
    </div>
  )
}
