import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { getProduct, unitPrice, type Product } from "./data";

export type CartItem = { key: string; productId: string; qty: number; size?: string; causeId?: string };
type Line = CartItem & { product: Product; unit: number; total: number; impact: number };

type Ctx = {
  items: CartItem[];
  lines: Line[];
  count: number;
  subtotal: number;
  impact: number;
  favorites: string[];
  add: (productId: string, opts?: { qty?: number; size?: string; causeId?: string }) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  toggleFav: (id: string) => void;
};

const CartCtx = createContext<Ctx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [favorites, setFav] = useState<string[]>([]);

  const value = useMemo<Ctx>(() => {
    const lines: Line[] = [];
    for (const i of items) {
      const product = getProduct(i.productId);
      if (!product) continue;
      const unit = unitPrice(product, i.qty);
      const total = unit * i.qty;
      lines.push({ ...i, product, unit, total, impact: (total * product.impactPct) / 100 });
    }
    return {
      items,
      lines,
      count: items.reduce((a, i) => a + i.qty, 0),
      subtotal: lines.reduce((a, l) => a + l.total, 0),
      impact: lines.reduce((a, l) => a + l.impact, 0),
      favorites,
      add: (productId, opts = {}) =>
        setItems((prev) => {
          const key = [productId, opts.size ?? "", opts.causeId ?? ""].join("|");
          const found = prev.find((p) => p.key === key);
          const qty = opts.qty ?? 1;
          if (found) return prev.map((p) => (p.key === key ? { ...p, qty: p.qty + qty } : p));
          const item: CartItem = { key, productId, qty };
          if (opts.size) item.size = opts.size;
          if (opts.causeId) item.causeId = opts.causeId;
          return [...prev, item];
        }),
      setQty: (key, qty) => setItems((prev) => prev.map((p) => (p.key === key ? { ...p, qty: Math.max(1, qty) } : p))),
      remove: (key) => setItems((prev) => prev.filter((p) => p.key !== key)),
      toggleFav: (id) => setFav((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id])),
    };
  }, [items, favorites]);

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}

export function useCart() {
  const c = useContext(CartCtx);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}
