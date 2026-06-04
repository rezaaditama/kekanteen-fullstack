import { rupiah } from "@/lib/format";
import { Receipt, TrendingUp, UtensilsCrossed, Wallet } from "lucide-react";

const stats = [
  { label: "Pesanan Hari Ini", value: "24", icon: Receipt, color: "text-primary bg-primary-soft" },
  { label: "Pendapatan", value: rupiah(485000), icon: Wallet, color: "text-success bg-success/15" },
  { label: "Menu Aktif", value: "12", icon: UtensilsCrossed, color: "text-warning bg-warning/20" },
  { label: "Rating Toko", value: "4.8", icon: TrendingUp, color: "text-primary bg-primary-soft" },
];

const recent = [
  { id: "KK001234", item: "Nasi Goreng Spesial × 2", total: 36000, status: "Diproses" },
  { id: "KK001233", item: "Mie Ayam Bakso × 1", total: 15000, status: "Siap Diambil" },
  { id: "KK001232", item: "Ayam Geprek × 3", total: 60000, status: "Selesai" },
  { id: "KK001231", item: "Es Teh × 5", total: 25000, status: "Selesai" },
];

const statusClr: Record<string, string> = {
  Diproses: "bg-warning/20 text-warning-foreground",
  "Siap Diambil": "bg-primary text-primary-foreground",
  Selesai: "bg-success/15 text-success",
};

const PenjualDashboard = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((s) => (
        <div key={s.label} className="rounded-2xl bg-card border border-border/60 p-5 shadow-card">
          <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${s.color}`}>
            <s.icon className="h-5 w-5" />
          </div>
          <p className="text-xs text-muted-foreground mt-3">{s.label}</p>
          <p className="text-xl font-extrabold mt-1">{s.value}</p>
        </div>
      ))}
    </div>

    <div className="rounded-2xl bg-card border border-border/60 p-5 shadow-card">
      <h2 className="font-bold mb-4">Pesanan Terbaru</h2>
      <div className="space-y-2">
        {recent.map((o) => (
          <div key={o.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50 transition-base">
            <div className="h-10 w-10 rounded-lg bg-primary-soft text-primary flex items-center justify-center shrink-0">
              <Receipt className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm">#{o.id}</p>
              <p className="text-xs text-muted-foreground truncate">{o.item}</p>
            </div>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusClr[o.status]}`}>{o.status}</span>
            <span className="font-bold text-sm text-primary w-24 text-right">{rupiah(o.total)}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default PenjualDashboard;
