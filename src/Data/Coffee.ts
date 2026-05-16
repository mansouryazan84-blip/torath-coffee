import { Product } from "@/components/product-card";
import img_frappucino_0 from "../assets/frappucino.png";
import img_iced_moka_1 from "../assets/iced moka.png";
import img_cofee_2 from "../assets/cofee.png";

export const coffeeData: Product[] = [
  {
    id: "coffee-1",
    en: "Frappuccino",
    ar: "فرابتشينو",
    price: 6,
    categoryEn: "Coffee",
    categoryAr: "القهوة",
    image: img_frappucino_0,
    descriptionEn:
      "Blended iced coffee with rich espresso, creamy milk, and a swirl of whipped cream on top.",
    descriptionAr: "قهوة مثلجة ممزوجة مع إسبريسو غني وحليب كريمي وكريمة مخفوقة.",
    ingredientsEn: ["Espresso", "Milk", "Ice", "Whipped Cream", "Sugar Syrup"],
    ingredientsAr: ["إسبريسو", "حليب", "ثلج", "كريمة مخفوقة", "شراب السكر"],
    rating: 4.7,
    isPopular: true,
    isAvailable: true,
    calories: 290,
  },
  {
    id: "coffee-2",
    en: "Iced Mocha",
    ar: "موكا مثلج",
    price: 5.5,
    categoryEn: "Coffee",
    categoryAr: "القهوة",
    image: img_iced_moka_1,
    descriptionEn:
      "Bold espresso meets rich chocolate sauce over ice, finished with cold milk for a silky smooth sip.",
    descriptionAr: "إسبريسو قوي مع صلصة شوكولاتة غنية على الثلج ومكمّل بالحليب البارد.",
    ingredientsEn: ["Espresso", "Chocolate Sauce", "Cold Milk", "Ice"],
    ingredientsAr: ["إسبريسو", "صلصة شوكولاتة", "حليب بارد", "ثلج"],
    rating: 4.5,
    isAvailable: true,
    calories: 240,
  },
  {
    id: "coffee-3",
    en: "Arabic Coffee",
    ar: "قهوة عربية",
    price: 5.5,
    categoryEn: "Coffee",
    categoryAr: "القهوة",
    image: img_cofee_2,
    descriptionEn:
      "Authentic Arabic coffee brewed slowly to deliver a rich flavor and warm aroma inspired by heritage and hospitality. A perfectly balanced blend of carefully roasted coffee with a bold taste and a smooth finish in every sip.",
    descriptionAr:
      "قهوة عربية أصيلة تُحضَّر على مهل لتمنحك نكهة غنية ورائحة دافئة مستوحاة من التراث والضيافة. مزيج متوازن من البن المحمّص بعناية مع طعم قوي ولمسة ناعمة تدوم في كل رشفة.",
    ingredientsEn: ["Arabic Coffee", "Water", "Sugar"],
    ingredientsAr: ["قهوة عربية", "ماء", "سكر"],
    rating: 4.8,
    isAvailable: true,
    calories: 15,
  },
];
