import { useCart } from "@/store/cart";
import { useOrders } from "@/store/orders";
import { rupiah } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useNavigate, Navigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "sonner";
import { Wallet, Banknote, CreditCard } from "lucide-react";

const metodes = [
  { id: "ewallet", label: "E-Wallet (OVO / GoPay / Dana)", icon: Wallet },
  { id: "qris", label: "QRIS", icon: CreditCard },
  { id: "tunai", label: "Tunai (bayar di tempat)", icon: Banknote },
];

const Checkout = () => {
  const { lines, total, clear } = useCart();
  const { add } = useOrders();
  const nav = useNavigate();
  const [metode, setMetode] = useState("ewallet");
  const [loading, setLoading] = useState(false);

  if (lines.length === 0) return <Navigate to="/keranjang" replace />;

  const fee = 2000;
  const grand = total + fee;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const order = add({ lines, total: grand, metode: metodes.find((m) => m.id === metode)!.label });
      clear();
      toast.success("Pesanan berhasil dibuat!");
      nav(`/pesanan/${order.id}`);
    }, 800);
  };

  return (
    <div className="container py-6 md:py-10">
      <h1 className="text-2xl font-extrabold mb-6">Checkout</h1>
      <form onSubmit={submit} className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          <section className="rounded-2xl bg-card border border-border/60 p-5 shadow-card space-y-4">
            <h2 className="font-bold">Data Pengambilan</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="name">Nama</Label>
                <Input id="name" defaultValue="Mahasiswa UIKA" required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="phone">No. HP</Label>
                <Input id="phone" type="tel" placeholder="08xxxxxxxxxx" required />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="note">Catatan (opsional)</Label>
              <Textarea id="note" placeholder="Pedas level 1, tanpa bawang, dll." rows={2} />
            </div>
          </section>

          <section className="rounded-2xl bg-card border border-border/60 p-5 shadow-card">
            <h2 className="font-bold mb-3">Metode Pembayaran</h2>
            <RadioGroup value={metode} onValueChange={setMetode} className="space-y-2">
              {metodes.map((m) => (
                <label
                  key={m.id}
                  htmlFor={m.id}
                  className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-base ${
                    metode === m.id ? "border-primary bg-primary-soft" : "border-border hover:bg-muted"
                  }`}
                >
                  <RadioGroupItem value={m.id} id={m.id} />
                  <m.icon className="h-5 w-5 text-primary" />
                  <span className="font-medium text-sm">{m.label}</span>
                </label>
              ))}
            </RadioGroup>
          </section>
        </div>

        <aside className="rounded-2xl bg-card border border-border/60 shadow-card p-5 space-y-3 self-start lg:sticky lg:top-24">
          <h2 className="font-bold">Ringkasan Pesanan</h2>
          <div className="space-y-2 max-h-60 overflow-auto">
            {lines.map((l) => (
              <div key={l.item.id} className="flex justify-between text-sm">
                <span className="truncate pr-2">{l.qty}× {l.item.name}</span>
                <span>{rupiah(l.item.price * l.qty)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-border pt-3 space-y-1.5 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{rupiah(total)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Biaya Layanan</span><span>{rupiah(fee)}</span></div>
          </div>
          <div className="border-t border-border pt-3 flex justify-between font-bold text-lg">
            <span>Total</span><span className="text-primary">{rupiah(grand)}</span>
          </div>
          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            {loading ? "Memproses..." : "Bayar Sekarang"}
          </Button>
        </aside>
      </form>
    </div>
  );
};

export default Checkout;
