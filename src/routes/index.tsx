import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Flame,
  Salad,
  Cookie,
  UtensilsCrossed,
  Cake,
  GlassWater,
  Wind,
  Gamepad2,
  Soup,
  ChevronRight,
  Utensils,
} from "lucide-react";
import { useApp } from "@/lib/app-context";
import coffeePot from "@/assets/ArabicCoffeePot.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Torath · تراث Heritage Café" },
      { name: "description", content: "Torath Heritage Café — bilingual menu dashboard." },
    ],
  }),
  component: Home,
});

function Home() {
  const { t } = useApp();

  const cats: Array<{
    url: string;
    icon?: typeof Flame;
    image?: string;
    en: string;
    ar: string;
    count: number;
    accent: string;
    bg: string;
  }> = [
    {
      url: "/menu/hot-starters",
      icon: Flame,
      en: "Hot Starters",
      ar: "مقبلات ساخنة",
      count: 1,
      accent: "text-orange-500",
      bg: "from-orange-500/10 to-red-500/5",
    },
    {
      url: "/menu/cold-starters",
      icon: Soup,
      en: "Cold Starters",
      ar: "مقبلات باردة",
      count: 4,
      accent: "text-cyan-500",
      bg: "from-cyan-500/10 to-sky-500/5",
    },
    {
      url: "/menu/salads",
      icon: Salad,
      en: "Salads",
      ar: "سلطات",
      count: 2,
      accent: "text-emerald-500",
      bg: "from-emerald-500/10 to-green-500/5",
    },
    {
      url: "/menu/breakfast",
      icon: Cookie,
      en: "Breakfast",
      ar: "الترويقة",
      count: 3,
      accent: "text-amber-500",
      bg: "from-amber-500/10 to-orange-500/5",
    },
    {
      url: "/menu/food",
      icon: Utensils,
      en: "Food",
      ar: "المأكولات",
      count: 9,
      accent: "text-amber-600",
      bg: "from-amber-500/10 to-orange-500/5",
    },
    {
      url: "/menu/sweets",
      icon: Cake,
      en: "Sweets",
      ar: "حلويات",
      count: 3,
      accent: "text-pink-500",
      bg: "from-pink-500/10 to-rose-500/5",
    },
    {
      url: "/menu/coffee",
      image: coffeePot,
      en: "Coffee",
      ar: "قهوة",
      count: 2,
      accent: "text-amber-700",
      bg: "from-amber-700/10 to-amber-500/5",
    },
    {
      url: "/menu/cold-drinks",
      icon: GlassWater,
      en: "Cold Drinks",
      ar: "مشروبات باردة",
      count: 5,
      accent: "text-blue-500",
      bg: "from-blue-500/10 to-indigo-500/5",
    },
    {
      url: "/menu/shisha",
      icon: Wind,
      en: "Shisha",
      ar: "شيشة",
      count: 4,
      accent: "text-purple-500",
      bg: "from-purple-500/10 to-violet-500/5",
    },
    {
      url: "/menu/games",
      icon: Gamepad2,
      en: "Games",
      ar: "ألعاب",
      count: 3,
      accent: "text-indigo-500",
      bg: "from-indigo-500/10 to-purple-500/5",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero section */}
      <div
        className="relative overflow-hidden rounded-2xl border border-amber-900/15 dark:border-amber-400/10 p-8 shadow-md"
        style={{
          background:
            "radial-gradient(ellipse at top left, oklch(0.95 0.06 75 / 0.7), transparent 55%), radial-gradient(ellipse at bottom right, oklch(0.92 0.08 30 / 0.5), transparent 60%), linear-gradient(135deg, oklch(0.98 0.015 80), oklch(0.96 0.025 60))",
        }}
      >
        <div
          className="absolute inset-0 opacity-[0.05] dark:opacity-[0.08] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
            backgroundSize: "22px 22px",
            color: "oklch(0.4 0.13 25)",
          }}
        />
        <div className="relative">
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-amber-700/40" />
            <span className="text-[10px] font-bold tracking-[0.35em] uppercase text-amber-800/80 dark:text-amber-300/80">
              Heritage Café · مقهى التراث
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-amber-700/40 via-amber-700/20 to-transparent" />
          </div>
          <h1
            className="text-4xl md:text-5xl font-bold tracking-tight text-amber-950 dark:text-amber-50"
            style={{ fontFamily: "Georgia, serif" }}
          >
            {t("Welcome to Torath", "أهلاً بك في تراث")}
          </h1>
          <p className="mt-3 text-[15px] text-amber-950/70 dark:text-amber-100/70 max-w-xl leading-relaxed">
            {t(
              "Explore our heritage café menu — from warm starters to refreshing drinks and traditional shisha.",
              "استكشف قائمة مقهى التراث — من المقبلات الدافئة إلى المشروبات المنعشة والشيشة التقليدية.",
            )}
          </p>
          <div className="mt-6 flex items-center gap-6 text-sm text-amber-950/70 dark:text-amber-100/70">
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {t("Now open", "مفتوح الآن")}
            </div>
            <div className="font-medium">
              {cats.reduce((sum, c) => sum + c.count, 0)} {t("items available", "صنف متاح")}
            </div>
          </div>
        </div>
      </div>

      {/* Category grid */}
      <div>
        <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground mb-4">
          {t("Browse Categories", "تصفح الفئات")}
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {cats.map((c) => (
            <Link key={c.url} to={c.url}>
              <div
                className={`group relative h-full overflow-hidden rounded-2xl border border-border/60 bg-gradient-to-br ${c.bg} p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary/30 cursor-pointer`}
              >
                {/* Icon */}
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-background/80 shadow-sm ring-1 ring-border/40 transition-all duration-300 group-hover:scale-110 group-hover:shadow-md group-hover:ring-primary/20 backdrop-blur-sm">
                  {c.image ? (
                    <img src={c.image} alt="" className="h-7 w-7 object-contain" />
                  ) : c.icon ? (
                    <c.icon className={`h-5 w-5 ${c.accent}`} />
                  ) : null}
                </div>

                {/* Text */}
                <div>
                  <p className="font-bold text-sm leading-tight">{t(c.en, c.ar)}</p>
                  <p className="text-xs text-muted-foreground mt-0.5 font-medium tabular-nums">
                    {c.count} {t("items", "صنف")}
                  </p>
                </div>

                {/* Arrow */}
                <ChevronRight className="absolute bottom-4 right-4 rtl:right-auto rtl:left-4 h-4 w-4 text-muted-foreground/40 transition-all duration-300 group-hover:text-primary group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />

                {/* Hover shimmer */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                  style={{
                    background:
                      "linear-gradient(135deg, transparent 40%, oklch(1 0 0 / 0.06) 60%, transparent 80%)",
                  }}
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
