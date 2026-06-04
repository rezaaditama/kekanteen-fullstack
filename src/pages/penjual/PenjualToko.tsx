import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { useState } from "react";
import { toast } from "sonner";

const PenjualToko = () => {
  const [open, setOpen] = useState(true);
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); toast.success("Profil toko disimpan"); }}
      className="max-w-2xl space-y-5"
    >
      <div className="rounded-2xl bg-card border border-border/60 shadow-card p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold">Status Toko</p>
            <p className="text-xs text-muted-foreground">Aktifkan untuk menerima pesanan baru</p>
          </div>
          <Switch checked={open} onCheckedChange={setOpen} />
        </div>
      </div>

      <div className="rounded-2xl bg-card border border-border/60 shadow-card p-5 space-y-4">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-2xl bg-primary-soft flex items-center justify-center text-3xl">🍳</div>
          <div>
            <p className="font-bold">Warung Bu Tini</p>
            <p className="text-xs text-muted-foreground">Bergabung sejak Februari 2026</p>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-1.5"><Label>Nama Toko</Label><Input defaultValue="Warung Bu Tini" /></div>
          <div className="space-y-1.5"><Label>No. HP</Label><Input defaultValue="081234567890" /></div>
        </div>
        <div className="space-y-1.5"><Label>Deskripsi</Label><Textarea defaultValue="Masakan rumahan favorit mahasiswa" rows={3} /></div>
        <div className="space-y-1.5"><Label>Jam Operasional</Label><Input defaultValue="07:00 - 16:00" /></div>
        <Button type="submit">Simpan Perubahan</Button>
      </div>
    </form>
  );
};

export default PenjualToko;
