import { Product } from "@/components/product-card";
import img_homos_0 from "../assets/homos.png";
import img_kebbe_naye_1 from "../assets/kebbe naye.png";

export const coldStartersData: Product[] = [
  {
    id: "cs-1",
    en: "Hummus",
    ar: "حمص بالطحينة",
    price: 5,
    categoryEn: "Cold Starters",
    categoryAr: "المقبلات الباردة",
    image: img_homos_0,
    descriptionEn:
      "Silky smooth hummus made from slow-cooked chickpeas, blended with tahini, lemon, and garlic — drizzled with olive oil.",
    descriptionAr:
      "حمص ناعم كالحرير من الحمص المطبوخ ببطء مع الطحينة والليمون والثوم، يُرش بزيت الزيتون.",
    ingredientsEn: ["Chickpeas", "Tahini", "Lemon Juice", "Garlic", "Olive Oil", "Salt"],
    ingredientsAr: ["حمص", "طحينة", "عصير ليمون", "ثوم", "زيت زيتون", "ملح"],
    rating: 4.8,
    isPopular: true,
    isAvailable: true,
    calories: 170,
  },

  {
    id: "cs-2",
    en: "Kebbe Naye",
    ar: "كبة نية",
    price: 8,
    categoryEn: "Cold Starters",
    categoryAr: "المقبلات الباردة",
    image: img_kebbe_naye_1,
    descriptionEn:
      "Traditional raw Lebanese kibbeh made from fine bulgur, fresh ground meat, and aromatic spices — a heritage delicacy.",
    descriptionAr:
      "كبة نية لبنانية تقليدية من البرغل الناعم واللحم المفروم الطازج والبهارات العطرية — طبق تراثي أصيل.",
    ingredientsEn: [
      "Fine Bulgur",
      "Fresh Ground Meat",
      "Onion",
      "Allspice",
      "Cinnamon",
      "Olive Oil",
    ],
    ingredientsAr: ["برغل ناعم", "لحم مفروم طازج", "بصل", "بهار حلو", "قرفة", "زيت زيتون"],
    rating: 4.6,
    isPopular: true,
    isAvailable: true,
    calories: 220,
  },
];
