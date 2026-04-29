import { Link } from "react-router-dom";
import { Mail, MapPin, Instagram, Linkedin, Facebook } from "lucide-react";
import { Logo } from "./Logo";

export const Footer = () => {
  return (
    <footer className="bg-primary-soft text-primary-foreground border-t border-primary-foreground/10">
      <div className="container py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="space-y-4">
            <div className="[&_a]:text-primary-foreground">
              <Logo variant="light" />
            </div>
            <p className="text-sm text-primary-foreground/70 leading-relaxed max-w-xs">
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
            <h4 className="font-serif text-lg mb-5 text-accent">Institucional</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li><Link to="/quem-somos" className="hover:text-accent transition-smooth">Quem Somos</Link></li>
              <li><Link to="/legislacao" className="hover:text-accent transition-smooth">Legislação & Ética</Link></li>
              <li><Link to="/publicacoes" className="hover:text-accent transition-smooth">Publicações</Link></li>
              <li><Link to="/eventos" className="hover:text-accent transition-smooth">Eventos</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-5 text-accent">Acesso Rápido</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li><Link to="/seja-associado" className="hover:text-accent transition-smooth">Seja um Associado</Link></li>
              <li><Link to="/encontre-seu-medico" className="hover:text-accent transition-smooth">Encontre seu Médico</Link></li>
              <li><Link to="/area-restrita" className="hover:text-accent transition-smooth">Área Restrita</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-5 text-accent">Contato</h4>
            <div className="mt-6 space-y-2 text-sm text-primary-foreground/70">
              <div className="flex items-center gap-2"><Mail className="h-4 w-4 text-accent" /> contato@sbh.com.br</div>
              <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-accent" /> São Paulo — SP</div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between gap-4 text-xs text-primary-foreground/60">
          <p>© {new Date().getFullYear()} Sociedade Brasileira de Harmonização. Todos os direitos reservados.</p>
          <p>Termos de Uso · Política de Privacidade</p>
        </div>
      </div>
    </footer>
  );
};