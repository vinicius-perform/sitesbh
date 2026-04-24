import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const mainLinks = [
  { to: "/", label: "Início" },
  { to: "/quem-somos", label: "Quem Somos" },
  { to: "/encontre-seu-medico", label: "Encontre seu Médico" },
  { to: "/clube-de-beneficios", label: "Clube de Benefícios" },
  { to: "/legislacao", label: "Legislação & Ética" },
];

const moreLinks = [
  { to: "/publicacoes", label: "Publicações" },
  { to: "/eventos", label: "Eventos" },
  { to: "/area-restrita", label: "Área Restrita" },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="bg-primary text-primary-foreground/80 text-xs">
        <div className="container flex items-center justify-between py-2">
          <span>contato@sbh.com.br</span>
          <span className="hidden sm:inline">Excelência médica em harmonização</span>
        </div>
      </div>
      <div className="bg-background/95 backdrop-blur border-b border-border">
        <div className="container flex h-24 md:h-28 items-center justify-between">
          <Logo />
          <nav className="hidden lg:flex items-center gap-1">
            {mainLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `px-4 py-2 text-sm font-medium rounded-md transition-smooth hover:text-primary ${
                    isActive ? "text-primary" : "text-foreground/70"
                  }`
                }
                end={link.to === "/"}
              >
                {link.label}
              </NavLink>
            ))}
            <DropdownMenu>
              <DropdownMenuTrigger className="px-4 py-2 text-sm font-medium rounded-md text-foreground/70 hover:text-primary transition-smooth flex items-center gap-1 outline-none">
                Mais <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                {moreLinks.map((link) => (
                  <DropdownMenuItem key={link.to} asChild>
                    <Link to={link.to}>{link.label}</Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>
          <div className="hidden lg:block">
            <Button asChild variant="hero" size="lg">
              <Link to="/seja-associado">Seja um Associado</Link>
            </Button>
          </div>
          <button
            className="lg:hidden p-2 text-primary"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        {open && (
          <div className="lg:hidden border-t border-border bg-background animate-fade-in">
            <div className="container py-4 flex flex-col gap-1">
              {[...mainLinks, ...moreLinks].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={`px-4 py-3 text-sm font-medium rounded-md ${
                    pathname === link.to ? "bg-secondary text-primary" : "text-foreground/80"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Button asChild variant="hero" className="mt-3">
                <Link to="/seja-associado" onClick={() => setOpen(false)}>
                  Seja um Associado
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};