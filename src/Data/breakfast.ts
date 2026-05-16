import { Product } from "@/components/product-card";
import img_kaake_0 from "../assets/kaake.png";
import img_manakeesh_1 from "../assets/manakeesh.png";
import img_labne_2 from "../assets/labne.png";

export const breakfastData: Product[] = [
  {
    id: "b-1",
    en: "Kaake",
    ar: "كعك سمسم",
    price: 5,
    categoryEn: "Breakfast",
    categoryAr: "الترويقة",
    image: img_kaake_0,
    descriptionEn:
      "Traditional Lebanese sesame-crusted bread, lightly crisp on the outside and soft inside — best enjoyed warm.",
    descriptionAr:
      "خبز لبناني تقليدي مغطى بالسمسم، مقرمش قليلاً من الخارج وطري من الداخل — أشهى ما يكون دافئاً.",
    ingredientsEn: ["Flour", "Sesame Seeds", "Yeast", "Olive Oil", "Salt"],
    ingredientsAr: ["دقيق", "بذور سمسم", "خميرة", "زيت زيتون", "ملح"],
    rating: 4.3,
    isNew: true,
    isAvailable: true,
    calories: 200,
  },

  {
    id: "b-2",
    en: "Manakeesh",
    ar: "مناقيش زعتر",
    price: 4.5,
    categoryEn: "Breakfast",
    categoryAr: "الترويقة",
    image: img_manakeesh_1,
    descriptionEn:
      "Freshly baked flatbread generously topped with za'atar and olive oil — a beloved Levantine breakfast staple.",
    descriptionAr:
      "خبز مسطح طازج مغطى بسخاء بالزعتر وزيت الزيتون — من أحب مأكولات الترويقة اللبنانية.",
    ingredientsEn: ["Flatbread Dough", "Za'atar", "Olive Oil", "Sesame Seeds"],
    ingredientsAr: ["عجينة خبز مسطح", "زعتر", "زيت زيتون", "بذور سمسم"],
    rating: 4.5,
    isPopular: true,
    isAvailable: true,
    calories: 260,
  },
  {
    id: "b-3",
    en: "Labneh",
    ar: "لبنة بالزيت",
    price: 4.5,
    categoryEn: "Breakfast",
    categoryAr: "الترويقة",
    image: img_labne_2,
    descriptionEn:
      "Thick strained yogurt with a tangy, creamy texture, topped with olive oil, dried mint, and a hint of chili flakes.",
    descriptionAr:
      "لبنة كثيفة ومصفّاة بطعم حامض وكريمي، تُزيّن بزيت الزيتون والنعناع المجفف ورشة فلفل.",
    ingredientsEn: ["Strained Yogurt", "Olive Oil", "Dried Mint", "Chili Flakes", "Salt"],
    ingredientsAr: ["لبن مصفّى", "زيت زيتون", "نعناع مجفف", "فلفل أحمر", "ملح"],
    rating: 4.5,
    isAvailable: true,
    calories: 140,
  },
];
