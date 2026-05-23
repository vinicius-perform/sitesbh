import { PageLayout, PageHeader } from "@/components/layout/PageLayout";
import { Calendar, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const events = [
  { date: "15 Mai 2026", title: "Congresso Nacional SBH 2026", city: "São Paulo, SP", attendees: "800+ médicos", desc: "O maior encontro brasileiro de harmonização médica, com palestrantes nacionais e internacionais." },
  { date: "22 Jun 2026", title: "Workshop Avançado de PMMA", city: "Rio de Janeiro, RJ", attendees: "Vagas limitadas", desc: "Hands-on intensivo com os principais nomes do mercado." },
  { date: "10 Ago 2026", title: "Simpósio de Ética em Harmonização", city: "Belo Horizonte, MG", attendees: "200 vagas", desc: "Discussões sobre conduta, comunicação e responsabilidade médica." },
  { date: "05 Out 2026", title: "Fellowship Internacional SBH", city: "Online + Madrid", attendees: "50 selecionados", desc: "Imersão internacional com certificação SBH." },
];

const Eventos = () => (
  <PageLayout>
    <PageHeader
      eyebrow="Agenda 2026"
      title="Eventos que transformam carreiras"
      description="Congressos, workshops e fellowships organizados ou chancelados pela SBH."
    />
    <section className="py-20 bg-mist text-secondary-foreground">
      <div className="container space-y-6">
        {events.map((e) => (
          <article key={e.title} className="rounded-[1.5rem] bg-white/75 border border-secondary-foreground/10 p-7 md:p-9 shadow-card-soft hover:shadow-elegant transition-smooth grid md:grid-cols-[180px_1fr_auto] gap-6 items-center">
            <div className="flex md:flex-col items-center md:items-start gap-3 md:gap-1">
              <Calendar className="h-5 w-5 text-accent" />
              <p className="font-serif text-2xl text-secondary-foreground">{e.date}</p>
            </div>
            <div>
              <h3 className="font-serif text-2xl text-secondary-foreground mb-2">{e.title}</h3>
              <p className="text-secondary-foreground/65 mb-3">{e.desc}</p>
              <div className="flex flex-wrap gap-4 text-sm text-secondary-foreground/65">
                <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {e.city}</span>
                <span className="flex items-center gap-1"><Users className="h-4 w-4" /> {e.attendees}</span>
              </div>
            </div>
            <Button variant="gold">Inscrever-se</Button>
          </article>
        ))}
      </div>
    </section>
  </PageLayout>
);

export default Eventos;