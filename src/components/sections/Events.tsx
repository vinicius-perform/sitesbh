import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const events = [
  { date: "15 Mai 2026", title: "Congresso Nacional SBH", city: "São Paulo, SP", tag: "Congresso" },
  { date: "22 Jun 2026", title: "Workshop Avançado de PMMA", city: "Rio de Janeiro, RJ", tag: "Workshop" },
  { date: "10 Ago 2026", title: "Simpósio de Ética em Harmonização", city: "Belo Horizonte, MG", tag: "Simpósio" },
];

export const Events = () => (
  <section className="py-24 md:py-32 bg-background text-primary-foreground">
    <div className="container">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
        <div className="max-w-xl">
          <p className="text-accent text-sm uppercase tracking-[0.3em] mb-3">Agenda</p>
          <h2 className="font-serif text-4xl md:text-6xl font-bold">Próximos eventos</h2>
        </div>
        <Button asChild variant="outline">
          <Link to="/eventos">Ver todos <ArrowRight className="h-4 w-4" /></Link>
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {events.map((e) => (
          <article key={e.title} className="group rounded-[1.5rem] glass-card overflow-hidden hover:-translate-y-2 hover:border-accent/40 transition-smooth">
            <div className="bg-primary-soft h-36 relative flex items-end p-5 border-b border-primary-foreground/10">
              <span className="absolute top-4 right-4 text-xs px-3 py-1 rounded-full bg-accent text-accent-foreground font-medium">{e.tag}</span>
              <p className="text-primary-foreground font-serif text-lg">{e.date}</p>
            </div>
            <div className="p-6">
              <h3 className="font-serif text-2xl mb-2 group-hover:text-accent transition-smooth">{e.title}</h3>
              <div className="flex items-center gap-2 text-sm text-primary-foreground/65">
                <MapPin className="h-4 w-4" /> {e.city}
              </div>
              <Link to="/eventos" className="mt-5 inline-flex items-center text-sm font-medium text-accent hover:text-luxury transition-smooth">
                Saiba mais <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);