import { Link } from "react-router-dom";
import { ArrowRight, Award, ShieldCheck, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BodySymbol } from "@/components/brand/BodySymbol";

export const Hero = () => {
  return (
    <section className="relative min-h-[88vh] bg-hero text-primary-foreground overflow-hidden -mt-[116px] md:-mt-[125px] pt-[116px] md:pt-[125px]">
      {/* Subtle architectural depth — faint vertical light */}
      <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[1200px] bg-[radial-gradient(ellipse_at_center,hsl(var(--accent)/0.07),transparent_60%)] pointer-events-none" />
      {/* Gold hairlines */}
      <div className="absolute inset-x-0 top-[92px] h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/25 to-transparent" />
      {/* Body-contour watermark */}
      <BodySymbol className="absolute right-[4%] top-1/2 -translate-y-1/2 h-[120%] w-auto text-accent/20 hidden md:block" />

      <div className="container relative py-24 lg:py-36">
        <div className="max-w-5xl">
          <div className="flex items-center gap-4 mb-8 animate-fade-in">
            <span className="gold-rule" />
            <p className="text-accent text-[11px] font-sans uppercase tracking-[0.42em]">
              Sociedade Brasileira de Harmonização
            </p>
          </div>

          <h1 className="font-serif text-5xl md:text-7xl lg:text-[5.8rem] font-normal leading-[1.02] tracking-tight animate-fade-in-up">
            Excelência em <em className="not-italic text-accent font-normal">harmonização médica</em> com autoridade, ciência e sofisticação
          </h1>

          <p className="mt-8 max-w-2xl text-lg md:text-xl text-primary-foreground/72 leading-relaxed font-light animate-fade-in-up">
            A SBH reúne profissionais comprometidos com ciência, ética, educação continuada e a valorização da prática médica em harmonização.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-4 animate-fade-in-up">
            <Button asChild variant="gold" size="xl">
              <Link to="/seja-associado">
                Seja um Associado <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outlineLight" size="xl">
              <Link to="/encontre-seu-medico">Encontre seu Médico</Link>
            </Button>
          </div>

          <div className="mt-16 flex flex-wrap items-center gap-x-10 gap-y-4 text-sm text-primary-foreground/65 font-light animate-fade-in">
            <div className="flex items-center gap-2.5"><Award className="h-4 w-4 text-accent" /> Certificação institucional</div>
            <div className="hidden sm:block h-3 w-px bg-primary-foreground/15" />
            <div className="flex items-center gap-2.5"><ShieldCheck className="h-4 w-4 text-accent" /> 100% médica</div>
            <div className="hidden sm:block h-3 w-px bg-primary-foreground/15" />
            <div className="flex items-center gap-2.5"><GraduationCap className="h-4 w-4 text-accent" /> Educação continuada</div>
          </div>
        </div>
      </div>
    </section>
  );
};