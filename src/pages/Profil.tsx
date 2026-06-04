import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "sonner";
import { LogOut, User } from "lucide-react";
import { useAuth } from "@/store/auth";
import { supabase } from "@/integrations/supabase/client";

const Profil = () => {
  const nav = useNavigate();
  const { user, login, logout } = useAuth();
  const [name, setName] = useState(user?.name ?? "Mahasiswa UIKA");
  const [email, setEmail] = useState(user?.email ?? "user@uika-bogor.ac.id");
  const [edit, setEdit] = useState(false);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    login({ name, email, role: user?.role ?? "pembeli" });
    toast.success("Profil diperbarui");
    setEdit(false);
  };

  const doLogout = async () => {
    await supabase.auth.signOut().catch(() => {});
    logout();
    toast.success("Berhasil keluar");
    nav("/");
  };

  return (
    <div className="container py-6 md:py-10 max-w-2xl">
      <h1 className="text-2xl font-extrabold mb-6">Profil Saya</h1>

      <div className="rounded-2xl bg-card border border-border/60 shadow-card p-6">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-gradient-primary text-primary-foreground flex items-center justify-center text-2xl font-bold">
            {name.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="font-bold text-lg truncate">{name}</h2>
            <p className="text-sm text-muted-foreground truncate">{email}</p>
            <p className="text-xs text-primary capitalize mt-0.5">{user?.role ?? "tamu"}</p>
          </div>
        </div>

        <form onSubmit={save} className="mt-6 space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="name">Nama</Label>
            <Input id="name" disabled={!edit} value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" disabled={!edit} value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="flex gap-2">
            {edit ? (
              <>
                <Button type="submit">Simpan</Button>
                <Button type="button" variant="outline" onClick={() => setEdit(false)}>Batal</Button>
              </>
            ) : (
              <Button type="button" onClick={() => setEdit(true)}><User className="h-4 w-4 mr-2" />Edit Profil</Button>
            )}
          </div>
        </form>
      </div>

      <Button variant="outline" className="w-full mt-4 text-destructive hover:text-destructive" onClick={doLogout}>
        <LogOut className="h-4 w-4 mr-2" /> Keluar
      </Button>
    </div>
  );
};

export default Profil;
