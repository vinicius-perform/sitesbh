import { Link } from "react-router-dom";
import { ArrowRight, Award, ShieldCheck, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BodySymbol } from "@/components/brand/BodySymbol";
import bgPc from "@/assets/bg-pc-sbh.png";
import bgPhone from "@/assets/bg-phone-sbh.png";

export const Hero = () => {
  return (
    <section className="relative min-h-[88vh] bg-hero text-primary-foreground overflow-hidden -mt-[116px] md:-mt-[125px] pt-[116px] md:pt-[125px]">
      {/* Background Images */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img src={bgPc} alt="" className="hidden md:block w-full h-full object-cover object-center blur-[6px] scale-105" />
        <img src={bgPhone} alt="" className="block md:hidden w-full h-full object-cover object-top blur-[6px] scale-105" />
      </div>

      {/* Texture Grain */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22 opacity=%220.04%22/%3E%3C/svg%3E')] mix-blend-overlay pointer-events-none" />
      
      {/* Center ambient glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[radial-gradient(circle_at_center,hsl(var(--brand-aqua)/0.15),transparent_70%)] blur-3xl pointer-events-none" />
      
      {/* Silhouette Watermark (Reintroduced & Refined) */}
      <BodySymbol className="absolute -right-[8%] top-[10%] h-[150%] w-auto text-brand-aqua/20 blur-[3px] mix-blend-color-dodge pointer-events-none hidden md:block opacity-60" />

      {/* Subtle abstract right composition */}
      <div className="absolute right-[-10%] top-[20%] w-[600px] h-[600px] border-[1px] border-accent/5 rounded-full pointer-events-none" />
      <div className="absolute right-[-5%] top-[30%] w-[400px] h-[400px] border-[1px] border-accent/5 rounded-full pointer-events-none" />
      <div className="absolute right-[5%] top-[10%] w-[300px] h-[800px] bg-[radial-gradient(ellipse_at_center,hsl(var(--accent)/0.03),transparent_50%)] rotate-12 blur-2xl pointer-events-none" />

      {/* Gold hairlines */}
      <div className="absolute inset-x-0 top-[92px] h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      <div className="container relative py-24 lg:py-36 z-10">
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