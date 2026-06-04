import { Link, NavLink, useNavigate } from "react-router-dom";
import { Logo } from "./Logo";
import { Search, ShoppingCart, User, Receipt, Home } from "lucide-react";
import { useCart } from "@/store/cart";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

const links = [
  { to: "/beranda", label: "Beranda", icon: Home },
  { to: "/pesanan", label: "Pesanan", icon: Receipt },
  { to: "/profil", label: "Profil", icon: User },
];

export const Navbar = () => {
  const { count } = useCart();
  const nav = useNavigate();
  const [q, setQ] = useState("");

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="container flex h-16 items-center gap-3 md:gap-6">
        <Logo />
        <nav className="hidden md:flex items-center gap-1 ml-2">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-sm font-medium transition-base ${
                  isActive ? "bg-primary-soft text-primary" : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <form
          onSubmit={(e) => { e.preventDefault(); nav(`/beranda?q=${encodeURIComponent(q)}`); }}
          className="hidden sm:flex flex-1 max-w-sm ml-auto relative"
        >
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari makanan..."
            className="pl-9 rounded-full bg-muted/60 border-transparent focus-visible:bg-background"
          />
        </form>

        <Link
          to="/keranjang"
          className="relative ml-auto sm:ml-0 inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-muted transition-base"
          aria-label="Keranjang"
        >
          <ShoppingCart className="h-5 w-5" />
          {count > 0 && (
            <Badge className="absolute -top-1 -right-1 h-5 min-w-5 rounded-full p-0 flex items-center justify-center text-[10px] bg-primary">
              {count}
            </Badge>
          )}
        </Link>
      </div>

      {/* mobile bottom-tab style top row */}
      <nav className="md:hidden flex border-t border-border/60">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            className={({ isActive }) =>
              `flex-1 py-2.5 text-center text-xs font-medium flex flex-col items-center gap-0.5 ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`
            }
          >
            <l.icon className="h-4 w-4" />
            {l.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
};
