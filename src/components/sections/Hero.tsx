import { Link } from "react-router-dom";
import { ArrowRight, Stethoscope, Sparkles, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Hero = () => {
  return (
    <section className="relative bg-hero text-primary-foreground overflow-hidden">
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(ellipse_at_top_right,hsl(var(--accent)/0.4),transparent_60%)]" />
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />

      <div className="container relative py-24 lg:py-36">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/10 text-accent text-xs uppercase tracking-[0.25em]">
            <Sparkles className="h-3.5 w-3.5" /> Excelência Médica
          </div>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1]">
            Torne-se referência em <span className="text-accent">harmonização</span> e acelere sua carreira médica
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto leading-relaxed">
            A SBH reúne médicos comprometidos com a ciência e a ética, oferecendo qualificação avançada, networking de alto nível e protagonismo na harmonização médica.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-2 justify-center">
            <Button asChild variant="hero" size="xl">
              <Link to="/seja-associado">
                Seja um Associado <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outlineLight" size="xl">
              <Link to="/encontre-seu-medico">Encontrar um Médico</Link>
            </Button>
          </div>

          <div className="flex items-center justify-center gap-8 pt-6 text-sm text-primary-foreground/70">
            <div className="flex items-center gap-2"><Award className="h-4 w-4 text-accent" /> Certificação oficial</div>
            <div className="flex items-center gap-2"><Stethoscope className="h-4 w-4 text-accent" /> 100% médica</div>
          </div>
        </div>
      </div>
    </section>
  );
};