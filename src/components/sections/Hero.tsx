import { Link } from "react-router-dom";
import { ArrowRight, Stethoscope, Sparkles, Award, Network, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

const trustItems = [
  { icon: Award, title: "Certificação oficial", desc: "Validação institucional SBH" },
  { icon: Network, title: "Networking nacional", desc: "Conexão com médicos líderes" },
  { icon: ShieldCheck, title: "Benefícios exclusivos", desc: "Acesso premium ao ecossistema" },
];

export const Hero = () => {
  return (
    <section className="relative min-h-[calc(100vh-92px)] bg-hero text-primary-foreground overflow-hidden -mt-[92px] pt-[92px]">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary-foreground)/0.045)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary-foreground)/0.035)_1px,transparent_1px)] bg-[size:76px_76px] opacity-40" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />

      <div className="container relative py-20 lg:py-28">
        <div className="grid lg:grid-cols-12 gap-14 items-center">
        <div className="lg:col-span-7 space-y-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/10 text-accent text-xs uppercase tracking-[0.25em]">
            <Sparkles className="h-3.5 w-3.5" /> Excelência Médica Nacional
          </div>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-[5.6rem] font-bold leading-[0.98] max-w-5xl">
            Torne-se referência em <span className="text-accent">harmonização</span> e acelere sua carreira médica
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/75 max-w-2xl leading-relaxed">
            A SBH reúne médicos comprometidos com a ciência e a ética, oferecendo qualificação avançada, networking de alto nível e protagonismo na harmonização médica.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <Button asChild variant="hero" size="xl">
              <Link to="/seja-associado">
                Seja um Associado <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outlineLight" size="xl">
              <Link to="/encontre-seu-medico">Encontrar um Médico</Link>
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-6 text-sm text-primary-foreground/70">
            <div className="flex items-center gap-2"><Award className="h-4 w-4 text-accent" /> Certificação oficial</div>
            <div className="flex items-center gap-2"><Stethoscope className="h-4 w-4 text-accent" /> 100% médica</div>
          </div>
        </div>
        <div className="lg:col-span-5 relative animate-float-premium">
          <div className="absolute -inset-8 rounded-[2rem] bg-accent/10 blur-3xl" />
          <div className="relative rounded-[1.75rem] glass-card p-7 md:p-8 rotate-1">
            <div className="flex items-center justify-between border-b border-primary-foreground/10 pb-5 mb-6">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-accent">SBH Trust Index</p>
                <p className="font-serif text-3xl mt-1">Autoridade médica</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-gold flex items-center justify-center shadow-gold">
                <ShieldCheck className="h-6 w-6 text-luxury-foreground" />
              </div>
            </div>
            <div className="space-y-4">
              {trustItems.map((item) => (
                <div key={item.title} className="flex gap-4 rounded-2xl border border-primary-foreground/10 bg-primary-foreground/[0.045] p-4 hover:bg-primary-foreground/[0.08] transition-smooth">
                  <div className="h-11 w-11 rounded-xl bg-accent/12 flex items-center justify-center shrink-0">
                    <item.icon className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg leading-tight">{item.title}</h3>
                    <p className="text-sm text-primary-foreground/60">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
};