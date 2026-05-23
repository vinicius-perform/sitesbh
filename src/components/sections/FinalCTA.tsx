import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

import { BodySymbol } from "@/components/brand/BodySymbol";

export const FinalCTA = () => (
  <section className="relative py-32 md:py-44 bg-hero text-primary-foreground overflow-hidden">
    <BodySymbol className="absolute right-[6%] top-1/2 -translate-y-1/2 h-[110%] w-auto text-accent/14 pointer-events-none hidden md:block" />
    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
    <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
    <div className="container relative text-center max-w-4xl">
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