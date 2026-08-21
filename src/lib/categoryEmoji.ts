export interface CategoryStyle {
  emoji: string
  bg: string
}

export const categoryStyles: Record<string, CategoryStyle> = {
  'Крупы': { emoji: '🌾', bg: 'from-amber-50 to-orange-50' },
  'Снеки': { emoji: '🥜', bg: 'from-orange-50 to-red-50' },
  'Спортивное питание': { emoji: '💪', bg: 'from-blue-50 to-cyan-50' },
  'Чай и кофе': { emoji: '🍵', bg: 'from-emerald-50 to-teal-50' },
  'БАДы': { emoji: '💊', bg: 'from-purple-50 to-violet-50' },
}

export function getCategoryStyle(category: string): CategoryStyle {
  return categoryStyles[category] ?? { emoji: '📦', bg: 'from-gray-50 to-gray-100' }
}