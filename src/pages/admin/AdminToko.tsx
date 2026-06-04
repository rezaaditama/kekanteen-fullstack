import { tokoList } from "@/data/menu";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type Row = (typeof tokoList)[number] & { status: "Aktif" | "Pending" | "Nonaktif" };

const AdminToko = () => {
  const [rows, setRows] = useState<Row[]>(
    tokoList.map((t, i) => ({ ...t, status: i === 1 ? "Pending" : i === 4 ? "Nonaktif" : "Aktif" }))
  );
  const setStatus = (id: string, status: Row["status"]) => {
    setRows((p) => p.map((r) => (r.id === id ? { ...r, status } : r)));
    toast.success(`Status toko diperbarui: ${status}`);
  };

  return (
    <div className="rounded-2xl bg-card border border-border/60 shadow-card overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-muted/50 text-left">
          <tr>
            <th className="px-4 py-3">Toko</th>
            <th className="px-4 py-3 hidden md:table-cell">Deskripsi</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3 text-right">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-t border-border hover:bg-muted/30">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-lg bg-primary-soft flex items-center justify-center text-xl">{r.emoji}</div>
                  <span className="font-medium">{r.name}</span>
                </div>
              </td>
              <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">{r.desc}</td>
              <td className="px-4 py-3">
                <Badge variant={r.status === "Aktif" ? "default" : r.status === "Pending" ? "secondary" : "outline"}>
                  {r.status}
                </Badge>
              </td>
              <td className="px-4 py-3 text-right space-x-1">
                {r.status !== "Aktif" && (
                  <Button size="sm" variant="ghost" onClick={() => setStatus(r.id, "Aktif")}>
                    <CheckCircle2 className="h-4 w-4 mr-1 text-success" /> Aktifkan
                  </Button>
                )}
                {r.status === "Aktif" && (
                  <Button size="sm" variant="ghost" onClick={() => setStatus(r.id, "Nonaktif")} className="text-destructive">
                    <XCircle className="h-4 w-4 mr-1" /> Nonaktifkan
                  </Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminToko;
