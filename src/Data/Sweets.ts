import { Product } from "@/components/product-card";

export const sweetsData: Product[] = [
  {
    id: "sw-1",
    en: "Knafeh",
    ar: "كنافة",
    price: 7,
    categoryEn: "Sweets",
    categoryAr: "الحلويات",
    descriptionEn:
      "Warm shredded pastry soaked in sweet sugar syrup, layered with creamy akkawi cheese — a Levantine classic.",
    descriptionAr:
      "كنافة دافئة من العجين المبشور المنقوع بالقطر، محشوة بجبنة عكاوي كريمية — كلاسيكية شامية أصيلة.",
    ingredientsEn: [
      "Shredded Pastry",
      "Akkawi Cheese",
      "Sugar Syrup",
      "Orange Blossom Water",
      "Pistachios",
    ],
    ingredientsAr: ["عجين كنافة", "جبنة عكاوي", "قطر", "ماء زهر", "فستق حلبي"],
    rating: 4.9,
    isPopular: true,
    isAvailable: true,
    calories: 420,
  },
  {
    id: "sw-2",
    en: "Baklava",
    ar: "بقلاوة",
    price: 6,
    categoryEn: "Sweets",
    categoryAr: "الحلويات",
    descriptionEn:
      "Delicate layers of crisp filo pastry filled with crushed pistachios and walnuts, drenched in rose-scented syrup.",
    descriptionAr: "طبقات رقيقة من الفيلو المقرمش محشوة بالفستق والجوز المجروش، غارقة بشراب الورد.",
    ingredientsEn: ["Filo Pastry", "Pistachios", "Walnuts", "Butter", "Sugar Syrup", "Rose Water"],
    ingredientsAr: ["عجينة فيلو", "فستق حلبي", "جوز", "سمن", "قطر", "ماء ورد"],
    rating: 4.7,
    isPopular: true,
    isAvailable: true,
    calories: 380,
  },
  {
    id: "sw-3",
    en: "Maamoul",
    ar: "معمول",
    price: 4,
    categoryEn: "Sweets",
    categoryAr: "الحلويات",
    descriptionEn:
      "Buttery semolina cookies filled with date paste or pistachio, lightly dusted with powdered sugar.",
    descriptionAr: "كعك سميد زبداني محشو بمعجون التمر أو الفستق، مرشوش بسكر ناعم.",
    ingredientsEn: ["Semolina", "Butter", "Date Paste", "Rose Water", "Powdered Sugar"],
    ingredientsAr: ["سميد", "سمن", "معجون تمر", "ماء ورد", "سكر ناعم"],
    rating: 4.5,
    isNew: true,
    isAvailable: true,
    calories: 210,
  },
];
