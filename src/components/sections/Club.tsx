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

export const Club = () => (
  <section className="py-24 md:py-32 bg-primary-soft text-primary-foreground relative overflow-hidden">
    <div className="absolute inset-0 opacity-60 bg-[radial-gradient(circle_at_70%_30%,hsl(var(--luxury)/0.18),transparent_42%)]" />
    <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary-foreground)/0.035)_1px,transparent_1px)] bg-[size:92px_92px]" />
    <div className="container relative">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/40 bg-accent/10 text-accent text-xs uppercase tracking-[0.25em] mb-5">
          <Crown className="h-3.5 w-3.5" /> Exclusivo para Associados
        </div>
        <h2 className="font-serif text-4xl md:text-6xl font-bold">
          Clube de Benefícios <span className="text-accent">SBH</span>
        </h2>
        <p className="mt-5 text-primary-foreground/75 text-lg">
          Um ecossistema premium que fortalece sua carreira médica e amplia oportunidades de crescimento.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((item) => (
          <div
            key={item.title}
            className="group rounded-[1.5rem] border border-primary-foreground/10 bg-primary-foreground/[0.055] backdrop-blur-xl p-7 hover:border-luxury/50 hover:bg-primary-foreground/10 hover:-translate-y-2 transition-smooth shadow-card-soft"
          >
            <div className="h-12 w-12 rounded-2xl bg-gold flex items-center justify-center mb-5 group-hover:scale-110 transition-smooth shadow-gold">
              <item.icon className="h-6 w-6 text-luxury-foreground" />
            </div>
            <h3 className="font-serif text-2xl mb-2">{item.title}</h3>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-14 text-center">
        <Button asChild variant="hero" size="xl">
          <Link to="/seja-associado">Entrar para o Clube</Link>
        </Button>
      </div>
    </div>
  </section>
);