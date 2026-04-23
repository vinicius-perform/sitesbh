import { Link } from "react-router-dom";
import { ArrowRight, Stethoscope, Sparkles, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroDoctor from "@/assets/hero-doctor.jpg";

export const Hero = () => {
  return (
    <section className="relative bg-hero text-primary-foreground overflow-hidden">
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(ellipse_at_top_right,hsl(var(--accent)/0.4),transparent_60%)]" />
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />

      <div className="container relative py-20 lg:py-28 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/10 text-accent text-xs uppercase tracking-[0.25em]">
            <Sparkles className="h-3.5 w-3.5" /> Excelência Médica
          </div>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1]">
            Torne-se referência em <span className="text-gradient-gold">harmonização</span> e acelere sua carreira médica
          </h1>
          <p className="text-lg text-primary-foreground/80 max-w-xl leading-relaxed">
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

          <div className="flex items-center gap-8 pt-6 text-sm text-primary-foreground/70">
            <div className="flex items-center gap-2"><Award className="h-4 w-4 text-accent" /> Certificação oficial</div>
            <div className="flex items-center gap-2"><Stethoscope className="h-4 w-4 text-accent" /> 100% médica</div>
          </div>
        </div>

        <div className="relative animate-scale-in">
          <div className="absolute -inset-4 bg-gradient-to-br from-accent/30 to-transparent rounded-3xl blur-2xl" />
          <div className="relative rounded-3xl overflow-hidden shadow-elegant border border-accent/20">
            <img
              src={heroDoctor}
              alt="Médica especialista em harmonização"
              width={1280}
              height={1280}
              className="w-full h-[520px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 backdrop-blur-md bg-primary/40 border border-accent/20 rounded-2xl p-5">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-accent flex items-center justify-center">
                  <Sparkles className="h-5 w-5 text-accent-foreground" />
                </div>
                <div>
                  <p className="font-serif text-base text-primary-foreground">Tradição que começa agora</p>
                  <p className="text-xs text-primary-foreground/70">Inovação que guia o futuro da medicina estética</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};