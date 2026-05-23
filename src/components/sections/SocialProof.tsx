const stats = [
  { value: "1.200+", label: "Médicos associados" },
  { value: "50+", label: "Eventos realizados" },
  { value: "15", label: "Estados representados" },
  { value: "98%", label: "Satisfação dos membros" },
];

export const SocialProof = () => (
  <section className="relative bg-background text-primary-foreground border-y border-accent/15">
    <div className="container">
      <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-accent/15 py-14 md:py-16">
        {stats.map((s) => (
          <div key={s.label} className="text-center px-5">
            <p className="font-serif text-5xl md:text-6xl text-accent font-normal tracking-tight">{s.value}</p>
            <p className="mt-3 text-[11px] uppercase tracking-[0.3em] text-primary-foreground/55 font-sans">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);