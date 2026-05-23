import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { BodySymbol } from "@/components/brand/BodySymbol";
import bgPc from "@/assets/bg-pc-sbh.png";
import bgPhone from "@/assets/bg-phone-sbh.png";

export const FinalCTA = () => (
  <section className="relative py-32 md:py-44 bg-primary text-primary-foreground overflow-hidden shadow-[inset_0_0_100px_rgba(0,0,0,0.5)]">
    {/* Background Images */}
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <img src={bgPc} alt="" className="hidden md:block w-full h-full object-cover object-center blur-[6px] scale-105" />
      <img src={bgPhone} alt="" className="block md:hidden w-full h-full object-cover object-top blur-[6px] scale-105" />
    </div>

    {/* Texture Grain */}
    <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22 opacity=%220.04%22/%3E%3C/svg%3E')] mix-blend-overlay pointer-events-none" />
    
    {/* Silhouette Watermark - Center/Background */}
    <BodySymbol className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[40%] h-[220%] w-auto text-brand-deep/50 blur-[6px] mix-blend-multiply pointer-events-none opacity-60" />

    {/* Glows and depth */}
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--brand-aqua)/0.2),transparent_65%)] pointer-events-none blur-3xl" />
    <div className="absolute left-1/2 top-0 -translate-x-1/2 w-full max-w-3xl h-full bg-[radial-gradient(ellipse_at_top,hsl(var(--accent)/0.05),transparent_60%)] pointer-events-none" />
    
    {/* Abstract subtle lines */}
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border-[1px] border-accent/5 rounded-full pointer-events-none scale-x-150 blur-[1px]" />
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[100%] h-[100%] border-[1px] border-accent/5 rounded-full pointer-events-none scale-x-150 blur-[2px]" />

    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
    <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
    <div className="container relative text-center max-w-4xl z-10">
      <div className="flex items-center justify-center gap-4 mb-8">
        <span className="gold-rule" />
        <p className="text-accent text-[11px] uppercase tracking-[0.42em]">Sua nova fase começa agora</p>
        <span className="gold-rule" />
      </div>
      <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
        Faça parte da sociedade que fortalece o <em className="not-italic text-accent">protagonismo médico</em> na estética avançada
      </h2>
      <p className="mt-8 text-primary-foreground/75 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto">
        Junte-se a profissionais que valorizam ciência, ética, educação e excelência médica.
      </p>
      <div className="mt-12">
        <Button asChild variant="gold" size="xl">
          <Link to="/seja-associado">
            Quero me tornar associado <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  </section>
);