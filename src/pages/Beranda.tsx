import { useSearchParams, Link } from "react-router-dom";
import { menuItems, tokoList } from "@/data/menu";
import { MenuCard } from "@/components/MenuCard";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";

const categories = ["Semua", "Makanan", "Minuman", "Snack"] as const;

const Beranda = () => {
  const [params] = useSearchParams();
  const [q, setQ] = useState(params.get("q") || "");
  const [cat, setCat] = useState<(typeof categories)[number]>("Semua");

  const filtered = useMemo(() => {
    const ql = q.toLowerCase();
    return menuItems.filter(
      (m) =>
        (cat === "Semua" || m.category === cat) &&
        (ql === "" || m.name.toLowerCase().includes(ql) || m.toko.toLowerCase().includes(ql))
    );
  }, [q, cat]);

  return (
    <div className="container py-6 md:py-10">
      {/* Hero */}
      <section className="rounded-3xl bg-gradient-warm p-6 md:p-10 relative overflow-hidden">
        <h1 className="text-2xl md:text-4xl font-extrabold max-w-xl leading-tight">
          Apa yang ingin kamu makan hari ini?
        </h1>
        <p className="mt-2 text-muted-foreground max-w-lg">
          Temukan hidangan terbaik di setiap sudut kampus dengan satu sentuhan.
        </p>
        <div className="mt-5 relative max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari makanan atau toko..."
            className="pl-11 h-12 rounded-full bg-background border-transparent shadow-card"
          />
        </div>
      </section>

      {/* Toko */}
      <section className="mt-10">
        <h2 className="text-xl font-bold mb-4">Toko Pilihan</h2>
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 snap-x">
          {tokoList.map((t) => (
            <Link
              key={t.id}
              to={`/toko/${t.id}`}
              className="snap-start shrink-0 w-44 rounded-2xl bg-card border border-border/60 p-4 shadow-card hover:shadow-soft transition-base"
            >
              <div className="h-12 w-12 rounded-xl bg-primary-soft flex items-center justify-center text-2xl">
                {t.emoji}
              </div>
              <h3 className="mt-3 font-semibold text-sm">{t.name}</h3>
              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{t.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mt-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Daftar Menu</h2>
          <div className="flex gap-2 overflow-x-auto">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-base whitespace-nowrap ${
                  cat === c ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-secondary"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="text-center text-muted-foreground py-12">Tidak ada menu ditemukan.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((m) => <MenuCard key={m.id} item={m} />)}
          </div>
        )}
      </section>
    </div>
  );
};

export default Beranda;
