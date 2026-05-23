import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const events = [
  { date: "15 Mai 2026", title: "Congresso Nacional SBH", city: "São Paulo, SP", tag: "Congresso" },
  { date: "22 Jun 2026", title: "Workshop Avançado de PMMA", city: "Rio de Janeiro, RJ", tag: "Workshop" },
  { date: "10 Ago 2026", title: "Simpósio de Ética em Harmonização", city: "Belo Horizonte, MG", tag: "Simpósio" },
];

export const Events = () => (
  <section className="relative py-28 md:py-36 bg-mist text-secondary-foreground overflow-hidden">
    {/* Light Texture Grain */}
    <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22 opacity=%220.03%22/%3E%3C/svg%3E')] mix-blend-multiply pointer-events-none" />
    
    <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,hsl(var(--accent-soft)/0.4),transparent_70%)] pointer-events-none blur-3xl" />
    <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,hsl(var(--brand-feldgrau)/0.04),transparent_70%)] pointer-events-none blur-3xl" />

    <div className="container relative z-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div className="max-w-2xl">
          <div className="flex items-center gap-4 mb-5">
            <span className="gold-rule" />
            <p className="text-secondary-foreground/55 text-[11px] uppercase tracking-[0.35em]">Agenda</p>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
            Eventos, congressos e <em className="not-italic text-brand-aqua">encontros exclusivos</em>
          </h2>
        </div>
        <Button asChild variant="outline">
          <Link to="/eventos">Ver todos <ArrowRight className="h-4 w-4" /></Link>
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-px bg-secondary-foreground/10 border border-secondary-foreground/10">
        {events.map((e) => (
          <article key={e.title} className="group bg-mist hover:bg-white transition-smooth p-8 flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <p className="font-serif text-2xl text-brand-aqua">{e.date}</p>
              <span className="text-[10px] uppercase tracking-[0.25em] text-accent border border-accent/40 px-3 py-1 rounded-full">{e.tag}</span>
            </div>
            <div className="gold-divider mb-6" />
            <h3 className="font-serif text-2xl text-secondary-foreground mb-4 leading-tight">{e.title}</h3>
            <div className="flex items-center gap-2 text-sm text-secondary-foreground/60 font-light">
              <MapPin className="h-4 w-4 text-accent" /> {e.city}
            </div>
            <Link to="/eventos" className="mt-6 inline-flex items-center text-sm font-medium text-brand-aqua hover:text-accent transition-smooth">
              Saiba mais <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </article>
        ))}
      </div>
    </div>
  </section>
);