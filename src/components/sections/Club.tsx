import { Crown, Microscope, Trophy, Network, Shield, Medal } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const items = [
  { icon: Microscope, title: "Atualizações Científicas", desc: "Conteúdos baseados em evidências e protocolos inovadores." },
  { icon: Trophy, title: "Cursos & Fellowships", desc: "Capacitações com foco em técnicas avançadas." },
  { icon: Network, title: "Networking de Referência", desc: "Conexão com líderes da harmonização médica." },
  { icon: Shield, title: "Apoio Jurídico & Ético", desc: "Conformidade com as normas do CFM." },
  { icon: Medal, title: "Selo de Associado SBH", desc: "Credibilidade que fortalece sua atuação." },
  { icon: Crown, title: "Eventos e Congressos", desc: "Encontros de alto nível, nacionais e internacionais." },
];

import { BodySymbol } from "@/components/brand/BodySymbol";

export const Club = () => (
  <section className="py-28 md:py-40 bg-primary text-primary-foreground relative overflow-hidden">
    <BodySymbol className="absolute -left-24 top-10 h-[140%] w-auto text-accent/8 pointer-events-none" />
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,hsl(var(--accent)/0.08),transparent_55%)]" />
    <div className="container relative">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <div className="flex items-center justify-center gap-4 mb-6">
          <span className="gold-rule" />
          <p className="text-accent/80 text-[11px] uppercase tracking-[0.35em]">Exclusivo para Associados</p>
          <span className="gold-rule" />
        </div>
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
          Clube de Benefícios <em className="not-italic text-accent">SBH</em>
        </h2>
        <p className="mt-6 text-primary-foreground/72 text-lg font-light leading-relaxed">
          Um ecossistema exclusivo para ampliar conhecimento, networking e oportunidades profissionais.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-accent/15 border border-accent/15">
        {items.map((item) => (
          <div
            key={item.title}
            className="group relative bg-primary p-10 hover:bg-primary-soft transition-smooth"
          >
            <div className="flex items-center justify-center h-14 w-14 mb-8 border border-accent/50 rounded-full group-hover:bg-accent transition-smooth">
              <item.icon className="h-6 w-6 text-accent group-hover:text-accent-foreground transition-smooth" strokeWidth={1.4} />
            </div>
            <h3 className="font-serif text-2xl mb-3 leading-tight">{item.title}</h3>
            <p className="text-primary-foreground/68 text-[15px] leading-relaxed font-light">{item.desc}</p>
            <div className="absolute bottom-0 left-0 h-px w-0 bg-accent group-hover:w-full transition-all duration-500" />
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <Button asChild variant="gold" size="xl">
          <Link to="/seja-associado">Entrar para o Clube</Link>
        </Button>
      </div>
    </div>
  </section>
);