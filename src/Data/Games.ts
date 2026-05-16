import { Product } from "@/components/product-card";
import img_domino_0 from "../assets/domino.png";
import img_chess_1 from "../assets/chess.png";
import img_Playcards_2 from "../assets/Playcards.png";

export const gamesData: Product[] = [
  {
    id: "g-1",
    en: "Dominoes",
    ar: "دومينو",
    price: 5,
    categoryEn: "Games",
    categoryAr: "الألعاب",
    image: img_domino_0,
    descriptionEn:
      "Classic tile-matching strategy game for 2–4 players. Test your tactics and outwit your opponents.",
    descriptionAr:
      "لعبة مطابقة الحجارة الاستراتيجية الكلاسيكية لـ 2–4 لاعبين. اختبر تكتيكاتك وتفوّق على منافسيك.",
    isAvailable: true,
  },
  {
    id: "g-2",
    en: "Chess",
    ar: "شطرنج",
    price: 5,
    categoryEn: "Games",
    categoryAr: "الألعاب",
    image: img_chess_1,
    descriptionEn:
      "The timeless game of kings — strategic board game of skill and foresight for two players.",
    descriptionAr:
      "لعبة الملوك الخالدة — لعبة لوحية استراتيجية تتطلب المهارة والتفكير المسبق للاعبين.",
    isAvailable: true,
  },
  {
    id: "g-3",
    en: "Playing Cards",
    ar: "ورق لعب",
    price: 3,
    categoryEn: "Games",
    categoryAr: "الألعاب",
    image: img_Playcards_2,
    descriptionEn:
      "Standard 52-card deck suitable for hundreds of games — from Trix to Poker and everything in between.",
    descriptionAr:
      "علبة ورق قياسية من 52 ورقة مناسبة لمئات الألعاب — من طريق الملوك إلى البوكر وما بينهما.",
    isAvailable: true,
  },
];
