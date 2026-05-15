import { Product } from "@/components/product-card";
import { coffeeData } from "./Coffee";
import { coldDrinksData } from "./ColdDrinks";
import { coldStartersData } from "./ColdStarters";
import { gamesData } from "./Games";
import { hotStartersData } from "./HotStarters";
import { foodData } from "./Food";
import { saladsData } from "./Salads";
import { shishaData } from "./Shisha";
import { sweetsData } from "./Sweets";
import { breakfastData } from "./breakfast";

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
  breakfast: breakfastData,
};
