export const Transformation = () => (
  <section className="relative py-28 md:py-40 bg-mist text-secondary-foreground overflow-hidden">
    {/* Light Texture Grain */}
    <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22 opacity=%220.03%22/%3E%3C/svg%3E')] mix-blend-multiply pointer-events-none" />
    
    {/* Subtle Champagne & Green Nuance Glows */}
    <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[radial-gradient(ellipse_at_top_right,hsl(var(--accent-soft)/0.4),transparent_60%)] pointer-events-none blur-3xl" />
    <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-[radial-gradient(ellipse_at_bottom_left,hsl(var(--brand-feldgrau)/0.04),transparent_60%)] pointer-events-none blur-3xl" />

    <div className="container relative z-10">
      <div className="grid lg:grid-cols-12 gap-16 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-32">
          <div className="flex items-center gap-4 mb-6">
            <span className="gold-rule" />
            <p className="text-secondary-foreground/55 text-[11px] uppercase tracking-[0.35em]">Conceito</p>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
            Uma sociedade criada para fortalecer a <em className="not-italic text-brand-aqua">harmonização médica</em> no Brasil
          </h2>
          <p className="mt-8 text-secondary-foreground/70 text-lg leading-relaxed font-light max-w-md">
            A SBH nasce com a ambição de elevar o padrão da harmonização médica nacional — defendendo a prática segura, ética e baseada em evidências, em um ambiente exclusivo de educação continuada e crescimento institucional.
          </p>
        </div>

        <div className="lg:col-span-7 space-y-6">
          {[
            { n: "01", t: "Ciência aplicada", d: "Protocolos baseados em evidências e atualização constante sobre PMMA, bioestimuladores e harmonização avançada." },
            { n: "02", t: "Ética e responsabilidade", d: "Defendemos a harmonização como ato exclusivamente médico, com transparência e segurança ao paciente." },
            { n: "03", t: "Autoridade institucional", d: "Selo, certificação e reconhecimento que diferenciam sua atuação no mercado nacional." },
          ].map((p) => (
            <div key={p.n} className="group flex gap-8 p-8 md:p-10 rounded-sm bg-white/70 border border-secondary-foreground/10 hover:border-accent/50 hover:shadow-elegant transition-smooth">
              <p className="font-serif text-3xl text-accent shrink-0 leading-none">{p.n}</p>
              <div>
                <h3 className="font-serif text-2xl md:text-3xl text-secondary-foreground mb-2 leading-tight">{p.t}</h3>
                <p className="text-secondary-foreground/65 leading-relaxed font-light">{p.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);