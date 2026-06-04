import { UtensilsCrossed } from "lucide-react";
import { Link } from "react-router-dom";

export const Logo = ({ to = "/beranda" }: { to?: string }) => (
  <Link to={to} className="flex items-center gap-2 font-extrabold text-xl">
    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow">
      <UtensilsCrossed className="h-5 w-5" />
    </span>
    <span className="tracking-tight">
      ke<span className="text-primary">.</span>kantin
    </span>
  </Link>
);
