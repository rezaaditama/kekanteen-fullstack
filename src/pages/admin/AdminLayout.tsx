import { LayoutDashboard, Store, Users, Receipt } from "lucide-react";
import { DashboardLayout } from "@/components/DashboardLayout";

export const adminNav = [
  { title: "Dashboard", url: "/admin", icon: LayoutDashboard },
  { title: "Toko", url: "/admin/toko", icon: Store },
  { title: "Pengguna", url: "/admin/pengguna", icon: Users },
  { title: "Transaksi", url: "/admin/transaksi", icon: Receipt },
];

const AdminLayout = () => <DashboardLayout items={adminNav} title="Dashboard Admin" />;
export default AdminLayout;
