import { menuItems } from "@/data/menu";
import { rupiah } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const PenjualMenu = () => {
  const [items, setItems] = useState(menuItems.filter((m) => m.tokoId === "t1"));

  const remove = (id: string) => {
    setItems((p) => p.filter((m) => m.id !== id));
    toast.success("Menu dihapus");
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{items.length} menu aktif</p>
        <Button onClick={() => toast.info("Form tambah menu (demo)")}>
          <Plus className="h-4 w-4 mr-1" /> Tambah Menu
        </Button>
      </div>

      <div className="rounded-2xl bg-card border border-border/60 shadow-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-left">
            <tr>
              <th className="px-4 py-3 font-semibold">Menu</th>
              <th className="px-4 py-3 font-semibold hidden md:table-cell">Kategori</th>
              <th className="px-4 py-3 font-semibold">Harga</th>
              <th className="px-4 py-3 font-semibold text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {items.map((m) => (
              <tr key={m.id} className="border-t border-border hover:bg-muted/30">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <img src={m.image} alt={m.name} className="h-10 w-10 rounded-lg object-cover" />
                    <span className="font-medium">{m.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">{m.category}</td>
                <td className="px-4 py-3 font-bold text-primary">{rupiah(m.price)}</td>
                <td className="px-4 py-3 text-right">
                  <Button size="icon" variant="ghost" onClick={() => toast.info("Edit (demo)")}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="ghost" onClick={() => remove(m.id)} className="text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr><td colSpan={4} className="px-4 py-12 text-center text-muted-foreground">Belum ada menu.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PenjualMenu;
