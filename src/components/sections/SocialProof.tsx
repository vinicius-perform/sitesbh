const stats = [
  { value: "1.200+", label: "Médicos associados" },
  { value: "50+", label: "Eventos realizados" },
  { value: "15", label: "Estados representados" },
  { value: "98%", label: "Satisfação dos membros" },
];

export const SocialProof = () => (
  <section className="border-y border-border bg-secondary/40">
    <div className="container py-12">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <p className="font-serif text-3xl md:text-4xl text-primary font-bold">{s.value}</p>
            <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);