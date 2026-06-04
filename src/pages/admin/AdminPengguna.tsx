import { Badge } from "@/components/ui/badge";

const users = [
  { name: "Reza Aditama", email: "reza@uika-bogor.ac.id", role: "Pembeli", joined: "12 Feb 2026" },
  { name: "Risma Puspita Sari", email: "risma@uika-bogor.ac.id", role: "Pembeli", joined: "13 Feb 2026" },
  { name: "Tasya Cantika", email: "tasya@uika-bogor.ac.id", role: "Pembeli", joined: "14 Feb 2026" },
  { name: "Zahra Nur Amalia", email: "zahra@uika-bogor.ac.id", role: "Pembeli", joined: "15 Feb 2026" },
  { name: "Bu Tini", email: "butini@uika-bogor.ac.id", role: "Penjual", joined: "10 Jan 2026" },
  { name: "Pak Joko", email: "joko@uika-bogor.ac.id", role: "Penjual", joined: "10 Jan 2026" },
  { name: "Admin UIKA", email: "admin@uika-bogor.ac.id", role: "Admin", joined: "01 Jan 2026" },
];

const AdminPengguna = () => (
  <div className="rounded-2xl bg-card border border-border/60 shadow-card overflow-hidden">
    <table className="w-full text-sm">
      <thead className="bg-muted/50 text-left">
        <tr>
          <th className="px-4 py-3">Nama</th>
          <th className="px-4 py-3 hidden md:table-cell">Email</th>
          <th className="px-4 py-3">Role</th>
          <th className="px-4 py-3 hidden sm:table-cell">Bergabung</th>
        </tr>
      </thead>
      <tbody>
        {users.map((u) => (
          <tr key={u.email} className="border-t border-border hover:bg-muted/30">
            <td className="px-4 py-3 font-medium flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-gradient-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                {u.name.charAt(0)}
              </div>
              {u.name}
            </td>
            <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">{u.email}</td>
            <td className="px-4 py-3">
              <Badge variant={u.role === "Admin" ? "default" : u.role === "Penjual" ? "secondary" : "outline"}>
                {u.role}
              </Badge>
            </td>
            <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">{u.joined}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default AdminPengguna;
