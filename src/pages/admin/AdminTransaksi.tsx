import { rupiah } from "@/lib/format";

const trx = [
  { id: "KK001240", pembeli: "Reza A.", toko: "Warung Bu Tini", total: 36000, metode: "QRIS", waktu: "Hari ini, 10:24" },
  { id: "KK001239", pembeli: "Risma P.", toko: "Warung Bu Tini", total: 21000, metode: "E-Wallet", waktu: "Hari ini, 10:18" },
  { id: "KK001238", pembeli: "Tasya C.", toko: "Mie Ayam Pak Joko", total: 16000, metode: "Tunai", waktu: "Hari ini, 10:05" },
  { id: "KK001237", pembeli: "Zahra N.", toko: "Bakso Mas Bro", total: 23000, metode: "QRIS", waktu: "Hari ini, 09:52" },
  { id: "KK001236", pembeli: "Andi P.", toko: "Geprek Bensu Mini", total: 40000, metode: "E-Wallet", waktu: "Kemarin, 14:30" },
];

const AdminTransaksi = () => {
  const total = trx.reduce((s, t) => s + t.total, 0);
  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-gradient-warm p-5">
        <p className="text-sm text-muted-foreground">Total Transaksi (5 terbaru)</p>
        <p className="text-3xl font-extrabold text-primary mt-1">{rupiah(total)}</p>
      </div>
      <div className="rounded-2xl bg-card border border-border/60 shadow-card overflow-x-auto">
        <table className="w-full text-sm min-w-[600px]">
          <thead className="bg-muted/50 text-left">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Pembeli</th>
              <th className="px-4 py-3">Toko</th>
              <th className="px-4 py-3">Metode</th>
              <th className="px-4 py-3">Waktu</th>
              <th className="px-4 py-3 text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {trx.map((t) => (
              <tr key={t.id} className="border-t border-border hover:bg-muted/30">
                <td className="px-4 py-3 font-mono text-xs">#{t.id}</td>
                <td className="px-4 py-3">{t.pembeli}</td>
                <td className="px-4 py-3 text-muted-foreground">{t.toko}</td>
                <td className="px-4 py-3">{t.metode}</td>
                <td className="px-4 py-3 text-muted-foreground">{t.waktu}</td>
                <td className="px-4 py-3 text-right font-bold text-primary">{rupiah(t.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminTransaksi;
