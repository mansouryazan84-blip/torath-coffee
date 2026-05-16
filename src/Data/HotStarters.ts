import { Product } from "@/components/product-card";
import img_kebbe_0 from "../assets/kebbe.png";

export const hotStartersData: Product[] = [
  {
    id: "hs-1",
    en: "Kebbe",
    ar: "كبة مقلية",
    price: 7,
    categoryEn: "Hot Starters",
    categoryAr: "المقبلات الساخنة",
    image: img_kebbe_0,
    descriptionEn:
      "Crispy golden-fried bulgur shells stuffed with seasoned ground meat, pine nuts, and warm heritage spices.",
    descriptionAr:
      "كبة مقلية بقشرة برغل مقرمشة محشوة باللحم المتبّل والصنوبر والبهارات التراثية العطرية.",
    ingredientsEn: [
      "Bulgur",
      "Ground Meat",
      "Pine Nuts",
      "Onion",
      "Allspice",
      "Cinnamon",
      "Cooking Oil",
    ],
    ingredientsAr: ["برغل", "لحم مفروم", "صنوبر", "بصل", "بهار حلو", "قرفة", "زيت للقلي"],
    rating: 4.8,
    isPopular: true,
    isAvailable: true,
    calories: 310,
  },
];
