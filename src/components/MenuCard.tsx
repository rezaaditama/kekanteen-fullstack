import { MenuItem } from "@/data/menu";
import { rupiah } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Plus, Star } from "lucide-react";
import { useCart } from "@/store/cart";
import { toast } from "sonner";

export const MenuCard = ({ item }: { item: MenuItem }) => {
  const { add } = useCart();
  return (
    <div className="group rounded-2xl bg-card shadow-card hover:shadow-soft transition-base overflow-hidden border border-border/60">
      <div className="aspect-square overflow-hidden bg-muted">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover group-hover:scale-105 transition-base"
        />
      </div>
      <div className="p-3">
        <p className="text-xs text-muted-foreground truncate">{item.toko}</p>
        <h3 className="mt-0.5 font-semibold text-sm leading-tight line-clamp-2 min-h-[2.5rem]">{item.name}</h3>
        <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
          <Star className="h-3 w-3 fill-warning text-warning" /> {item.rating}
        </div>
        <div className="mt-2 flex items-center justify-between gap-2">
          <span className="font-bold text-primary text-sm">{rupiah(item.price)}</span>
          <Button
            size="icon"
            className="h-8 w-8 rounded-full shrink-0"
            onClick={() => { add(item); toast.success(`${item.name} ditambahkan`); }}
            aria-label={`Tambah ${item.name}`}
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};
