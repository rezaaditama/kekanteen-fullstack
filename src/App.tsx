import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "./store/auth";
import { CartProvider } from "./store/cart";
import { OrderProvider } from "./store/orders";
import { Layout } from "./components/Layout";
import { RequireRole } from "./components/RequireRole";
import Landing from "./pages/Landing";
import Auth from "./pages/Auth";
import Beranda from "./pages/Beranda";
import Toko from "./pages/Toko";
import Keranjang from "./pages/Keranjang";
import Checkout from "./pages/Checkout";
import Pesanan from "./pages/Pesanan";
import PesananDetail from "./pages/PesananDetail";
import Profil from "./pages/Profil";
import PenjualLayout from "./pages/penjual/PenjualLayout";
import PenjualDashboard from "./pages/penjual/PenjualDashboard";
import PenjualMenu from "./pages/penjual/PenjualMenu";
import PenjualPesananMasuk from "./pages/penjual/PenjualPesananMasuk";
import PenjualToko from "./pages/penjual/PenjualToko";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminToko from "./pages/admin/AdminToko";
import AdminPengguna from "./pages/admin/AdminPengguna";
import AdminTransaksi from "@/pages/admin/AdminTransaksi";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner position="top-center" />
      <AuthProvider>
        <CartProvider>
          <OrderProvider>
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/login" element={<Auth mode="login" />} />
                <Route path="/register" element={<Auth mode="register" />} />

                {/* Pembeli */}
                <Route element={<Layout />}>
                  <Route path="/beranda" element={<Beranda />} />
                  <Route path="/toko/:id" element={<Toko />} />
                  <Route path="/keranjang" element={<Keranjang />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/pesanan" element={<Pesanan />} />
                  <Route path="/pesanan/:id" element={<PesananDetail />} />
                  <Route path="/profil" element={<Profil />} />
                </Route>

                {/* Penjual */}
                <Route element={<RequireRole role="penjual" />}>
                  <Route path="/penjual" element={<PenjualLayout />}>
                    <Route index element={<PenjualDashboard />} />
                    <Route path="menu" element={<PenjualMenu />} />
                    <Route path="pesanan" element={<PenjualPesananMasuk />} />
                    <Route path="toko" element={<PenjualToko />} />
                  </Route>
                </Route>

                {/* Admin */}
                <Route element={<RequireRole role="admin" />}>
                  <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<AdminDashboard />} />
                    <Route path="toko" element={<AdminToko />} />
                    <Route path="pengguna" element={<AdminPengguna />} />
                    <Route path="transaksi" element={<AdminTransaksi />} />
                  </Route>
                </Route>

                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </OrderProvider>
        </CartProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
