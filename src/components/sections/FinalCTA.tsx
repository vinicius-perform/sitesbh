import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const FinalCTA = () => (
  <section className="py-24 md:py-32 bg-mist text-secondary-foreground">
    <div className="container">
      <div className="relative rounded-[2rem] bg-hero text-primary-foreground p-10 md:p-16 overflow-hidden shadow-elegant min-h-[420px] flex items-center">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary-foreground)/0.04)_1px,transparent_1px)] bg-[size:86px_86px]" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(circle_at_70%_30%,hsl(var(--luxury)/0.24),transparent_45%)]" />
        <div className="relative max-w-3xl">
          <p className="text-accent text-sm uppercase tracking-[0.3em] mb-4">Sua nova fase começa agora</p>
          <h2 className="font-serif text-4xl md:text-6xl font-bold leading-tight">
            Faça parte da sociedade que defende o <span className="text-accent">protagonismo médico</span> na estética avançada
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