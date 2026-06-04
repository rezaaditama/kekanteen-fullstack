import { rupiah } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "sonner";

type O = { id: string; pembeli: string; item: string; total: number; status: "Diproses" | "Siap Diambil" | "Selesai"; waktu: string };

const seed: O[] = [
  { id: "KK001240", pembeli: "Reza A.", item: "Nasi Goreng Spesial × 2", total: 36000, status: "Diproses", waktu: "10:24" },
  { id: "KK001239", pembeli: "Risma P.", item: "Gorengan Mix × 3", total: 21000, status: "Diproses", waktu: "10:18" },
  { id: "KK001238", pembeli: "Tasya C.", item: "Nasi Ayam Goreng × 1", total: 16000, status: "Siap Diambil", waktu: "10:05" },
  { id: "KK001237", pembeli: "Zahra N.", item: "Nasi Goreng + Es Teh", total: 23000, status: "Selesai", waktu: "09:52" },
];

const statusClr: Record<string, string> = {
  Diproses: "bg-warning/20 text-warning-foreground",
  "Siap Diambil": "bg-primary text-primary-foreground",
  Selesai: "bg-success/15 text-success",
};

const PenjualPesanan = () => {
  const [orders, setOrders] = useState(seed);
  const advance = (id: string) => {
    setOrders((p) =>
      p.map((o) => {
        if (o.id !== id) return o;
        const next = o.status === "Diproses" ? "Siap Diambil" : "Selesai";
        toast.success(`Pesanan #${id} → ${next}`);
        return { ...o, status: next };
      })
    );
  };

  return (
    <div className="grid gap-3">
      {orders.map((o) => (
        <div key={o.id} className="rounded-2xl bg-card border border-border/60 shadow-card p-4 flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-bold">#{o.id}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusClr[o.status]}`}>{o.status}</span>
              <span className="text-xs text-muted-foreground ml-auto sm:ml-0">{o.waktu}</span>
            </div>
            <p className="text-sm mt-1">{o.item}</p>
            <p className="text-xs text-muted-foreground">Pembeli: {o.pembeli}</p>
          </div>
          <div className="text-left sm:text-right">
            <p className="font-bold text-primary">{rupiah(o.total)}</p>
            {o.status !== "Selesai" && (
              <Button size="sm" className="mt-2" onClick={() => advance(o.id)}>
                {o.status === "Diproses" ? "Tandai Siap" : "Selesaikan"}
              </Button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default PenjualPesanan;
