import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const FinalCTA = () => (
  <section className="py-20 md:py-24 bg-secondary/40">
    <div className="container">
      <div className="relative rounded-3xl bg-hero text-primary-foreground p-10 md:p-16 overflow-hidden shadow-elegant">
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
        <div className="relative max-w-2xl">
          <p className="text-accent text-sm uppercase tracking-[0.3em] mb-4">Sua nova fase começa agora</p>
          <h2 className="font-serif text-3xl md:text-5xl font-bold leading-tight">
            Faça parte da sociedade que defende o <span className="text-gradient-gold">protagonismo médico</span> na estética avançada
          </h2>
          <p className="mt-6 text-primary-foreground/80 text-lg">
            Junte-se a centenas de profissionais que já elevaram sua prática com a SBH.
          </p>
          <div className="mt-8">
            <Button asChild variant="hero" size="xl">
              <Link to="/seja-associado">
                Quero me tornar associado <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  </section>
);