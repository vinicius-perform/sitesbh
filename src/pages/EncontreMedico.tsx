import { useState } from "react";
import { PageLayout, PageHeader } from "@/components/layout/PageLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, MapPin, BadgeCheck } from "lucide-react";

const doctors = [
  { name: "Dra. Mariana Castro", crm: "CRM/SP 123.456", city: "São Paulo, SP", spec: "PMMA · Harmonização Facial" },
  { name: "Dr. Ricardo Almeida", crm: "CRM/RJ 87.654", city: "Rio de Janeiro, RJ", spec: "Harmonização Corporal" },
  { name: "Dra. Beatriz Lima", crm: "CRM/MG 45.231", city: "Belo Horizonte, MG", spec: "Harmonização Facial Avançada" },
  { name: "Dr. Felipe Souza", crm: "CRM/PR 33.112", city: "Curitiba, PR", spec: "PMMA · Reconstrução" },
  { name: "Dra. Camila Rocha", crm: "CRM/RS 19.987", city: "Porto Alegre, RS", spec: "Bioestimuladores" },
  { name: "Dr. André Tavares", crm: "CRM/BA 22.450", city: "Salvador, BA", spec: "Harmonização Facial" },
];

const EncontreMedico = () => {
  const [q, setQ] = useState("");
  const filtered = doctors.filter(
    (d) => `${d.name} ${d.city} ${d.spec}`.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <PageLayout>
      <PageHeader
        eyebrow="Diretório oficial"
        title="Encontre um médico associado SBH"
        description="Profissionais certificados, comprometidos com ética e segurança."
      />
      <section className="py-16 bg-mist text-secondary-foreground">
        <div className="container">
          <div className="max-w-2xl mx-auto mb-12 flex gap-3">
            <div className="relative flex-1 shadow-sm rounded-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary/40" />
              <Input
                placeholder="Buscar por nome, cidade ou especialidade…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                className="pl-12 h-14 bg-white border-primary/15 text-secondary-foreground placeholder:text-secondary-foreground/40 focus-visible:ring-accent"
              />
            </div>
            <Button variant="gold" size="lg" className="h-14 px-8 shadow-sm text-[13px] tracking-wide">Buscar</Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((d) => (
              <div key={d.crm} className="rounded-[1.5rem] bg-white/75 border border-secondary-foreground/10 p-6 shadow-card-soft hover:shadow-elegant hover:-translate-y-1 transition-smooth">
                <div className="flex items-start gap-4">
                  <div className="h-14 w-14 rounded-full bg-gold flex items-center justify-center font-serif text-xl text-accent-foreground shadow-gold">
                    {d.name.split(" ")[1]?.[0] ?? "M"}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-serif text-lg text-secondary-foreground">{d.name}</h3>
                    <p className="text-xs text-secondary-foreground/55">{d.crm}</p>
                  </div>
                  <BadgeCheck className="h-5 w-5 text-accent" />
                </div>
                <div className="mt-4 space-y-2 text-sm text-secondary-foreground/65">
                  <p className="flex items-center gap-2"><MapPin className="h-4 w-4" /> {d.city}</p>
                  <p>{d.spec}</p>
                </div>
                <Button variant="outline" className="w-full mt-5 bg-white hover:bg-accent/5 hover:text-primary hover:border-accent/30 border-primary/15 text-primary shadow-sm transition-all">Ver perfil</Button>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground py-12">Nenhum médico encontrado.</p>
          )}
        </div>
      </section>
    </PageLayout>
  );
};

export default EncontreMedico;