import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { CartLine } from "./cart";

export type Order = {
  id: string;
  date: string;
  lines: CartLine[];
  total: number;
  status: "Diproses" | "Siap Diambil" | "Selesai";
  metode: string;
};

type OrderCtx = {
  orders: Order[];
  add: (o: Omit<Order, "id" | "date" | "status">) => Order;
  advance: (id: string) => void;
};

const Ctx = createContext<OrderCtx | null>(null);
const KEY = "kekantin_orders";

export const OrderProvider = ({ children }: { children: ReactNode }) => {
  const [orders, setOrders] = useState<Order[]>(() => {
    try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; }
  });
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(orders)); }, [orders]);

  const add: OrderCtx["add"] = (o) => {
    const newOrder: Order = { ...o, id: "KK" + Date.now().toString().slice(-6), date: new Date().toISOString(), status: "Diproses" };
    setOrders((p) => [newOrder, ...p]);
    return newOrder;
  };
  const advance = (id: string) =>
    setOrders((p) => p.map((o) => {
      if (o.id !== id) return o;
      if (o.status === "Diproses") return { ...o, status: "Siap Diambil" };
      if (o.status === "Siap Diambil") return { ...o, status: "Selesai" };
      return o;
    }));

  return <Ctx.Provider value={{ orders, add, advance }}>{children}</Ctx.Provider>;
};

export const useOrders = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useOrders must be used within OrderProvider");
  return c;
};
