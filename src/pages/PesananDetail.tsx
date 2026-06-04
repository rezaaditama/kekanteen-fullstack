import { useParams, Link, Navigate } from "react-router-dom";
import { useOrders } from "@/store/orders";
import { rupiah } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Clock, PackageCheck, ArrowLeft } from "lucide-react";

const steps = [
  { key: "Diproses", label: "Pesanan Diproses", icon: Clock },
  { key: "Siap Diambil", label: "Siap Diambil", icon: PackageCheck },
  { key: "Selesai", label: "Selesai", icon: CheckCircle2 },
] as const;

const PesananDetail = () => {
  const { id } = useParams();
  const { orders, advance } = useOrders();
  const order = orders.find((o) => o.id === id);

  if (!order) return <Navigate to="/pesanan" replace />;

  const currentStep = steps.findIndex((s) => s.key === order.status);

  return (
    <div className="container py-6 md:py-10 max-w-2xl">
      <Link to="/pesanan" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft className="h-4 w-4" /> Kembali
      </Link>

      <div className="rounded-2xl bg-gradient-warm p-6 text-center">
        <p className="text-sm text-muted-foreground">Nomor Pesanan</p>
        <p className="text-2xl font-extrabold mt-1">#{order.id}</p>
        <p className="text-sm mt-2">{new Date(order.date).toLocaleString("id-ID")}</p>
      </div>

      {/* Status tracker */}
      <div className="mt-6 rounded-2xl bg-card border border-border/60 shadow-card p-5">
        <h2 className="font-bold mb-4">Status Pesanan</h2>
        <div className="flex justify-between relative">
          <div className="absolute top-5 left-5 right-5 h-0.5 bg-border -z-0" />
          <div
            className="absolute top-5 left-5 h-0.5 bg-primary -z-0 transition-all"
            style={{ width: `calc(${(currentStep / (steps.length - 1)) * 100}% - ${currentStep === steps.length - 1 ? "2.5rem" : "0px"})` }}
          />
          {steps.map((s, i) => {
            const done = i <= currentStep;
            return (
              <div key={s.key} className="flex flex-col items-center gap-2 z-10">
                <div className={`h-10 w-10 rounded-full flex items-center justify-center border-2 ${
                  done ? "bg-primary border-primary text-primary-foreground" : "bg-card border-border text-muted-foreground"
                }`}>
                  <s.icon className="h-5 w-5" />
                </div>
                <span className={`text-xs font-medium text-center ${done ? "text-foreground" : "text-muted-foreground"}`}>
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>
        {order.status !== "Selesai" && (
          <Button variant="outline" size="sm" className="w-full mt-5" onClick={() => advance(order.id)}>
            Simulasi: lanjut status
          </Button>
        )}
      </div>

      {/* Items */}
      <div className="mt-6 rounded-2xl bg-card border border-border/60 shadow-card p-5">
        <h2 className="font-bold mb-3">Detail Pesanan</h2>
        <div className="space-y-3">
          {order.lines.map((l) => (
            <div key={l.item.id} className="flex gap-3">
              <img src={l.item.image} alt={l.item.name} className="h-14 w-14 rounded-lg object-cover" />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate">{l.item.name}</p>
                <p className="text-xs text-muted-foreground">{l.qty} × {rupiah(l.item.price)}</p>
              </div>
              <span className="font-semibold text-sm">{rupiah(l.qty * l.item.price)}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-border mt-4 pt-3 space-y-1.5 text-sm">
          <div className="flex justify-between"><span className="text-muted-foreground">Pembayaran</span><span>{order.metode}</span></div>
          <div className="flex justify-between font-bold text-base pt-1"><span>Total</span><span className="text-primary">{rupiah(order.total)}</span></div>
        </div>
      </div>
    </div>
  );
};

export default PesananDetail;
