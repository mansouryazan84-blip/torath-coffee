import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";

type Direction = "ltr" | "rtl";
type Theme = "light" | "dark";

export interface CartItem {
  id: string | number;
  en: string;
  ar: string;
  price: number;
  quantity: number;
  image?: string;
}

interface AppContextValue {
  dir: Direction;
  theme: Theme;
  toggleDir: () => void;
  toggleTheme: () => void;
  t: (en: string, ar: string) => string;
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, "quantity">) => void;
  removeFromCart: (id: string | number) => void;
  updateQty: (id: string | number, qty: number) => void;
  cartTotal: number;
  cartCount: number;
  clearCart: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [dir, setDir] = useState<Direction>("ltr");
  const [theme, setTheme] = useState<Theme>("light");
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const savedDir = (localStorage.getItem("dir") as Direction) || "ltr";
    const savedTheme = (localStorage.getItem("theme") as Theme) || "light";
    const savedCart = localStorage.getItem("cart");
    setDir(savedDir);
    setTheme(savedTheme);
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch {}
    }
  }, []);

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = dir === "rtl" ? "ar" : "en";
    localStorage.setItem("dir", dir);
  }, [dir]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = useCallback((item: Omit<CartItem, "quantity">) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) => (c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c));
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((id: string | number) => {
    setCart((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const updateQty = useCallback((id: string | number, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((c) => c.id !== id));
    } else {
      setCart((prev) => prev.map((c) => (c.id === id ? { ...c, quantity: qty } : c)));
    }
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const cartTotal = cart.reduce((sum, c) => sum + c.price * c.quantity, 0);
  const cartCount = cart.reduce((sum, c) => sum + c.quantity, 0);

  const value: AppContextValue = {
    dir,
    theme,
    toggleDir: () => setDir((d) => (d === "ltr" ? "rtl" : "ltr")),
    toggleTheme: () => setTheme((t) => (t === "light" ? "dark" : "light")),
    t: (en, ar) => (dir === "rtl" ? ar : en),
    cart,
    addToCart,
    removeFromCart,
    updateQty,
    cartTotal,
    cartCount,
    clearCart,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
