import { useOrders } from "@/store/orders";
import { rupiah } from "@/lib/format";
import { Link } from "react-router-dom";
import { Receipt, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const statusColor: Record<string, string> = {
  Diproses: "bg-warning/20 text-warning-foreground",
  "Siap Diambil": "bg-primary text-primary-foreground",
  Selesai: "bg-success/15 text-success",
};

const Pesanan = () => {
  const { orders } = useOrders();
  const aktif = orders.filter((o) => o.status !== "Selesai");
  const selesai = orders.filter((o) => o.status === "Selesai");

  if (orders.length === 0) {
    return (
      <div className="container py-20 text-center">
        <div className="mx-auto h-20 w-20 rounded-full bg-primary-soft flex items-center justify-center text-primary">
          <Receipt className="h-9 w-9" />
        </div>
        <h2 className="mt-5 text-xl font-bold">Belum ada pesanan</h2>
        <p className="text-muted-foreground mt-1">Pesanan kamu akan muncul di sini.</p>
        <Button asChild className="mt-6"><Link to="/beranda">Mulai Pesan</Link></Button>
      </div>
    );
  }

  const Section = ({ title, list }: { title: string; list: typeof orders }) =>
    list.length === 0 ? null : (
      <section>
        <h2 className="text-lg font-bold mb-3">{title}</h2>
        <div className="space-y-3">
          {list.map((o) => (
            <Link
              key={o.id}
              to={`/pesanan/${o.id}`}
              className="flex items-center gap-3 p-4 rounded-2xl bg-card border border-border/60 shadow-card hover:shadow-soft transition-base"
            >
              <div className="h-12 w-12 rounded-xl bg-primary-soft flex items-center justify-center text-primary shrink-0">
                <Receipt className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold">#{o.id}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColor[o.status]}`}>
                    {o.status}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {new Date(o.date).toLocaleString("id-ID")} • {o.lines.length} item
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-primary">{rupiah(o.total)}</p>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </Link>
          ))}
        </div>
      </section>
    );

  return (
    <div className="container py-6 md:py-10 space-y-8 max-w-3xl">
      <h1 className="text-2xl font-extrabold">Pesanan Saya</h1>
      <Section title="Pesanan Aktif" list={aktif} />
      <Section title="Riwayat" list={selesai} />
    </div>
  );
};

export default Pesanan;
