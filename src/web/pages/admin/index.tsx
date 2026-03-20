import { useState } from "react";
import { useLocation } from "wouter";
import { Images, Sparkles, LogOut, Home, LayoutDashboard, ChevronRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { AdminPhotos } from "./photos";
import { AdminComodidades } from "./comodidades";

type Tab = "photos" | "comodidades";

export default function AdminPanel() {
  const { user, isAdmin, loading, signOut } = useAuth();
  const [, navigate] = useLocation();
  const [tab, setTab] = useState<Tab>("photos");

  // Loading
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="w-8 h-8 border-2 border-[#FF385C]/30 border-t-[#FF385C] rounded-full animate-spin" />
      </div>
    );
  }

  // Not authenticated or not admin
  if (!user || !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-5xl mb-4">🔒</div>
          <h2 className="text-xl font-bold mb-2">Acesso restrito</h2>
          <p className="text-muted-foreground mb-6">Você precisa fazer login como administrador.</p>
          <button
            onClick={() => navigate("/admin/login")}
            className="px-6 py-2.5 rounded-full bg-[#FF385C] text-white font-semibold hover:bg-[#E31C5F] transition-colors"
          >
            Ir para o login
          </button>
        </div>
      </div>
    );
  }

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const TABS = [
    { id: "photos" as Tab, label: "Fotos", icon: Images },
    { id: "comodidades" as Tab, label: "Comodidades", icon: Sparkles },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b border-border/50 bg-background/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#FF385C] flex items-center justify-center">
              <LayoutDashboard size={15} className="text-white" />
            </div>
            <div>
              <span className="font-bold text-sm">Painel Admin</span>
              <span className="text-muted-foreground text-xs ml-2 hidden sm:inline">Casa da Vera</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <Home size={14} />
              Ver site
            </a>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm text-muted-foreground hover:text-red-500 hover:bg-red-500/10 transition-colors"
            >
              <LogOut size={14} />
              <span className="hidden sm:inline">Sair</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-6">
          <span>Admin</span>
          <ChevronRight size={12} />
          <span className="text-foreground font-medium">
            {TABS.find((t) => t.id === tab)?.label}
          </span>
        </div>

        {/* Tab navigation */}
        <div className="flex gap-2 mb-8 border-b border-border/50 pb-0">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-all ${
                tab === id
                  ? "border-[#FF385C] text-[#FF385C]"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
        </div>

        {/* Content */}
        {tab === "photos" && <AdminPhotos />}
        {tab === "comodidades" && <AdminComodidades />}
      </main>
    </div>
  );
}
