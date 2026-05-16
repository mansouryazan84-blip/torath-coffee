import { Product } from "@/components/product-card";
import img_ChatGPT_Image_May_15_2026_02_13_14_AM_0 from "../assets/ChatGPT Image May 15, 2026, 02_13_14 AM.png";

export const snacksData: Product[] = [
  {
    id: "sn-1",
    en: "French Fries",
    ar: "بطاطس مقلية",
    price: 4.5,
    categoryEn: "Snacks",
    categoryAr: "وجبات خفيفة",
    descriptionEn: "Crispy golden french fries.",
    descriptionAr: "بطاطس مقلية ذهبية مقرمشة.",
    image: img_ChatGPT_Image_May_15_2026_02_13_14_AM_0,
    isPopular: true,
    rating: 4.5,
    calories: 380,
  },
  {
    id: "sn-2",
    en: "Nachos",
    ar: "ناتشوز",
    price: 6.5,
    categoryEn: "Snacks",
    categoryAr: "وجبات خفيفة",
    descriptionEn: "Tortilla chips loaded with melted cheese and jalapeños.",
    descriptionAr: "رقائق تورتيلا مغطاة بالجبن المذاب والهلابينو.",
    image:
      "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&q=80&w=600&h=400",
    isPopular: true,
    rating: 4.6,
    calories: 450,
  },
  {
    id: "sn-3",
    en: "Chicken Tenders",
    ar: "قطع دجاج مقرمشة",
    price: 8.0,
    categoryEn: "Snacks",
    categoryAr: "وجبات خفيفة",
    descriptionEn: "Crispy breaded chicken breast strips.",
    descriptionAr: "شرائح صدر دجاج مقرمشة ومغطاة بالبقسماط.",
    image:
      "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=600&h=400",
    isAvailable: true,
    rating: 4.8,
    calories: 420,
  },
];
