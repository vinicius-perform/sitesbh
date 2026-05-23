import { Link } from "react-router-dom";
import { Mail, MapPin, Instagram, Linkedin, Facebook } from "lucide-react";
import { Logo } from "./Logo";

export const Footer = () => {
  return (
    <footer className="relative bg-primary text-primary-foreground border-t border-accent/20 overflow-hidden">
      {/* Texture Grain */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22 opacity=%220.04%22/%3E%3C/svg%3E')] mix-blend-overlay pointer-events-none" />
      
      {/* Top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[400px] bg-[radial-gradient(ellipse_at_top,hsl(var(--brand-aqua)/0.15),transparent_70%)] pointer-events-none blur-3xl" />
      
      <div className="container py-20 md:py-24 relative z-10">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="space-y-4">
            <div className="[&_a]:text-primary-foreground">
              <Logo variant="light" />
            </div>
            <p className="text-sm text-primary-foreground/70 leading-relaxed max-w-xs font-light">
              Sociedade Brasileira de Harmonização — referência nacional em ciência, ética e excelência médica na harmonização.
            </p>
            <div className="flex gap-3 pt-2">
              {[Instagram, Linkedin, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="h-9 w-9 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-accent hover:text-accent-foreground hover:border-accent transition-smooth"
                  aria-label="social"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-accent mb-6 font-sans">Institucional</p>
            <ul className="space-y-3 text-sm text-primary-foreground/75 font-light">
              <li><Link to="/quem-somos" className="hover:text-accent transition-smooth">Quem Somos</Link></li>
              <li><Link to="/legislacao" className="hover:text-accent transition-smooth">Legislação & Ética</Link></li>
              <li><Link to="/publicacoes" className="hover:text-accent transition-smooth">Publicações</Link></li>
              <li><Link to="/eventos" className="hover:text-accent transition-smooth">Eventos</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-accent mb-6 font-sans">Acesso Rápido</p>
            <ul className="space-y-3 text-sm text-primary-foreground/75 font-light">
              <li><Link to="/seja-associado" className="hover:text-accent transition-smooth">Seja um Associado</Link></li>
              <li><Link to="/encontre-seu-medico" className="hover:text-accent transition-smooth">Encontre seu Médico</Link></li>
              <li><Link to="/area-restrita" className="hover:text-accent transition-smooth">Área Restrita</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-accent mb-6 font-sans">Contato</p>
            <div className="space-y-3 text-sm text-primary-foreground/75 font-light">
              <div className="flex items-center gap-2"><Mail className="h-4 w-4 text-accent" /> contato@sbharmonizacao.com.br</div>
              <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-accent" /> São Paulo — SP</div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-accent/15 flex flex-col md:flex-row justify-between gap-4 text-xs text-primary-foreground/55 font-light">
          <p>© {new Date().getFullYear()} Sociedade Brasileira de Harmonização. Todos os direitos reservados.</p>
          <p>Termos de Uso · Política de Privacidade</p>
        </div>
      </div>
    </footer>
  );
};