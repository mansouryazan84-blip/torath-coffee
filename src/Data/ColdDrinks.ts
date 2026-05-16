import { Product } from "@/components/product-card";
import img_carrot_juice_0 from "../assets/carrot juice.png";
import img_cocktail_1 from "../assets/cocktail.png";
import img_lemonade_juice_2 from "../assets/lemonade juice.png";
import img_pepsi_3 from "../assets/pepsi.png";
import img_water_4 from "../assets/water.png";

export const coldDrinksData: Product[] = [
  {
    id: "cd-1",
    en: "Carrot Juice",
    ar: "عصير جزر طازج",
    price: 4.5,
    categoryEn: "Cold Drinks",
    categoryAr: "المشروبات الباردة",
    image: img_carrot_juice_0,
    descriptionEn:
      "Freshly squeezed carrot juice packed with vitamins and natural sweetness — refreshing and nourishing.",
    descriptionAr: "عصير جزر طازج معصور يدوياً غني بالفيتامينات والحلاوة الطبيعية، منعش ومغذٍّ.",
    ingredientsEn: ["Fresh Carrots", "Ice", "Lemon (optional)"],
    ingredientsAr: ["جزر طازج", "ثلج", "ليمون (اختياري)"],
    rating: 4.3,
    isAvailable: true,
    calories: 95,
  },
  {
    id: "cd-2",
    en: "Cocktail",
    ar: "كوكتيل فواكه",
    price: 6.5,
    categoryEn: "Cold Drinks",
    categoryAr: "المشروبات الباردة",
    image: img_cocktail_1,
    descriptionEn:
      "A vibrant blend of seasonal fruits, served chilled with a splash of citrus for a tropical twist.",
    descriptionAr:
      "مزيج من الفواكه الموسمية المنعشة مع لمسة حمضيات، يُقدّم بارداً لإحساس استوائي رائع.",
    ingredientsEn: ["Mixed Fruits", "Citrus Juice", "Ice", "Sugar Syrup"],
    ingredientsAr: ["فواكه مشكلة", "عصير حمضيات", "ثلج", "شراب السكر"],
    rating: 4.6,
    isPopular: true,
    isAvailable: true,
    calories: 180,
  },
  {
    id: "cd-3",
    en: "Lemonade",
    ar: "عصير ليمون",
    price: 4,
    categoryEn: "Cold Drinks",
    categoryAr: "المشروبات الباردة",
    image: img_lemonade_juice_2,
    descriptionEn:
      "Classic freshly squeezed lemonade with the perfect balance of tart and sweet, served over crushed ice.",
    descriptionAr:
      "عصير ليمون طازج كلاسيكي بتوازن مثالي بين الحموضة والحلاوة، يُقدّم على الثلج المجروش.",
    ingredientsEn: ["Fresh Lemons", "Water", "Sugar", "Crushed Ice", "Mint"],
    ingredientsAr: ["ليمون طازج", "ماء", "سكر", "ثلج مجروش", "نعناع"],
    rating: 4.4,
    isAvailable: true,
    calories: 110,
  },
  {
    id: "cd-4",
    en: "Pepsi",
    ar: "بيبسي",
    price: 2,
    categoryEn: "Cold Drinks",
    categoryAr: "المشروبات الباردة",
    image: img_pepsi_3,
    descriptionEn: "Ice-cold Pepsi cola, the classic sparkling companion to any meal.",
    descriptionAr: "بيبسي كولا مثلج بارد، الرفيق الكلاسيكي الفوار لأي وجبة.",
    ingredientsEn: ["Pepsi Cola", "Ice"],
    ingredientsAr: ["بيبسي كولا", "ثلج"],
    rating: 4.0,
    isAvailable: true,
    calories: 150,
  },
  {
    id: "cd-5",
    en: "Water",
    ar: "مياه معدنية",
    price: 1,
    categoryEn: "Cold Drinks",
    categoryAr: "المشروبات الباردة",
    image: img_water_4,
    descriptionEn:
      "Pure chilled mineral water to keep you refreshed and hydrated throughout your visit.",
    descriptionAr: "مياه معدنية باردة نقية تبقيك منعشاً ورطب الحلق طوال زيارتك.",
    ingredientsEn: ["Mineral Water"],
    ingredientsAr: ["مياه معدنية"],
    isAvailable: true,
    calories: 0,
  },
];
