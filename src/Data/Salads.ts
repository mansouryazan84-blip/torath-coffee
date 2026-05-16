import { Product } from "@/components/product-card";
import img_fatoush_0 from "../assets/fatoush.png";
import img_salad_1 from "../assets/salad.png";
import img_taboule_2 from "../assets/taboule.png";

export const saladsData: Product[] = [
  {
    id: "s-1",
    en: "Fattoush",
    ar: "فتوش",
    price: 6.5,
    categoryEn: "Salads",
    categoryAr: "السلطات",
    image: img_fatoush_0,
    descriptionEn:
      "Vibrant Levantine salad with crispy toasted pita chips, fresh vegetables, and sumac-lemon dressing.",
    descriptionAr: "سلطة مع رقائق خبز محمص مقرمش وخضار طازجة وتتبيلة سماق وليمون.",
    ingredientsEn: [
      "Romaine Lettuce",
      "Tomatoes",
      "Cucumber",
      "Radish",
      "Toasted Pita",
      "Sumac",
      "Lemon Dressing",
      "Purslane",
    ],
    ingredientsAr: [
      "خس روماني",
      "طماطم",
      "خيار",
      "فجل",
      "خبز محمص",
      "سماق",
      "تتبيلة ليمون",
      "بقلة",
    ],
    rating: 4.6,
    isPopular: true,
    isAvailable: true,
    calories: 160,
  },
  {
    id: "s-2",
    en: "Green Salad",
    ar: "سلطة خضراء",
    price: 5,
    categoryEn: "Salads",
    categoryAr: "السلطات",
    image: img_salad_1,
    descriptionEn:
      "A crisp medley of garden-fresh greens, cucumber, and cherry tomatoes tossed in a light olive oil vinaigrette.",
    descriptionAr:
      "مزيج منعش من الخضار الطازجة والخيار وطماطم الكرز مع تتبيلة خل وزيت زيتون خفيفة.",
    ingredientsEn: [
      "Mixed Greens",
      "Cucumber",
      "Cherry Tomatoes",
      "Olive Oil",
      "Lemon Juice",
      "Salt",
    ],
    ingredientsAr: ["خضار مشكلة", "خيار", "طماطم كرز", "زيت زيتون", "عصير ليمون", "ملح"],
    rating: 4.2,
    isAvailable: true,
    calories: 110,
  },
  {
    id: "s-3",
    en: "Tabbouleh",
    ar: "تبولة",
    price: 6,
    categoryEn: "Salads",
    categoryAr: "السلطات",
    image: img_taboule_2,
    descriptionEn:
      "Finely chopped fresh parsley, ripe tomatoes, and bulgur tossed in lemon juice and olive oil — bright and herbaceous.",
    descriptionAr:
      "بقدونس طازج مفروم ناعم مع طماطم ناضجة وبرغل، يُتبّل بعصير الليمون وزيت الزيتون.",
    ingredientsEn: [
      "Fresh Parsley",
      "Tomatoes",
      "Fine Bulgur",
      "Lemon Juice",
      "Olive Oil",
      "Mint",
      "Salt",
    ],
    ingredientsAr: ["بقدونس طازج", "طماطم", "برغل ناعم", "عصير ليمون", "زيت زيتون", "نعناع", "ملح"],
    rating: 4.7,
    isNew: true,
    isAvailable: true,
    calories: 130,
  },
];
