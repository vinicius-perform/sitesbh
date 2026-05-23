import { BodySymbol } from "@/components/brand/BodySymbol";

export const Transformation = () => (
  <section className="relative py-28 md:py-40 bg-mist text-secondary-foreground overflow-hidden">
    <BodySymbol className="absolute -right-20 top-1/2 -translate-y-1/2 h-[120%] w-auto text-accent/12 pointer-events-none" />
    <div className="container relative">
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