import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { MenuItem } from "@/data/menu";

export type CartLine = { item: MenuItem; qty: number };

type CartCtx = {
  lines: CartLine[];
  add: (item: MenuItem) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  total: number;
  count: number;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "kekantin_cart";

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [lines, setLines] = useState<CartLine[]>(() => {
    try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; }
  });

  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(lines)); }, [lines]);

  const add = (item: MenuItem) =>
    setLines((p) => {
      const f = p.find((l) => l.item.id === item.id);
      return f ? p.map((l) => l.item.id === item.id ? { ...l, qty: l.qty + 1 } : l) : [...p, { item, qty: 1 }];
    });
  const remove = (id: string) => setLines((p) => p.filter((l) => l.item.id !== id));
  const setQty = (id: string, qty: number) =>
    setLines((p) => qty <= 0 ? p.filter((l) => l.item.id !== id) : p.map((l) => l.item.id === id ? { ...l, qty } : l));
  const clear = () => setLines([]);
  const total = lines.reduce((s, l) => s + l.item.price * l.qty, 0);
  const count = lines.reduce((s, l) => s + l.qty, 0);

  return <Ctx.Provider value={{ lines, add, remove, setQty, clear, total, count }}>{children}</Ctx.Provider>;
};

export const useCart = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used within CartProvider");
  return c;
};
