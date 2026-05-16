const fs = require("fs");
const path = require("path");

const dataDir = path.join(__dirname, "src", "Data");

const templates = {
  Coffee: {
    exportName: "coffeeData",
    categoryEn: "Coffee",
    categoryAr: "القهوة",
    items: [
      {
        id: "coffee-1",
        en: "Frappuccino",
        ar: "فرابتشينو",
        price: 6.0,
        image: "/src/assets/frappucino.png",
      },
      {
        id: "coffee-2",
        en: "Iced Mocha",
        ar: "موكا مثلج",
        price: 5.5,
        image: "/src/assets/iced moka.png",
      },
    ],
  },
  ColdDrinks: {
    exportName: "coldDrinksData",
    categoryEn: "Cold Drinks",
    categoryAr: "المشروبات الباردة",
    items: [
      {
        id: "cd-1",
        en: "Carrot Juice",
        ar: "عصير جزر طازج",
        price: 4.5,
        image: "/src/assets/carrot juice.png",
      },
      { id: "cd-2", en: "Cocktail", ar: "كوكتيل", price: 6.5, image: "/src/assets/cocktail.png" },
      {
        id: "cd-3",
        en: "Lemonade",
        ar: "عصير ليمون",
        price: 4.0,
        image: "/src/assets/lemonade juice.png",
      },
      { id: "cd-4", en: "Pepsi", ar: "بيبسي", price: 2.0, image: "/src/assets/pepsi.png" },
      { id: "cd-5", en: "Water", ar: "مياه معدنية", price: 1.0, image: "/src/assets/water.png" },
    ],
  },
  ColdStarters: {
    exportName: "coldStartersData",
    categoryEn: "Cold Starters",
    categoryAr: "المقبلات الباردة",
    items: [
      { id: "cs-1", en: "Hummus", ar: "حمص", price: 5.0, image: "/src/assets/homos.png" },
      { id: "cs-2", en: "Labneh", ar: "لبنة", price: 4.5, image: "/src/assets/labne.png" },
      {
        id: "cs-3",
        en: "Kebbe Naye",
        ar: "كبة نية",
        price: 8.0,
        image: "/src/assets/kebbe naye.png",
      },
      { id: "cs-4", en: "Tabbouleh", ar: "تبولة", price: 6.0, image: "/src/assets/taboule.png" },
    ],
  },
  Food: {
    exportName: "foodData",
    categoryEn: "Food",
    categoryAr: "الطعام",
    items: [
      { id: "f-1", en: "Pizza", ar: "بيتزا", price: 10.0, image: "/src/assets/pizza.png" },
      { id: "f-2", en: "Pasta", ar: "معكرونة", price: 9.0, image: "/src/assets/pasta.png" },
      { id: "f-3", en: "Hamburger", ar: "برجر", price: 8.5, image: "/src/assets/hamburger.png" },
      { id: "f-4", en: "Kaake", ar: "كعكة", price: 5.0, image: "/src/assets/kaake.png" },
      { id: "f-5", en: "Manakeesh", ar: "مناقيش", price: 4.5, image: "/src/assets/manakeesh.png" },
      { id: "f-6", en: "Kafta", ar: "كفتة", price: 12.0, image: "/src/assets/kafta.png" },
      { id: "f-7", en: "Crispy", ar: "دجاج كرسبي", price: 8.0, image: "/src/assets/crispy.png" },
      { id: "f-8", en: "Nuggets", ar: "ناجتس", price: 7.0, image: "/src/assets/nagets.png" },
      {
        id: "f-9",
        en: "French Fries",
        ar: "بطاطس مقلية",
        price: 4.0,
        image: "/src/assets/fries.png",
      },
      { id: "f-10", en: "Nachos", ar: "رقائق ناتشوز", price: 5.5, image: "/src/assets/رقائق.png" },
    ],
  },
  Games: {
    exportName: "gamesData",
    categoryEn: "Games",
    categoryAr: "الألعاب",
    items: [
      { id: "g-1", en: "Dominoes", ar: "دومينو", price: 5.0, image: "/src/assets/domino.png" },
      { id: "g-2", en: "Chess", ar: "شطرنج", price: 5.0, image: "/src/assets/شطرنج.png" },
      {
        id: "g-3",
        en: "Playing Cards",
        ar: "ورق لعب",
        price: 3.0,
        image: "/src/assets/ورق اللعب.png",
      },
    ],
  },
  HotStarters: {
    exportName: "hotStartersData",
    categoryEn: "Hot Starters",
    categoryAr: "المقبلات الساخنة",
    items: [
      { id: "hs-1", en: "Kebbe", ar: "كبة مقلية", price: 7.0, image: "/src/assets/kebbe.png" },
    ],
  },
  Salads: {
    exportName: "saladsData",
    categoryEn: "Salads",
    categoryAr: "السلطات",
    items: [
      { id: "s-1", en: "Fattoush", ar: "فتوش", price: 6.5, image: "/src/assets/fatoush.png" },
      { id: "s-2", en: "Salad", ar: "سلطة خضراء", price: 5.0, image: "/src/assets/salad.png" },
    ],
  },
  Shisha: {
    exportName: "shishaData",
    categoryEn: "Shisha",
    categoryAr: "الشيشة",
    items: [],
  },
  Sweets: {
    exportName: "sweetsData",
    categoryEn: "Sweets",
    categoryAr: "الحلويات",
    items: [],
  },
};

for (const [filename, data] of Object.entries(templates)) {
  const content = `import { Product } from "@/components/product-card";

export const ${data.exportName}: Product[] = [
${data.items
  .map(
    (item) => `  {
    id: "${item.id}",
    en: "${item.en}",
    ar: "${item.ar}",
    price: ${item.price},
    categoryEn: "${data.categoryEn}",
    categoryAr: "${data.categoryAr}",
    image: "${item.image}",
    descriptionEn: "Delicious ${item.en}",
    descriptionAr: "${item.ar} لذيذ",
  }`,
  )
  .join(",\n")}
];
`;
  fs.writeFileSync(path.join(dataDir, `${filename}.ts`), content);
}

// Remove obsolete ones
try {
  fs.unlinkSync(path.join(dataDir, "Pasta.ts"));
} catch (e) {}
try {
  fs.unlinkSync(path.join(dataDir, "Snacks.ts"));
} catch (e) {}

// Write index.ts
const indexContent = `import { Product } from "@/components/product-card";
import { coffeeData } from "./Coffee";
import { coldDrinksData } from "./ColdDrinks";
import { coldStartersData } from "./ColdStarters";
import { gamesData } from "./Games";
import { hotStartersData } from "./HotStarters";
import { foodData } from "./Food";
import { saladsData } from "./Salads";
import { shishaData } from "./Shisha";
import { sweetsData } from "./Sweets";

export const allProducts: Record<string, Product[]> = {
  coffee: coffeeData,
  "cold-drinks": coldDrinksData,
  "cold-starters": coldStartersData,
  games: gamesData,
  "hot-starters": hotStartersData,
  food: foodData,
  salads: saladsData,
  shisha: shishaData,
  sweets: sweetsData,
};
`;
fs.writeFileSync(path.join(dataDir, "index.ts"), indexContent);

console.log("Done");
