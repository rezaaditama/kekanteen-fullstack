import { rupiah } from "@/lib/format";
import { Store, Users, Receipt, Wallet } from "lucide-react";

const stats = [
  { label: "Total Toko", value: "12", icon: Store, color: "text-primary bg-primary-soft" },
  { label: "Pengguna Aktif", value: "1,248", icon: Users, color: "text-success bg-success/15" },
  { label: "Transaksi Hari Ini", value: "186", icon: Receipt, color: "text-warning bg-warning/20" },
  { label: "GMV Bulan Ini", value: rupiah(48500000), icon: Wallet, color: "text-primary bg-primary-soft" },
];

const tokoTop = [
  { name: "Mie Ayam Pak Joko", omzet: 8500000, pesanan: 412 },
  { name: "Warung Bu Tini", omzet: 6200000, pesanan: 305 },
  { name: "Bakso Mas Bro", omzet: 5400000, pesanan: 268 },
  { name: "Geprek Bensu Mini", omzet: 4800000, pesanan: 224 },
];

const AdminDashboard = () => (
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
      <h2 className="font-bold mb-4">Top Toko Bulan Ini</h2>
      <div className="space-y-2">
        {tokoTop.map((t, i) => (
          <div key={t.name} className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50">
            <div className="h-8 w-8 rounded-full bg-primary-soft text-primary flex items-center justify-center font-bold text-sm">
              {i + 1}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm">{t.name}</p>
              <p className="text-xs text-muted-foreground">{t.pesanan} pesanan</p>
            </div>
            <span className="font-bold text-primary">{rupiah(t.omzet)}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default AdminDashboard;
