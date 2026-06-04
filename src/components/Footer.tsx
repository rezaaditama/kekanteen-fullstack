import { MapPin } from "lucide-react";
import { Logo } from "./Logo";

export const Footer = () => (
  <footer className="mt-16 border-t border-border/60 bg-muted/30">
    <div className="container py-10 grid gap-6 md:grid-cols-3">
      <div>
        <Logo />
        <p className="mt-3 text-sm text-muted-foreground max-w-xs">
          Platform digital kantin kampus Universitas Ibn Khaldun Bogor.
        </p>
      </div>
      <div className="text-sm">
        <h4 className="font-semibold mb-2">Lokasi Pengambilan</h4>
        <p className="text-muted-foreground flex items-start gap-2">
          <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
          Jl. Sholeh Iskandar, RT.01/RW.10, Tanah Sereal, Kota Bogor, Jawa Barat
        </p>
      </div>
      <div className="text-sm md:text-right text-muted-foreground self-end">
        © 2026 ke.kantin — All Rights Reserved
      </div>
    </div>
  </footer>
);
