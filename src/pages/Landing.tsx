import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";
import heroImg from "@/assets/hero-food.jpg";
import { ArrowRight, Smartphone, Store, Wallet } from "lucide-react";

const Landing = () => {
  return (
    <div className="min-h-screen bg-background">
      <header className="container flex h-16 items-center justify-between">
        <Logo to="/" />
        <div className="flex items-center gap-2">
          <Button variant="ghost" asChild><Link to="/login">Masuk</Link></Button>
          <Button asChild><Link to="/register">Daftar</Link></Button>
        </div>
      </header>

      <section className="container grid gap-10 lg:grid-cols-2 items-center py-10 lg:py-20">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-primary-soft text-primary text-xs font-semibold">
            Universitas Ibn Khaldun Bogor
          </span>
          <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
            Kantin Kampus, <br />
            <span className="text-primary">Sekarang Lebih Digital.</span>
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-md">
            Platform digital yang memudahkan mahasiswa menemukan makanan favorit
            dan membuka toko untuk menjangkau lebih banyak pelanggan.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button size="lg" asChild className="shadow-glow">
              <Link to="/register">Mulai Sekarang <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/beranda">Lihat Menu</Link>
            </Button>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-6 bg-gradient-warm rounded-[3rem] -z-10" />
          <img
            src={heroImg}
            alt="Aneka makanan kantin kampus"
            width={1536}
            height={1024}
            className="rounded-[2rem] shadow-soft w-full object-cover aspect-[4/3]"
          />
        </div>
      </section>

      <section className="container py-12 grid gap-5 sm:grid-cols-3">
        {[
          { icon: Smartphone, t: "Pre-Order Mudah", d: "Pesan dari kelas, ambil saat istirahat." },
          { icon: Store, t: "Banyak Toko", d: "Pilih dari berbagai kios kantin kampus." },
          { icon: Wallet, t: "Pembayaran Digital", d: "Bayar lewat e-wallet atau tunai di tempat." },
        ].map((f) => (
          <div key={f.t} className="rounded-2xl bg-card border border-border/60 p-6 shadow-card">
            <div className="h-11 w-11 rounded-xl bg-primary-soft text-primary flex items-center justify-center">
              <f.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-bold text-lg">{f.t}</h3>
            <p className="text-sm text-muted-foreground mt-1">{f.d}</p>
          </div>
        ))}
      </section>

      {/* Quick role access */}
      <section className="container py-12">
        <div className="rounded-3xl bg-gradient-warm p-8 md:p-10 grid md:grid-cols-3 gap-6 items-center">
          <div className="md:col-span-1">
            <h2 className="text-2xl md:text-3xl font-extrabold leading-tight">Punya kios di kantin?</h2>
            <p className="text-muted-foreground mt-2">Buka toko digital atau kelola sistem dengan mudah.</p>
          </div>
          <div className="md:col-span-2 grid sm:grid-cols-2 gap-3">
            <Link to="/login" className="rounded-2xl bg-background p-5 shadow-card hover:shadow-soft transition-base">
              <Store className="h-6 w-6 text-primary" />
              <h3 className="mt-2 font-bold">Masuk sebagai Penjual</h3>
              <p className="text-xs text-muted-foreground mt-1">Kelola menu, terima pesanan, atur toko.</p>
            </Link>
            <Link to="/login" className="rounded-2xl bg-background p-5 shadow-card hover:shadow-soft transition-base">
              <Wallet className="h-6 w-6 text-primary" />
              <h3 className="mt-2 font-bold">Masuk sebagai Admin</h3>
              <p className="text-xs text-muted-foreground mt-1">Pantau toko, pengguna, dan transaksi.</p>
            </Link>
          </div>
        </div>
      </section>

      <footer className="container py-10 text-center text-sm text-muted-foreground border-t border-border/60 mt-10">
        © 2026 ke.kantin — Universitas Ibn Khaldun Bogor
      </footer>
    </div>
  );
};

export default Landing;
