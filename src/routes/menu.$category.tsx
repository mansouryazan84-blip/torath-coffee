import { createFileRoute } from "@tanstack/react-router";
import { Plus, Search, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { useApp } from "@/lib/app-context";
import { ProductCard } from "@/components/product-card";
import { useState, useMemo } from "react";
import { allProducts } from "@/Data";

export const Route = createFileRoute("/menu/$category")({
  component: CategoryPage,
});

const titles: Record<string, { en: string; ar: string }> = {
  "hot-starters": { en: "Hot Starters & Appetizers", ar: "المقبلات الساخنة" },
  "cold-starters": { en: "Cold Starters & Appetizers", ar: "المقبلات الباردة" },
  salads: { en: "Salads", ar: "السلطات" },
  snacks: { en: "Snacks", ar: "وجبات خفيفة" },
  pasta: { en: "Pasta", ar: "المعكرونة" },
  sweets: { en: "Sweets", ar: "الحلويات" },
  coffee: { en: "Coffee", ar: "القهوة" },
  "cold-drinks": { en: "Cold Drinks", ar: "المشروبات الباردة" },
  shisha: { en: "Shisha", ar: "الشيشة" },
  games: { en: "Games", ar: "الألعاب" },
  food: { en: "Food", ar: "المأكولات" },
  breakfast: { en: "Breakfast", ar: "الترويقة" },
};

type FilterType = "all" | "popular" | "new" | "available";

function CategoryPage() {
  const { category } = Route.useParams();
  const { t } = useApp();
  const meta = titles[category] ?? { en: category, ar: category };
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");

  const allItems = useMemo(() => allProducts[category] || [], [category]);

  const filtered = useMemo(() => {
    let items = allItems;
    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter((it) => it.en.toLowerCase().includes(q) || it.ar.includes(q));
    }
    if (filter === "popular") items = items.filter((it) => it.isPopular);
    if (filter === "new") items = items.filter((it) => it.isNew);
    if (filter === "available") items = items.filter((it) => it.isAvailable);
    return items;
  }, [allItems, search, filter]);

  const filterOptions: { key: FilterType; en: string; ar: string }[] = [
    { key: "all", en: "All", ar: "الكل" },
    { key: "popular", en: "Popular", ar: "الأكثر طلباً" },
    { key: "new", en: "New", ar: "جديد" },
    { key: "available", en: "Available", ar: "متاح" },
  ];

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="h-px w-6 bg-primary/50 rounded" />
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground">
              {t("Menu", "القائمة")}
            </span>
          </div>
          <h1
            className="text-3xl font-bold tracking-tight"
            style={{ fontFamily: "Georgia, serif" }}
          >
            {t(meta.en, meta.ar)}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {allItems.length} {t("items in this category", "صنف في هذه الفئة")}
          </p>
        </div>
        {category !== "games" && (
          <Button className="shrink-0 rounded-md gap-2 shadow-sm" size="sm">
            <Plus className="h-4 w-4" />
            {t("Add Item", "إضافة صنف")}
          </Button>
        )}
      </div>

      {/* Search & filters */}
      {category !== "games" && (
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground rtl:left-auto rtl:right-3" />
            <Input
              placeholder={t("Search items...", "ابحث عن الأصناف...")}
              className="pl-9 rtl:pr-9 rtl:pl-3 h-9 rounded-md border-border/60 bg-background/60 text-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground rtl:right-auto rtl:left-3"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <SlidersHorizontal className="h-4 w-4 text-muted-foreground shrink-0" />
            {filterOptions.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-all ${
                  filter === f.key
                    ? "bg-primary text-primary-foreground border-primary shadow-sm"
                    : "bg-background border-border/60 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {t(f.en, f.ar)}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Content */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center gap-3">
          <div className="h-16 w-16 rounded-md bg-muted flex items-center justify-center text-2xl">
            🔍
          </div>
          <p className="font-semibold text-foreground">{t("No items found", "لا توجد أصناف")}</p>
          <p className="text-sm text-muted-foreground">
            {t("Try adjusting your search or filters", "جرّب تعديل البحث أو الفلاتر")}
          </p>
          <button
            onClick={() => {
              setSearch("");
              setFilter("all");
            }}
            className="text-sm text-primary hover:underline font-medium"
          >
            {t("Clear filters", "مسح الفلاتر")}
          </button>
        </div>
      ) : (
        <>
          {search || filter !== "all" ? (
            <p className="text-xs text-muted-foreground">
              {t(
                `Showing ${filtered.length} result${filtered.length !== 1 ? "s" : ""}`,
                `عرض ${filtered.length} نتيجة`,
              )}
            </p>
          ) : null}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((it) => (
              <ProductCard key={it.id} product={it} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
