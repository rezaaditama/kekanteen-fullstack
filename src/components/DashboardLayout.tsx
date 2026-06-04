import { Outlet, NavLink, useNavigate } from "react-router-dom";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger, SidebarHeader, SidebarFooter,
} from "@/components/ui/sidebar";
import { Logo } from "./Logo";
import { LucideIcon, LogOut } from "lucide-react";
import { Button } from "./ui/button";
import { useAuth } from "@/store/auth";
import { toast } from "sonner";

export type DashItem = { title: string; url: string; icon: LucideIcon };

export const DashboardLayout = ({ items, title }: { items: DashItem[]; title: string }) => {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const doLogout = () => { logout(); toast.success("Berhasil keluar"); nav("/"); };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-muted/30">
        <Sidebar collapsible="icon">
          <SidebarHeader className="border-b border-sidebar-border h-16 flex items-center px-3">
            <Logo to="/" />
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu>
                  {items.map((item) => (
                    <SidebarMenuItem key={item.url}>
                      <SidebarMenuButton asChild>
                        <NavLink
                          to={item.url}
                          end
                          className={({ isActive }) =>
                            `flex items-center gap-2 ${isActive ? "bg-primary-soft text-primary font-semibold" : ""}`
                          }
                        >
                          <item.icon className="h-4 w-4" />
                          <span>{item.title}</span>
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter className="border-t border-sidebar-border p-3">
            <div className="flex items-center gap-2 px-1">
              <div className="h-8 w-8 rounded-full bg-gradient-primary text-primary-foreground flex items-center justify-center text-sm font-bold shrink-0">
                {user?.name.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
                <p className="text-xs font-semibold truncate">{user?.name}</p>
                <p className="text-[10px] text-muted-foreground truncate capitalize">{user?.role}</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={doLogout} className="w-full justify-start mt-2 text-muted-foreground hover:text-destructive">
              <LogOut className="h-4 w-4" />
              <span className="group-data-[collapsible=icon]:hidden">Keluar</span>
            </Button>
          </SidebarFooter>
        </Sidebar>

        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-16 border-b border-border bg-background flex items-center px-4 gap-3 sticky top-0 z-30">
            <SidebarTrigger />
            <h1 className="font-bold text-lg">{title}</h1>
          </header>
          <main className="flex-1 p-4 md:p-6"><Outlet /></main>
        </div>
      </div>
    </SidebarProvider>
  );
};
