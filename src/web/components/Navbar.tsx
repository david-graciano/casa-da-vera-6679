import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Sun, Moon, Menu, X, Home, LayoutDashboard, LogOut } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { useAuth } from "@/context/AuthContext";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { isAdmin, user, signOut } = useAuth();
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: "/", label: "Início" },
    { href: "/casa-baixo", label: "Casa de Baixo" },
    { href: "/casa-cima", label: "Casa de Cima" },
    { href: "/galeria", label: "Galeria" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 backdrop-blur-md bg-background/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full bg-[#FF385C] flex items-center justify-center shadow-lg shadow-[#FF385C]/30 group-hover:scale-110 transition-transform">
              <Home size={16} className="text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">
              Casa da <span className="text-[#FF385C]">Vera</span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  location === l.href
                    ? "bg-[#FF385C] text-white shadow-md shadow-[#FF385C]/30"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
              aria-label="Alternar tema"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Admin area — desktop */}
            {user && isAdmin ? (
              <div className="hidden md:flex items-center gap-1">
                <Link
                  href="/admin"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-full text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  <LayoutDashboard size={15} />
                  Painel
                </Link>
                <button
                  onClick={() => signOut()}
                  className="p-2 rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-red-500"
                  title="Sair"
                >
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <Link
                href="/admin/login"
                className="hidden md:flex items-center gap-1.5 px-3 py-2 rounded-full text-xs text-muted-foreground/60 hover:text-muted-foreground hover:bg-muted transition-colors"
                title="Área administrativa"
              >
                <LayoutDashboard size={13} />
                Admin
              </Link>
            )}

            <a
              href="https://wa.me/5512987063678"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-[#FF385C] text-white text-sm font-medium hover:bg-[#E31C5F] transition-colors shadow-md shadow-[#FF385C]/30"
            >
              Reservar
            </a>

            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="md:hidden p-2 rounded-full hover:bg-muted transition-colors"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-md">
          <div className="px-4 py-3 flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  location === l.href
                    ? "bg-[#FF385C] text-white"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {l.label}
              </Link>
            ))}

            <a
              href="https://wa.me/5512987063678"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 px-4 py-3 rounded-xl bg-[#FF385C] text-white text-sm font-medium text-center"
            >
              Reservar via WhatsApp
            </a>

            {/* Admin link no mobile */}
            {user && isAdmin ? (
              <div className="mt-1 flex gap-2">
                <Link
                  href="/admin"
                  onClick={() => setMenuOpen(false)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-border text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  <LayoutDashboard size={14} />
                  Painel Admin
                </Link>
                <button
                  onClick={() => { signOut(); setMenuOpen(false); }}
                  className="px-4 py-2.5 rounded-xl border border-border text-sm text-muted-foreground hover:text-red-500 hover:bg-red-500/10 transition-colors"
                >
                  <LogOut size={14} />
                </button>
              </div>
            ) : (
              <Link
                href="/admin/login"
                onClick={() => setMenuOpen(false)}
                className="mt-1 px-4 py-2.5 rounded-xl text-xs text-center text-muted-foreground/60 hover:text-muted-foreground hover:bg-muted transition-colors"
              >
                Área administrativa
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
