import React, { useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart, Plus, Minus, ShoppingCart, Info, Star, CheckCircle2 } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Drawer, DrawerContent, DrawerFooter } from "@/components/ui/drawer";
import { useApp } from "@/lib/app-context";

export interface Product {
  id: string | number;
  en: string;
  ar: string;
  price: string | number;
  image?: string;
  descriptionEn?: string;
  descriptionAr?: string;
  ingredientsEn?: string[];
  ingredientsAr?: string[];
  categoryEn?: string;
  categoryAr?: string;
  rating?: number;
  isPopular?: boolean;
  isNew?: boolean;
  isAvailable?: boolean;
  calories?: number;
}

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { t, addToCart, cart } = useApp();
  const isMobile = useIsMobile();
  const [open, setOpen] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [addedFlash, setAddedFlash] = useState(false);

  const numericPrice =
    typeof product.price === "number" ? product.price : parseFloat(product.price);
  const isAvailable = product.isAvailable ?? true;
  const inCart = cart.some((c) => c.id === product.id);

  const handleAddToCart = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (!isAvailable) return;
    addToCart({
      id: product.id,
      en: product.en,
      ar: product.ar,
      price: numericPrice,
      image: product.image,
    });
    setAddedFlash(true);
    setTimeout(() => setAddedFlash(false), 1400);
  };

  return (
    <>
      <Card
        className={`group relative overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl cursor-pointer flex flex-col h-full bg-card border border-border/60 hover:border-primary/40 ${
          !isAvailable ? "opacity-60 grayscale-[0.4]" : ""
        }`}
        onClick={() => setOpen(true)}
        style={{ borderRadius: "8px" }}
      >
        {/* Image area */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
          {product.image ? (
            <img
              src={product.image}
              alt={t(product.en, product.ar)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.08]"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-amber-50 to-orange-100 dark:from-amber-950/30 dark:to-orange-950/20">
              <span className="text-5xl opacity-25">🍽️</span>
            </div>
          )}

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

          {/* Badges */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5">
            {product.isPopular && (
              <Badge className="bg-amber-500 hover:bg-amber-500 text-white text-[10px] font-bold tracking-wide px-2 py-0.5 shadow-md border-0 rounded-md">
                ★ {t("Popular", "شائع")}
              </Badge>
            )}
            {product.isNew && (
              <Badge className="bg-emerald-500 hover:bg-emerald-500 text-white text-[10px] font-bold tracking-wide px-2 py-0.5 shadow-md border-0 rounded-md">
                {t("New", "جديد")}
              </Badge>
            )}
            {!isAvailable && (
              <Badge
                variant="destructive"
                className="text-[10px] font-bold px-2 py-0.5 shadow-md border-0 rounded-md"
              >
                {t("Sold Out", "نفد المخزون")}
              </Badge>
            )}
          </div>

          {/* Favorite button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsFavorite(!isFavorite);
            }}
            className="absolute top-2.5 right-2.5 rounded-md bg-black/30 p-2 backdrop-blur-sm transition-all hover:bg-black/50 hover:scale-110 active:scale-95 z-10"
          >
            <Heart
              className={`h-3.5 w-3.5 transition-all ${isFavorite ? "fill-red-400 text-red-400 scale-110" : "text-white"}`}
            />
          </button>

          {/* Title overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-3">
            <h3 className="text-base font-bold text-white drop-shadow-lg line-clamp-1">
              {t(product.en, product.ar)}
            </h3>
            {product.categoryEn && (
              <p className="text-xs text-white/70 mt-0.5 drop-shadow">
                {t(product.categoryEn, product.categoryAr!)}
              </p>
            )}
          </div>
        </div>

        {/* Card body */}
        <CardContent className="flex flex-1 flex-col justify-between p-3 gap-2.5">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              {product.descriptionEn && (
                <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                  {t(product.descriptionEn, product.descriptionAr!)}
                </p>
              )}
            </div>
            <div className="flex flex-col items-end shrink-0 gap-1">
              <span className="text-base font-bold text-primary">${numericPrice.toFixed(2)}</span>
              {product.rating && (
                <div className="flex items-center gap-0.5 text-[11px] font-semibold text-amber-500">
                  <Star className="h-3 w-3 fill-amber-500" />
                  {product.rating.toFixed(1)}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <Button
              variant="outline"
              size="sm"
              className="h-8 text-xs flex-shrink-0 rounded-md border-border/80 hover:border-primary/50"
              onClick={(e) => {
                e.stopPropagation();
                setOpen(true);
              }}
            >
              <Info className="h-3 w-3 mr-1 rtl:ml-1 rtl:mr-0" />
              {t("Details", "التفاصيل")}
            </Button>

            <Button
              size="sm"
              className={`flex-1 h-8 text-xs rounded-md font-semibold transition-all duration-200 active:scale-95 ${
                addedFlash
                  ? "bg-emerald-500 hover:bg-emerald-500 text-white"
                  : inCart
                    ? "bg-primary/15 text-primary border border-primary/30 hover:bg-primary hover:text-primary-foreground"
                    : ""
              }`}
              disabled={!isAvailable}
              onClick={handleAddToCart}
            >
              {addedFlash ? (
                <>
                  <CheckCircle2 className="h-3 w-3 mr-1 rtl:ml-1 rtl:mr-0" />
                  {t("Added!", "تمت الإضافة!")}
                </>
              ) : (
                <>
                  <Plus className="h-3 w-3 mr-1 rtl:ml-1 rtl:mr-0" />
                  {t("Add", "إضافة")}
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Detail modal */}
      {isMobile ? (
        <Drawer open={open} onOpenChange={setOpen}>
          <DrawerContent className="max-h-[92vh]">
            <div className="overflow-y-auto">
              <ProductDetailContent product={product} />
            </div>
            <DrawerFooter className="border-t pt-4 pb-6 bg-background">
              <ProductActionButtons product={product} onClose={() => setOpen(false)} />
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      ) : (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="max-w-3xl overflow-hidden p-0 gap-0 rounded-md border-0 shadow-2xl bg-background">
            <DialogTitle className="sr-only">{t(product.en, product.ar)}</DialogTitle>
            <DialogDescription className="sr-only">
              {product.descriptionEn
                ? t(product.descriptionEn, product.descriptionAr!)
                : t("Product details", "تفاصيل المنتج")}
            </DialogDescription>
            <div className="grid grid-cols-1 md:grid-cols-2 max-h-[88vh]">
              {/* Left: image */}
              <div className="relative min-h-64 md:min-h-full bg-muted overflow-hidden">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={t(product.en, product.ar)}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-gradient-to-br from-amber-50 to-orange-100 dark:from-amber-950/30 dark:to-orange-950/20">
                    <span className="text-8xl opacity-20">🍽️</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
                  {product.isPopular && (
                    <Badge className="bg-amber-500 border-0 text-white text-xs font-bold rounded-md">
                      ★ {t("Popular", "شائع")}
                    </Badge>
                  )}
                  {product.isNew && (
                    <Badge className="bg-emerald-500 border-0 text-white text-xs font-bold rounded-md">
                      {t("New", "جديد")}
                    </Badge>
                  )}
                </div>
              </div>

              {/* Right: content */}
              <div className="flex flex-col h-full overflow-hidden">
                <div className="flex-1 overflow-y-auto p-6">
                  <ProductDetailContent product={product} inDialog />
                </div>
                <div className="border-t bg-card/60 p-6">
                  <ProductActionButtons product={product} onClose={() => setOpen(false)} />
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}

function ProductDetailContent({
  product,
  inDialog = false,
}: {
  product: Product;
  inDialog?: boolean;
}) {
  const { t } = useApp();
  const numericPrice =
    typeof product.price === "number" ? product.price : parseFloat(product.price);
  const [selectedAddons, setSelectedAddons] = useState<number[]>([]);

  const addons = [
    { en: "Extra Shot", ar: "جرعة إسبريسو إضافية", price: 2.0 },
    { en: "Caramel Syrup", ar: "شراب كراميل", price: 1.5 },
    { en: "Almond Milk", ar: "حليب لوز", price: 3.0 },
  ];

  const toggleAddon = (idx: number) => {
    setSelectedAddons((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx],
    );
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h2 className="text-xl font-bold tracking-tight leading-tight">
              {t(product.en, product.ar)}
            </h2>
            {product.categoryEn && (
              <p className="text-sm text-muted-foreground mt-1">
                {t(product.categoryEn, product.categoryAr!)}
              </p>
            )}
          </div>
          <div className="text-right shrink-0">
            <div className="text-2xl font-bold text-primary">${numericPrice.toFixed(2)}</div>
            {product.calories && (
              <div className="text-xs text-muted-foreground mt-0.5">
                {product.calories} {t("kcal", "سعرة حرارية")}
              </div>
            )}
          </div>
        </div>

        {product.rating && (
          <div className="flex items-center gap-1 mt-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                className={`h-3.5 w-3.5 ${s <= Math.round(product.rating!) ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"}`}
              />
            ))}
            <span className="ml-1 text-xs font-semibold text-amber-500">
              {product.rating!.toFixed(1)}
            </span>
          </div>
        )}
      </div>

      {/* Description */}
      <div className="space-y-1.5">
        <h3 className="text-sm font-semibold text-foreground/80 uppercase tracking-wider">
          {t("Description", "الوصف")}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {product.descriptionEn
            ? t(product.descriptionEn, product.descriptionAr!)
            : t(
                "A delightful choice crafted with premium heritage ingredients.",
                "خيار شهي محضر من أجود المكونات التراثية.",
              )}
        </p>
      </div>

      {/* Ingredients */}
      {product.ingredientsEn && product.ingredientsEn.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-foreground/80 uppercase tracking-wider">
            {t("Ingredients", "المكونات")}
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {product.ingredientsEn.map((ing, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 text-xs rounded-md bg-primary/8 text-primary/80 border border-primary/15 font-medium"
              >
                {t(ing, product.ingredientsAr?.[idx] || ing)}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Addons */}
      <div className="space-y-2 pt-2 border-t">
        <h3 className="text-sm font-semibold text-foreground/80 uppercase tracking-wider">
          {t("Extras & Add-ons", "الإضافات والمكملات")}
        </h3>
        <div className="grid gap-2">
          {addons.map((addon, idx) => {
            const checked = selectedAddons.includes(idx);
            return (
              <label
                key={idx}
                className={`flex items-center justify-between p-3 rounded-md border cursor-pointer transition-all ${
                  checked
                    ? "border-primary/50 bg-primary/5 shadow-sm"
                    : "border-border/60 hover:border-primary/30 hover:bg-muted/40"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`h-4 w-4 rounded border-2 flex items-center justify-center transition-all ${
                      checked ? "bg-primary border-primary" : "border-muted-foreground/30"
                    }`}
                    onClick={() => toggleAddon(idx)}
                  >
                    {checked && <Plus className="h-2.5 w-2.5 text-primary-foreground" />}
                  </div>
                  <span className="text-sm font-medium">{t(addon.en, addon.ar)}</span>
                </div>
                <span className="text-sm font-semibold text-primary">
                  +${addon.price.toFixed(2)}
                </span>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ProductActionButtons({ product, onClose }: { product: Product; onClose: () => void }) {
  const { t, addToCart } = useApp();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const isAvailable = product.isAvailable ?? true;
  const numericPrice =
    typeof product.price === "number" ? product.price : parseFloat(product.price);

  const handleAdd = () => {
    if (!isAvailable) return;
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id,
        en: product.en,
        ar: product.ar,
        price: numericPrice,
        image: product.image,
      });
    }
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 900);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            className="h-8 w-8 rounded-md border border-border/80 flex items-center justify-center hover:bg-muted hover:border-primary/40 transition-all active:scale-90 disabled:opacity-40"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            disabled={!isAvailable || quantity <= 1}
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="w-8 text-center font-bold text-lg tabular-nums">{quantity}</span>
          <button
            className="h-8 w-8 rounded-md border border-border/80 flex items-center justify-center hover:bg-muted hover:border-primary/40 transition-all active:scale-90 disabled:opacity-40"
            onClick={() => setQuantity((q) => q + 1)}
            disabled={!isAvailable}
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="text-xl font-bold text-primary tabular-nums">
          ${(numericPrice * quantity).toFixed(2)}
        </div>
      </div>

      <div className="flex gap-2.5">
        <Button variant="outline" className="flex-none rounded-md h-11 px-5" onClick={onClose}>
          {t("Cancel", "إلغاء")}
        </Button>
        <Button
          className={`flex-1 rounded-md h-11 font-semibold text-sm transition-all ${
            added ? "bg-emerald-500 hover:bg-emerald-500" : ""
          }`}
          disabled={!isAvailable}
          onClick={handleAdd}
        >
          {added ? (
            <>
              <CheckCircle2 className="mr-2 h-4 w-4 rtl:ml-2 rtl:mr-0" />
              {t("Added to Order!", "تمت الإضافة للطلب!")}
            </>
          ) : isAvailable ? (
            <>
              <ShoppingCart className="mr-2 h-4 w-4 rtl:ml-2 rtl:mr-0" />
              {t("Add to Order", "أضف إلى الطلب")}
            </>
          ) : (
            t("Sold Out", "نفد المخزون")
          )}
        </Button>
      </div>
    </div>
  );
}
