import { ArrowRight } from "lucide-react";

export const Transformation = () => (
  <section className="py-20 md:py-28">
    <div className="container">
      <div className="max-w-2xl mb-16">
        <p className="text-accent text-sm uppercase tracking-[0.3em] mb-3">A transformação</p>
        <h2 className="font-serif text-3xl md:text-5xl text-primary font-bold leading-tight">
          De médico em formação a referência nacional
        </h2>
        <p className="mt-5 text-muted-foreground text-lg">
          O caminho que nossos associados trilham — combinando ciência, prática avançada e reconhecimento.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 items-center">
        <div className="rounded-2xl border border-border bg-card p-8 shadow-card-soft">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Antes</p>
          <h3 className="font-serif text-2xl text-primary mb-4">Atuação isolada</h3>
          <ul className="space-y-3 text-muted-foreground">
            <li>• Acesso limitado a protocolos atualizados</li>
            <li>• Pouca visibilidade no mercado</li>
            <li>• Insegurança jurídica e ética</li>
            <li>• Sem rede de pares qualificados</li>
          </ul>
        </div>

        <div className="relative rounded-2xl bg-hero text-primary-foreground p-8 shadow-elegant">
          <div className="absolute -top-4 -left-4 hidden md:flex h-12 w-12 rounded-full bg-accent items-center justify-center shadow-gold">
            <ArrowRight className="h-5 w-5 text-accent-foreground" />
          </div>
          <p className="text-xs uppercase tracking-widest text-accent mb-4">Depois</p>
          <h3 className="font-serif text-2xl mb-4">Médico de referência</h3>
          <ul className="space-y-3 text-primary-foreground/85">
            <li>✓ Protocolos científicos exclusivos</li>
            <li>✓ Selo SBH de credibilidade</li>
            <li>✓ Suporte jurídico e ético contínuo</li>
            <li>✓ Networking nacional e internacional</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
);