import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Mail, MapPin, Instagram } from "lucide-react";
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
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 z-50 w-full">
      {/* Slim institutional top bar */}
      <div className="hidden md:block bg-primary/40 backdrop-blur-md text-primary-foreground/70 border-b border-white/5">
        <div className="container flex h-9 items-center justify-between text-[11px] font-sans tracking-wider">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2"><Mail className="h-3 w-3 text-accent" /> contato@sbharmonizacao.com.br</span>
            <span className="hidden lg:flex items-center gap-2"><MapPin className="h-3 w-3 text-accent" /> São Paulo · Brasil</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="uppercase tracking-[0.3em] text-accent/80 text-[10px]">Sociedade Brasileira de Harmonização</span>
            <Instagram className="h-3.5 w-3.5 text-accent hover:text-primary-foreground transition-smooth cursor-pointer" />
          </div>
        </div>
      </div>

      <div className={`border-b transition-smooth ${scrolled || open ? "border-white/10 bg-primary/40 shadow-elegant backdrop-blur-xl" : "border-white/5 bg-primary/20 backdrop-blur-md"}`}>
        <div className="container flex h-20 items-center justify-between">
          <Logo variant="light" />
          <nav className="hidden lg:flex items-center gap-1">
            {mainLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `px-3.5 py-2 text-[13px] font-sans font-medium tracking-wide transition-smooth hover:text-accent ${
                    isActive ? "text-accent" : "text-primary-foreground/75"
                  }`
                }
                end={link.to === "/"}
              >
                {link.label}
              </NavLink>
            ))}
            <DropdownMenu>
              <DropdownMenuTrigger className="px-3.5 py-2 text-[13px] font-sans font-medium tracking-wide text-primary-foreground/75 hover:text-accent transition-smooth flex items-center gap-1 outline-none">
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
            <Button asChild variant="gold" size="lg">
              <Link to="/seja-associado">Seja um Associado</Link>
            </Button>
          </div>
          <button
            className="lg:hidden p-2 text-accent"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        {open && (
          <div className="lg:hidden border-t border-accent/20 bg-primary/98 animate-fade-in">
            <div className="container py-4 flex flex-col gap-1">
              {[...mainLinks, ...moreLinks].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={`px-4 py-3 text-sm font-medium rounded-xl ${
                    pathname === link.to ? "bg-primary-foreground/10 text-accent" : "text-primary-foreground/80"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Button asChild variant="gold" className="mt-3">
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