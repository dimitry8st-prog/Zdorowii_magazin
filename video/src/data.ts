/** Only facts from src/data/products.ts. GF mark = certifications includes «без глютена». */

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
  shelfLife: "18 месяцев",
  storage: "при температуре до +25°C",
  rating: 4.9,
  reviewCount: 234,
};

export const glutenFreeCatalog = [
  featured,
  {
    name: "Коллаген пептиды",
    price: 1890,
    weight: "300 г",
    emoji: "💊",
    glutenFree: true,
    certifications: ["без ГМО", "без глютена"],
  },
];

export const otherCatalog = [
  {name: "Мюсли с ягодами", price: 380, emoji: "🫐", glutenFree: false, allergen: "глютен"},
  {name: "Овсяное молоко", price: 180, emoji: "🥛", glutenFree: false, allergen: "глютен"},
];

export const promo = {
  code: "HEALTHY15",
  label: "Скидка 15%",
  firstOrder: "Скидка 15% на первый заказ",
};

export const noiseLabels = [
  "пшеничная мука",
  "солод",
  "глютен?",
  "ячмень",
  "овсяные хлопья",
  "E1400",
  "модифицированный крахмал",
  "следы пшеницы",
];
