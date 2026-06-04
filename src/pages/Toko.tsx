import { useParams, Link } from "react-router-dom";
import { menuItems, tokoList } from "@/data/menu";
import { MenuCard } from "@/components/MenuCard";
import { ArrowLeft } from "lucide-react";

const Toko = () => {
  const { id } = useParams();
  const toko = tokoList.find((t) => t.id === id);
  const items = menuItems.filter((m) => m.tokoId === id);

  if (!toko) return <div className="container py-20 text-center">Toko tidak ditemukan.</div>;

  return (
    <div className="container py-6 md:py-10">
      <Link to="/beranda" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft className="h-4 w-4" /> Kembali
      </Link>
      <div className="rounded-3xl bg-gradient-warm p-6 md:p-10 flex items-center gap-5">
        <div className="h-20 w-20 rounded-2xl bg-background flex items-center justify-center text-5xl shadow-card">
          {toko.emoji}
        </div>
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold">{toko.name}</h1>
          <p className="text-muted-foreground mt-1">{toko.desc}</p>
        </div>
      </div>
      <h2 className="mt-8 mb-4 text-xl font-bold">Menu ({items.length})</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {items.map((m) => <MenuCard key={m.id} item={m} />)}
      </div>
    </div>
  );
};

export default Toko;
