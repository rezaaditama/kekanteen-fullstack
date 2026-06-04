import { LayoutDashboard, UtensilsCrossed, Receipt, Store } from "lucide-react";
import { DashboardLayout } from "@/components/DashboardLayout";

export const penjualNav = [
  { title: "Dashboard", url: "/penjual", icon: LayoutDashboard },
  { title: "Menu Saya", url: "/penjual/menu", icon: UtensilsCrossed },
  { title: "Pesanan Masuk", url: "/penjual/pesanan", icon: Receipt },
  { title: "Profil Toko", url: "/penjual/toko", icon: Store },
];

const PenjualLayout = () => <DashboardLayout items={penjualNav} title="Dashboard Penjual" />;
export default PenjualLayout;
