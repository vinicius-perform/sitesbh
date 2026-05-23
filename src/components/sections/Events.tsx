import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const events = [
  { date: "15 Mai 2026", title: "Congresso Nacional SBH", city: "São Paulo, SP", tag: "Congresso" },
  { date: "22 Jun 2026", title: "Workshop Avançado de PMMA", city: "Rio de Janeiro, RJ", tag: "Workshop" },
  { date: "10 Ago 2026", title: "Simpósio de Ética em Harmonização", city: "Belo Horizonte, MG", tag: "Simpósio" },
];

export const Events = () => (
  <section className="py-28 md:py-36 bg-mist text-secondary-foreground">
    <div className="container">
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