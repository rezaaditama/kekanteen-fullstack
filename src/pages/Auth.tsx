import { Link, useNavigate } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "sonner";
import { Role, useAuth } from "@/store/auth";
import { supabase } from "@/integrations/supabase/client";
import { ShoppingBag, Store, ShieldCheck } from "lucide-react";

const roles: { value: Role; label: string; desc: string; icon: typeof Store; redirect: string }[] = [
  { value: "pembeli", label: "Pembeli", desc: "Pesan makanan", icon: ShoppingBag, redirect: "/beranda" },
  { value: "penjual", label: "Penjual", desc: "Kelola toko", icon: Store, redirect: "/penjual" },
  { value: "admin", label: "Admin", desc: "Kelola sistem", icon: ShieldCheck, redirect: "/admin" },
];

const Auth = ({ mode }: { mode: "login" | "register" }) => {
  const isLogin = mode === "login";
  const nav = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<Role>("pembeli");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData(e.target as HTMLFormElement);
      const email = (fd.get("email") as string).trim();
      const password = fd.get("password") as string;
      const name = (fd.get("name") as string) || (role === "admin" ? "Admin UIKA" : role === "penjual" ? "Penjual" : "Mahasiswa");

      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin, data: { name, role } },
        });
        if (error) throw error;
        // ensure session exists (auto-confirm is on)
        await supabase.auth.signInWithPassword({ email, password }).catch(() => {});
      }
      login({ name, email, role });
      toast.success(isLogin ? "Berhasil masuk" : "Akun berhasil dibuat");
      nav(roles.find((r) => r.value === role)!.redirect);
    } catch (err: any) {
      toast.error(err.message ?? "Gagal masuk");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:flex bg-gradient-warm items-center justify-center p-12">
        <div className="max-w-md">
          <Logo to="/" />
          <h2 className="mt-8 text-4xl font-extrabold leading-tight">
            Selamat datang di <span className="text-primary">ke.kantin</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Pesan makanan favoritmu di kantin kampus UIKA Bogor tanpa perlu antri.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm">
          <div className="lg:hidden mb-6"><Logo to="/" /></div>
          <h1 className="text-2xl font-bold">{isLogin ? "Masuk" : "Daftar Akun"}</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {isLogin ? "Masuk untuk mulai memesan" : "Buat akun untuk memulai"}
          </p>

          {/* Role picker */}
          <div className="mt-5 grid grid-cols-3 gap-2">
            {roles.map((r) => (
              <button
                type="button"
                key={r.value}
                onClick={() => setRole(r.value)}
                className={`p-3 rounded-xl border text-left transition-base ${
                  role === r.value ? "border-primary bg-primary-soft" : "border-border hover:bg-muted"
                }`}
              >
                <r.icon className={`h-4 w-4 mb-1 ${role === r.value ? "text-primary" : "text-muted-foreground"}`} />
                <p className="text-xs font-semibold">{r.label}</p>
                <p className="text-[10px] text-muted-foreground leading-tight">{r.desc}</p>
              </button>
            ))}
          </div>

          <form onSubmit={submit} className="mt-5 space-y-4">
            {!isLogin && (
              <div className="space-y-1.5">
                <Label htmlFor="name">Nama Lengkap</Label>
                <Input id="name" name="name" required placeholder="Nama kamu" />
              </div>
            )}
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required placeholder={`${role}@uika-bogor.ac.id`} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Kata Sandi</Label>
              <Input id="password" name="password" type="password" required placeholder="••••••••" />
            </div>
            <Button type="submit" className="w-full" disabled={loading} size="lg">
              {loading ? "Memproses..." : isLogin ? `Masuk sebagai ${roles.find(r => r.value === role)!.label}` : "Daftar"}
            </Button>
          </form>

          <p className="mt-5 text-sm text-center text-muted-foreground">
            {isLogin ? "Belum punya akun? " : "Sudah punya akun? "}
            <Link to={isLogin ? "/register" : "/login"} className="text-primary font-semibold hover:underline">
              {isLogin ? "Daftar" : "Masuk"}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
