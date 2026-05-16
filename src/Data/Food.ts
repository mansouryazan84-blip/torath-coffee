import { Product } from "@/components/product-card";
import img_pizza_0 from "../assets/pizza.png";
import img_pasta_1 from "../assets/pasta.png";
import img_hamburger_2 from "../assets/hamburger.png";
import img_kafta_3 from "../assets/kafta.png";
import img_crispy_4 from "../assets/crispy.png";
import img_nagets_5 from "../assets/nagets.png";
import img_fries_6 from "../assets/fries.png";

export const foodData: Product[] = [
  {
    id: "f-1",
    en: "Pizza",
    ar: "بيتزا",
    price: 10,
    categoryEn: "Food",
    categoryAr: "المأكولات",
    image: img_pizza_0,
    descriptionEn:
      "Hand-stretched pizza with rich tomato sauce, melted mozzarella, and fresh toppings on a golden crispy crust.",
    descriptionAr:
      "بيتزا يدوية الشكل بصلصة طماطم غنية وموتزاريلا ذائبة وإضافات طازجة على قاعدة مقرمشة.",
    ingredientsEn: ["Pizza Dough", "Tomato Sauce", "Mozzarella", "Olive Oil", "Mixed Toppings"],
    ingredientsAr: ["عجينة بيتزا", "صلصة طماطم", "موتزاريلا", "زيت زيتون", "إضافات مشكلة"],
    rating: 4.6,
    isPopular: true,
    isAvailable: true,
    calories: 480,
  },
  {
    id: "f-2",
    en: "Pasta",
    ar: "معكرونة",
    price: 9,
    categoryEn: "Food",
    categoryAr: "المأكولات",
    image: img_pasta_1,
    descriptionEn:
      "Al dente pasta tossed in your choice of rich tomato or creamy sauce, garnished with fresh herbs and parmesan.",
    descriptionAr:
      "معكرونة مطبوخة بشكل مثالي مع صلصة طماطم غنية أو كريمية، مزيّنة بالأعشاب الطازجة والبارميزان.",
    ingredientsEn: ["Pasta", "Tomato Sauce", "Parmesan", "Fresh Basil", "Garlic", "Olive Oil"],
    ingredientsAr: ["معكرونة", "صلصة طماطم", "جبن بارميزان", "ريحان طازج", "ثوم", "زيت زيتون"],
    rating: 4.4,
    isAvailable: true,
    calories: 420,
  },
  {
    id: "f-3",
    en: "Hamburger",
    ar: "برجر",
    price: 8.5,
    categoryEn: "Food",
    categoryAr: "المأكولات",
    image: img_hamburger_2,
    descriptionEn:
      "Juicy grilled beef patty stacked with lettuce, tomato, pickles, and our signature sauce in a toasted bun.",
    descriptionAr: "برغر لحم بقري عصيري مشوي مع خس وطماطم ومخلل وصلصتنا الخاصة في خبزة محمصة.",
    ingredientsEn: [
      "Beef Patty",
      "Brioche Bun",
      "Lettuce",
      "Tomato",
      "Pickles",
      "Signature Sauce",
      "Cheese",
    ],
    ingredientsAr: ["برغر لحم", "خبز بريوش", "خس", "طماطم", "مخلل", "صلصة خاصة", "جبنة"],
    rating: 4.7,
    isPopular: true,
    isAvailable: true,
    calories: 560,
  },

  {
    id: "f-4",
    en: "Kafta",
    ar: "كفتة مشوية",
    price: 12,
    categoryEn: "Food",
    categoryAr: "المأكولات",
    image: img_kafta_3,
    descriptionEn:
      "Grilled spiced minced meat skewers blended with parsley and onion, charred to perfection over open flame.",
    descriptionAr:
      "أسياخ لحم مفروم متبّل بالبقدونس والبصل، مشوية على نار مفتوحة حتى النضج المثالي.",
    ingredientsEn: [
      "Ground Beef & Lamb",
      "Parsley",
      "Onion",
      "Allspice",
      "Cinnamon",
      "Salt",
      "Pepper",
    ],
    ingredientsAr: ["لحم بقر وضأن مفروم", "بقدونس", "بصل", "بهار حلو", "قرفة", "ملح", "فلفل"],
    rating: 4.9,
    isPopular: true,
    isAvailable: true,
    calories: 380,
  },
  {
    id: "f-5",
    en: "Crispy Chicken",
    ar: "دجاج كرسبي",
    price: 8,
    categoryEn: "Food",
    categoryAr: "المأكولات",
    image: img_crispy_4,
    descriptionEn:
      "Golden-fried crispy chicken with a crunchy seasoned coating, juicy on the inside and irresistibly crunchy outside.",
    descriptionAr: "دجاج مقلي ذهبي بقشرة مقرمشة ومتبّلة، طري من الداخل ولا يقاوم من الخارج.",
    ingredientsEn: ["Chicken", "Seasoned Flour Coating", "Spice Mix", "Cooking Oil"],
    ingredientsAr: ["دجاج", "طحين متبّل", "خلطة بهارات", "زيت للقلي"],
    rating: 4.6,
    isNew: true,
    isAvailable: true,
    calories: 490,
  },
  {
    id: "f-6",
    en: "Nuggets",
    ar: "ناجتس دجاج",
    price: 7,
    categoryEn: "Food",
    categoryAr: "المأكولات",
    image: img_nagets_5,
    descriptionEn:
      "Bite-sized chicken pieces with a light crispy breadcrumb crust, served with your choice of dipping sauce.",
    descriptionAr:
      "قطع دجاج صغيرة بقشرة خفيفة مقرمشة من فتات الخبز، تُقدّم مع صلصة التغميس المفضلة.",
    ingredientsEn: ["Chicken Breast", "Breadcrumbs", "Egg", "Seasoning", "Dipping Sauce"],
    ingredientsAr: ["صدر دجاج", "فتات الخبز", "بيض", "تتبيلة", "صلصة تغميس"],
    rating: 4.3,
    isAvailable: true,
    calories: 350,
  },
  {
    id: "f-7",
    en: "French Fries",
    ar: "بطاطس مقلية",
    price: 4,
    categoryEn: "Food",
    categoryAr: "المأكولات",
    image: img_fries_6,
    descriptionEn:
      "Classic golden shoestring fries, double-fried for extra crunch and seasoned lightly with sea salt.",
    descriptionAr:
      "بطاطس ذهبية كلاسيكية رفيعة، مقلية مرتين للحصول على مقرمشة فائقة ومتبّلة بملح البحر.",
    ingredientsEn: ["Potatoes", "Sea Salt", "Cooking Oil"],
    ingredientsAr: ["بطاطس", "ملح بحر", "زيت للقلي"],
    rating: 4.4,
    isAvailable: true,
    calories: 320,
  },
];
