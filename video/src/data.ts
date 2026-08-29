/** Only facts copied from src/data/products.ts. GF mark = certifications includes «без глютена». */

export const featured = {
  id: "3",
  name: "Протеин сывороточный",
  weight: "900 г",
  price: 2490,
  category: "Спортивное питание",
  emoji: "💪",
  ingredients: "Изолят сывороточного протеина, какао-порошок, стевия",
  nutrition: {protein: 27.0, fat: 1.5, carbs: 2.0, calories: 130},
  allergens: [] as string[],
  certifications: ["organic", "без глютена", "без лактозы"],
  glutenFree: true,
  allergen: undefined as string | undefined,
  shelfLife: "18 месяцев",
  storage: "при температуре до +25°C",
};

export const glutenFreeCatalog = [
  featured,
  {
    id: "6",
    name: "Коллаген пептиды",
    price: 1890,
    weight: "300 г",
    emoji: "💊",
    glutenFree: true,
    allergen: undefined as string | undefined,
    certifications: ["без ГМО", "без глютена"],
  },
];

export const otherCatalog = [
  {id: "2", name: "Мюсли с ягодами", price: 380, weight: "350 г", emoji: "🫐", glutenFree: false, allergen: "глютен"},
  {id: "8", name: "Овсяное молоко", price: 180, weight: "1 л", emoji: "🥛", glutenFree: false, allergen: "глютен"},
];

export const noisyShelf = [
  {name: "Мюсли с ягодами", emoji: "🫐", mark: "аллерген: глютен"},
  {name: "Овсяное молоко", emoji: "🥛", mark: "аллерген: глютен"},
  {name: "Миндальная паста", emoji: "🥜", mark: "аллерген: орехи"},
  {name: "Органическая гречка", emoji: "🌾", mark: "organic"},
];
