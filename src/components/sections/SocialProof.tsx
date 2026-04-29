const stats = [
  { value: "1.200+", label: "Médicos associados" },
  { value: "50+", label: "Eventos realizados" },
  { value: "15", label: "Estados representados" },
  { value: "98%", label: "Satisfação dos membros" },
];

export const SocialProof = () => (
  <section className="relative bg-background text-primary-foreground">
    <div className="container pb-10">
      <div className="-mt-8 relative z-10 grid grid-cols-2 md:grid-cols-4 gap-px overflow-hidden rounded-[1.5rem] border border-primary-foreground/10 bg-primary-foreground/10 shadow-elegant">
        {stats.map((s) => (
          <div key={s.label} className="text-center bg-primary-soft/95 px-5 py-8 md:py-10">
            <p className="font-serif text-4xl md:text-5xl text-accent font-bold">{s.value}</p>
            <p className="mt-2 text-sm text-primary-foreground/65">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);