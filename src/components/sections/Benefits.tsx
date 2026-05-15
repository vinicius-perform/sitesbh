import { GraduationCap, TrendingUp, BookOpen, BadgeCheck, Users, Scale } from "lucide-react";

const benefits = [
  { icon: GraduationCap, title: "Qualificação avançada", desc: "Programas exclusivos com foco em práticas modernas e seguras." },
  { icon: TrendingUp, title: "Carreira em alta", desc: "Networking, atualização e reconhecimento no cenário nacional." },
  { icon: BookOpen, title: "Ciência aplicada", desc: "Acesso a artigos e pesquisas de ponta sobre PMMA e harmonização." },
  { icon: BadgeCheck, title: "Certificação oficial", desc: "Validação técnica que gera confiança e diferencia sua atuação." },
  { icon: Users, title: "Educação continuada", desc: "Cursos, congressos e eventos para evolução constante." },
  { icon: Scale, title: "Suporte jurídico", desc: "Orientação ética e legal alinhada com as normas do CFM." },
];

export const Benefits = () => (
  <section className="py-24 md:py-32 bg-mist text-secondary-foreground">
    <div className="container">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <p className="text-brand-feldgrau text-sm uppercase tracking-[0.3em] mb-3">Por que a SBH</p>
        <h2 className="font-serif text-4xl md:text-6xl font-bold leading-tight text-secondary-foreground">
          Tudo que você precisa para crescer com autoridade
        </h2>
        <p className="mt-5 text-secondary-foreground/65 text-lg">
          Recursos exclusivos, networking qualificado e suporte completo para sua jornada médica.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {benefits.map((b, i) => (
          <div
            key={b.title}
            className="group relative rounded-[1.5rem] border border-secondary-foreground/10 bg-white/70 p-8 shadow-card-soft hover:shadow-elegant hover:-translate-y-2 transition-smooth overflow-hidden"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,hsl(var(--luxury)/0.12),transparent_35%)] opacity-0 group-hover:opacity-100 transition-smooth" />
            <div className="relative h-14 w-14 rounded-2xl bg-secondary-foreground/[0.06] group-hover:bg-gold flex items-center justify-center mb-6 transition-smooth">
              <b.icon className="h-7 w-7 text-brand-aqua group-hover:text-luxury-foreground transition-smooth" />
            </div>
            <h3 className="relative font-serif text-2xl text-secondary-foreground mb-3">{b.title}</h3>
            <p className="relative text-secondary-foreground/65 leading-relaxed">{b.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);