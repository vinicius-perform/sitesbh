import { ArrowRight } from "lucide-react";

export const Transformation = () => (
  <section className="py-24 md:py-32 bg-mist text-secondary-foreground">
    <div className="container">
      <div className="max-w-3xl mb-16">
        <p className="text-brand-feldgrau text-sm uppercase tracking-[0.3em] mb-3">A transformação</p>
        <h2 className="font-serif text-4xl md:text-6xl text-secondary-foreground font-bold leading-tight">
          De médico comum a referência nacional
        </h2>
        <p className="mt-5 text-secondary-foreground/65 text-lg max-w-2xl">
          O caminho que nossos associados trilham — combinando ciência, prática avançada e reconhecimento.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 items-stretch">
        <div className="rounded-[1.75rem] border border-secondary-foreground/10 bg-white/65 p-8 md:p-10 shadow-card-soft">
          <p className="text-xs uppercase tracking-widest text-secondary-foreground/45 mb-4">Antes</p>
          <h3 className="font-serif text-3xl text-secondary-foreground mb-6">Atuação isolada</h3>
          <ul className="space-y-4 text-secondary-foreground/65">
            <li>• Acesso limitado a protocolos atualizados</li>
            <li>• Pouca visibilidade no mercado</li>
            <li>• Insegurança jurídica e ética</li>
            <li>• Sem rede de pares qualificados</li>
          </ul>
        </div>

        <div className="relative rounded-[1.75rem] bg-hero text-primary-foreground p-8 md:p-10 shadow-elegant overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,hsl(var(--luxury)/0.2),transparent_38%)]" />
          <div className="relative absolute -top-4 -left-4 hidden md:flex h-12 w-12 rounded-full bg-gold items-center justify-center shadow-gold">
            <ArrowRight className="h-5 w-5 text-accent-foreground" />
          </div>
          <div className="relative">
          <p className="text-xs uppercase tracking-widest text-accent mb-4">Depois</p>
          <h3 className="font-serif text-3xl mb-6">Médico de referência</h3>
          <ul className="space-y-4 text-primary-foreground/80">
            <li>✓ Protocolos científicos exclusivos</li>
            <li>✓ Selo SBH de credibilidade</li>
            <li>✓ Suporte jurídico e ético contínuo</li>
            <li>✓ Networking nacional e internacional</li>
          </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
);