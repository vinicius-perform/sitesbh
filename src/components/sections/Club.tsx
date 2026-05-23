import { Crown, Microscope, Trophy, Network, Shield, Medal } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BodySymbol } from "@/components/brand/BodySymbol";
import bgPc from "@/assets/bg-pc-sbh.png";
import bgPhone from "@/assets/bg-phone-sbh.png";

const items = [
  { icon: Microscope, title: "Atualizações Científicas", desc: "Conteúdos baseados em evidências e protocolos inovadores." },
  { icon: Trophy, title: "Cursos & Fellowships", desc: "Capacitações com foco em técnicas avançadas." },
  { icon: Network, title: "Networking de Referência", desc: "Conexão com líderes da harmonização médica." },
  { icon: Shield, title: "Apoio Jurídico & Ético", desc: "Conformidade com as normas do CFM." },
  { icon: Medal, title: "Selo de Associado SBH", desc: "Credibilidade que fortalece sua atuação." },
  { icon: Crown, title: "Eventos e Congressos", desc: "Encontros de alto nível, nacionais e internacionais." },
];

export const Club = () => (
  <section className="py-28 md:py-40 bg-primary text-primary-foreground relative overflow-hidden shadow-[inset_0_50px_100px_rgba(0,0,0,0.3)]">
    {/* Background Images */}
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <img src={bgPc} alt="" className="hidden md:block w-full h-full object-cover object-center blur-[6px] scale-105" />
      <img src={bgPhone} alt="" className="block md:hidden w-full h-full object-cover object-top blur-[6px] scale-105" />
    </div>

    {/* Texture Grain */}
    <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22 opacity=%220.04%22/%3E%3C/svg%3E')] mix-blend-overlay pointer-events-none" />
    
    {/* Silhouette Watermark */}
    <BodySymbol className="absolute -left-[15%] -top-[10%] h-[160%] w-auto text-accent/10 blur-[4px] mix-blend-overlay pointer-events-none hidden lg:block opacity-40" />

    {/* Abstract layers and glows */}
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,hsl(var(--accent)/0.06),transparent_55%)] pointer-events-none" />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] bg-[radial-gradient(ellipse_at_center,hsl(var(--brand-aqua)/0.12),transparent_70%)] blur-3xl pointer-events-none" />
    <div className="absolute -bottom-32 -left-32 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,hsl(var(--brand-deep)/0.8),transparent_70%)] blur-2xl pointer-events-none" />

    <div className="container relative z-10">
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