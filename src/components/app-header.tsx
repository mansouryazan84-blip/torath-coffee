import { useRouterState } from "@tanstack/react-router";
import { Moon, Sun, Languages, ShoppingCart, Minus, Plus, Trash2 } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from "@/components/ui/sheet";
import { useState } from "react";
import { useApp } from "@/lib/app-context";

const labels: Record<string, { en: string; ar: string }> = {
  menu: { en: "Menu", ar: "القائمة" },
  "hot-starters": { en: "Hot Starters", ar: "المقبلات الساخنة" },
  "cold-starters": { en: "Cold Starters", ar: "المقبلات الباردة" },
  salads: { en: "Salads", ar: "السلطات" },
  snacks: { en: "Snacks", ar: "وجبات خفيفة" },
  pasta: { en: "Pasta", ar: "المعكرونة" },
  sweets: { en: "Sweets", ar: "الحلويات" },
  food: { en: "Food", ar: "المأكولات" },
  coffee: { en: "Coffee", ar: "القهوة" },
  "cold-drinks": { en: "Cold Drinks", ar: "المشروبات الباردة" },
  shisha: { en: "Shisha", ar: "الشيشة" },
  games: { en: "Games", ar: "الألعاب" },
  breakfast: { en: "Breakfast", ar: "الترويقة" },
};

// ─── AppHeader ───────────────────────────────────────────────────────────────
export function AppHeader() {
  const {
    dir,
    theme,
    toggleDir,
    toggleTheme,
    t,
    cart,
    cartCount,
    cartTotal,
    updateQty,
    removeFromCart,
    clearCart,
  } = useApp();

  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const segments = pathname.split("/").filter(Boolean);
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      {/* ── Header bar ─────────────────────────────────────────────────── */}
      <header
        className="
          flex h-14 shrink-0 rounded-t-lg items-center gap-2
          border-b border-border/50
          bg-background/80 backdrop-blur-xl
          px-4
          shadow-[0_1px_0_0_hsl(var(--border)/0.4),0_2px_12px_-4px_hsl(var(--foreground)/0.06)]
        "
      >
        <SidebarTrigger className="text-muted-foreground hover:text-foreground transition-colors shrink-0" />
        <Separator orientation="vertical" className="h-5 mx-1 shrink-0" />

        {/* Breadcrumb */}
        <Breadcrumb className="flex-1 min-w-0">
          <BreadcrumbList className="flex-nowrap">
            {segments
              .filter((seg) => seg !== "menu")
              .map((seg, i, arr) => {
                const isLast = i === arr.length - 1;
                const label = labels[seg] ? t(labels[seg].en, labels[seg].ar) : seg;
                return (
                  <span key={seg} className="flex items-center gap-1">
                    {i > 0 && <BreadcrumbSeparator className="text-muted-foreground/40" />}
                    <BreadcrumbItem>
                      {isLast ? (
                        <BreadcrumbPage className="font-semibold text-foreground text-sm">
                          {label}
                        </BreadcrumbPage>
                      ) : (
                        <span className="text-muted-foreground/70 text-sm">{label}</span>
                      )}
                    </BreadcrumbItem>
                  </span>
                );
              })}
          </BreadcrumbList>
        </Breadcrumb>

        {/* Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Language toggle */}
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle language"
            onClick={toggleDir}
            className="h-8 w-8"
          >
            <Languages className="h-4 w-4" />
          </Button>

          <Separator orientation="vertical" className="h-5 mx-0.5" />

          {/* Theme toggle */}
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle theme"
            onClick={toggleTheme}
            className="h-8 w-8"
          >
            {theme === "light" ? (
              <Sun className="h-4 w-4 text-amber-500" />
            ) : (
              <Moon className="h-4 w-4 text-blue-400" />
            )}
          </Button>

          <Separator orientation="vertical" className="h-5 mx-0.5" />

          {/* Cart button */}
          <button
            onClick={() => setCartOpen(true)}
            aria-label="Open cart"
            className="
              relative flex h-8 w-8 items-center justify-center
              rounded-full
              border border-border/50
              bg-muted/40 hover:bg-primary/10
              text-muted-foreground hover:text-primary
              shadow-sm
              transition-all duration-200 active:scale-90
            "
          >
            <ShoppingCart className="h-4 w-4" />
            {cartCount > 0 && (
              <span
                className="
                  absolute -top-1.5 -right-1.5
                  flex h-4 w-4 items-center justify-center
                  rounded-full bg-primary text-primary-foreground
                  text-[10px] font-bold leading-none
                  ring-2 ring-background
                  animate-in zoom-in duration-200
                "
              >
                {cartCount > 9 ? "9+" : cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* ── Cart Drawer ─────────────────────────────────────────────────── */}
      <Sheet open={cartOpen} onOpenChange={setCartOpen}>
        <SheetContent className="flex flex-col w-full sm:max-w-md p-0 gap-0" side="right">
          {/* Header */}
          <SheetHeader className="px-6 py-5 border-b border-border/50 shrink-0">
            <SheetTitle className="flex items-center gap-2.5 text-base font-bold">
              <span
                className="
                  flex h-8 w-8 items-center justify-center
                  rounded-full bg-primary/10 text-primary
                "
              >
                <ShoppingCart className="h-4 w-4" />
              </span>
              {t("Your Order", "طلبك")}
              {cartCount > 0 && (
                <span
                  className="
                    ml-auto text-xs font-medium
                    text-muted-foreground
                    bg-muted px-2.5 py-0.5
                    rounded-full border border-border/40
                  "
                >
                  {cartCount} {t("items", "صنف")}
                </span>
              )}
            </SheetTitle>
          </SheetHeader>

          {/* Items */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-2.5">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-52 text-center gap-4">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-muted/60 text-muted-foreground/40">
                  <ShoppingCart className="h-7 w-7" />
                </span>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">
                    {t("Your cart is empty", "سلتك فارغة")}
                  </p>
                  <p className="text-xs text-muted-foreground/60">
                    {t("Add items from the menu", "أضف أصنافاً من القائمة")}
                  </p>
                </div>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="
                    group flex items-center gap-3
                    p-3 rounded-2xl
                    border border-border/50
                    bg-card
                    hover:border-border
                    hover:shadow-sm
                    transition-all duration-200
                  "
                >
                  {/* Thumbnail */}
                  {item.image ? (
                    <img
                      src={item.image}
                      alt=""
                      className="h-14 w-14 rounded-xl object-cover shrink-0 shadow-sm"
                    />
                  ) : (
                    <div className="h-14 w-14 rounded-xl bg-primary/8 flex items-center justify-center shrink-0 text-2xl border border-border/30">
                      🍽️
                    </div>
                  )}

                  {/* Info */}
                  <div className="flex-1 min-w-0 space-y-0.5">
                    <p className="font-semibold text-sm leading-tight truncate">
                      {t(item.en, item.ar)}
                    </p>
                    <p className="text-primary text-sm font-bold">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>

                  {/* Qty controls */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => updateQty(item.id, item.quantity - 1)}
                      className="
                        h-6 w-6 rounded-full
                        border border-border/60
                        bg-muted/50 hover:bg-muted
                        flex items-center justify-center
                        text-muted-foreground hover:text-foreground
                        transition-colors active:scale-90
                      "
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-5 text-center text-sm font-semibold tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQty(item.id, item.quantity + 1)}
                      className="
                        h-6 w-6 rounded-full
                        border border-border/60
                        bg-muted/50 hover:bg-primary/10
                        flex items-center justify-center
                        text-muted-foreground hover:text-primary
                        transition-colors active:scale-90
                      "
                    >
                      <Plus className="h-3 w-3" />
                    </button>

                    {/* Delete — visible on hover */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="
                        ml-0.5 h-6 w-6 rounded-full
                        flex items-center justify-center
                        text-muted-foreground/0 group-hover:text-muted-foreground
                        hover:!text-destructive hover:bg-destructive/10
                        transition-all duration-150
                      "
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {cart.length > 0 && (
            <SheetFooter
              className="
                flex-col gap-3 px-5 py-5
                border-t border-border/50
                bg-muted/30
                shrink-0
              "
            >
              {/* Totals row */}
              <div
                className="
                  flex items-center justify-between
                  px-4 py-3 rounded-2xl
                  bg-background
                  border border-border/50
                  shadow-sm
                "
              >
                <span className="text-sm text-muted-foreground font-medium">
                  {t("Subtotal", "المجموع")}
                </span>
                <span className="text-lg font-bold text-primary tabular-nums">
                  ${cartTotal.toFixed(2)}
                </span>
              </div>

              {/* Place order */}
              <Button
                className="
                  w-full h-11 text-sm font-semibold
                  rounded-2xl shadow-md shadow-primary/20
                  transition-all active:scale-[0.98]
                "
                size="lg"
              >
                {t("Place Order", "تقديم الطلب")}
              </Button>

              {/* Clear */}
              <button
                onClick={clearCart}
                className="
                  text-xs text-muted-foreground/70
                  hover:text-destructive
                  transition-colors text-center w-full
                  py-0.5
                "
              >
                {t("Clear cart", "مسح السلة")}
              </button>
            </SheetFooter>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}
