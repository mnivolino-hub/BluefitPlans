import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Dumbbell, LayoutDashboard, CreditCard, LogOut, Menu } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [location, setLocation] = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Check if user is authenticated
    fetch("/api/admin/me")
      .then((res) => {
        if (!res.ok) {
          setLocation("/admin/login");
        }
      })
      .catch(() => {
        setLocation("/admin/login");
      });
  }, [setLocation]);

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      toast({
        title: "Logout realizado",
        description: "Você saiu do painel administrativo.",
      });
      setLocation("/admin/login");
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível fazer logout.",
        variant: "destructive",
      });
    }
  };

  const menuItems = [
    { label: "Planos", icon: LayoutDashboard, path: "/admin" },
    { label: "Pagamentos", icon: CreditCard, path: "/admin/pagamentos" },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside
        className={`${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 fixed md:static inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transition-transform duration-300`}
      >
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-2">
            <Dumbbell className="w-8 h-8 text-[#007BFF]" />
            <span className="text-xl font-bold bg-gradient-to-r from-[#007BFF] to-[#00AEEF] bg-clip-text text-transparent">
              BlueFit Admin
            </span>
          </div>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.path}
              onClick={() => {
                setLocation(item.path);
                setIsMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${
                location === item.path
                  ? "bg-[#007BFF]/10 text-[#007BFF]"
                  : "hover:bg-muted"
              }`}
              data-testid={`nav-${item.label.toLowerCase()}`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border">
          <Button
            onClick={handleLogout}
            variant="outline"
            className="w-full"
            data-testid="button-logout"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sair
          </Button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        <header className="bg-card border-b border-border px-6 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              data-testid="button-toggle-menu"
            >
              <Menu className="w-5 h-5" />
            </Button>
            <h1 className="text-xl font-semibold">Painel Administrativo</h1>
          </div>
        </header>

        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
