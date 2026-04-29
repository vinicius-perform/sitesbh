import { PageLayout, PageHeader } from "@/components/layout/PageLayout";
import { Target, Eye, Heart } from "lucide-react";

const pillars = [
  { icon: Target, title: "Missão", desc: "Promover a excelência médica em harmonização através da ciência, ética e educação continuada." },
  { icon: Eye, title: "Visão", desc: "Ser a principal referência nacional em harmonização médica, reconhecida pela credibilidade e inovação." },
  { icon: Heart, title: "Valores", desc: "Ética, ciência, transparência, segurança ao paciente e compromisso com a evolução profissional." },
];

const QuemSomos = () => (
  <PageLayout>
    <PageHeader
      eyebrow="Sobre a SBH"
      title="Uma sociedade médica feita para o futuro da harmonização"
      description="Reunimos profissionais comprometidos com a ciência, a ética e o protagonismo médico na estética avançada."
    />
    <section className="py-20 md:py-24 bg-mist text-secondary-foreground">
      <div className="container grid md:grid-cols-3 gap-6">
        {pillars.map((p) => (
          <div key={p.title} className="rounded-[1.5rem] border border-secondary-foreground/10 bg-white/70 p-8 shadow-card-soft hover:shadow-elegant transition-smooth">
            <div className="h-14 w-14 rounded-xl bg-gold flex items-center justify-center mb-5 shadow-gold">
              <p.icon className="h-7 w-7 text-accent-foreground" />
            </div>
            <h3 className="font-serif text-2xl text-secondary-foreground mb-3">{p.title}</h3>
            <p className="text-secondary-foreground/65 leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
    <section className="py-20 bg-background text-primary-foreground">
      <div className="container max-w-3xl">
        <h2 className="font-serif text-4xl md:text-5xl mb-6">Nossa história</h2>
        <div className="space-y-5 text-primary-foreground/70 text-lg leading-relaxed">
          <p>
            A Sociedade Brasileira de Harmonização nasce com a ambição de elevar o padrão da harmonização médica no Brasil. Reunimos médicos com paixão pela ciência e pelo cuidado, promovendo estudos avançados — com destaque para o PMMA — e construindo um espaço único de networking, atualização e crescimento.
          </p>
          <p>
            Acreditamos que a harmonização é, antes de tudo, um ato médico. Por isso, defendemos com rigor a prática segura, ética e baseada em evidências, fortalecendo a credibilidade dos profissionais e a confiança dos pacientes.
          </p>
        </div>
      </div>
    </section>
  </PageLayout>
);

export default QuemSomos;