import { useCart } from "@/store/cart";
import { rupiah } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Keranjang = () => {
  const { lines, setQty, remove, total } = useCart();
  const nav = useNavigate();

  if (lines.length === 0) {
    return (
      <div className="container py-20 text-center">
        <div className="mx-auto h-20 w-20 rounded-full bg-primary-soft flex items-center justify-center text-primary">
          <ShoppingBag className="h-9 w-9" />
        </div>
        <h2 className="mt-5 text-xl font-bold">Keranjang kosong</h2>
        <p className="text-muted-foreground mt-1">Yuk pilih menu favoritmu dulu!</p>
        <Button asChild className="mt-6"><Link to="/beranda">Lihat Menu</Link></Button>
      </div>
    );
  }

  return (
    <div className="container py-6 md:py-10 grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-3">
        <h1 className="text-2xl font-extrabold mb-2">Keranjang Saya</h1>
        {lines.map((l) => (
          <div key={l.item.id} className="flex gap-3 p-3 rounded-2xl bg-card border border-border/60 shadow-card">
            <img src={l.item.image} alt={l.item.name} className="h-20 w-20 rounded-xl object-cover" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground">{l.item.toko}</p>
              <h3 className="font-semibold truncate">{l.item.name}</h3>
              <p className="text-primary font-bold mt-1">{rupiah(l.item.price)}</p>
            </div>
            <div className="flex flex-col items-end justify-between">
              <button onClick={() => remove(l.item.id)} className="text-muted-foreground hover:text-destructive">
                <Trash2 className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-2">
                <Button size="icon" variant="outline" className="h-8 w-8 rounded-full" onClick={() => setQty(l.item.id, l.qty - 1)}>
                  <Minus className="h-3.5 w-3.5" />
                </Button>
                <span className="w-6 text-center font-semibold text-sm">{l.qty}</span>
                <Button size="icon" className="h-8 w-8 rounded-full" onClick={() => setQty(l.item.id, l.qty + 1)}>
                  <Plus className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <aside className="lg:sticky lg:top-24 self-start rounded-2xl bg-card border border-border/60 shadow-card p-5 space-y-3">
        <h2 className="font-bold text-lg">Ringkasan</h2>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span><span>{rupiah(total)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Biaya Layanan</span><span>{rupiah(2000)}</span>
        </div>
        <div className="border-t border-border pt-3 flex justify-between font-bold text-lg">
          <span>Total</span><span className="text-primary">{rupiah(total + 2000)}</span>
        </div>
        <Button size="lg" className="w-full" onClick={() => nav("/checkout")}>Checkout</Button>
      </aside>
    </div>
  );
};

export default Keranjang;
