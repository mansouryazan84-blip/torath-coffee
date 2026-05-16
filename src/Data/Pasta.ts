import { Product } from "@/components/product-card";

export const pastaData: Product[] = [
  {
    id: "p-1",
    en: "Penne Arrabbiata",
    ar: "بيني أرابياتا",
    price: 12.0,
    categoryEn: "Pasta",
    categoryAr: "المعكرونة",
    descriptionEn: "Penne pasta in a spicy tomato sauce with garlic.",
    descriptionAr: "معكرونة بيني بصلصة الطماطم الحارة مع الثوم.",
    image:
      "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=600&h=400",
    isPopular: true,
    rating: 4.7,
    calories: 450,
  },
  {
    id: "p-2",
    en: "Fettuccine Alfredo",
    ar: "فيتوتشيني ألفريدو",
    price: 14.0,
    categoryEn: "Pasta",
    categoryAr: "المعكرونة",
    descriptionEn: "Fettuccine tossed in a rich, creamy parmesan sauce.",
    descriptionAr: "فيتوتشيني مع صلصة البارميزان الكريمية الغنية.",
    image:
      "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&q=80&w=600&h=400",
    isPopular: true,
    rating: 4.8,
    calories: 600,
  },
  {
    id: "p-3",
    en: "Spaghetti Bolognese",
    ar: "سباغيتي بولونيز",
    price: 13.5,
    categoryEn: "Pasta",
    categoryAr: "المعكرونة",
    descriptionEn: "Classic spaghetti served with a hearty meat sauce.",
    descriptionAr: "سباغيتي كلاسيكية تقدم مع صلصة لحم غنية.",
    image:
      "https://images.unsplash.com/photo-1626844131082-256783844137?auto=format&fit=crop&q=80&w=600&h=400",
    isAvailable: true,
    rating: 4.6,
    calories: 550,
  },
];
