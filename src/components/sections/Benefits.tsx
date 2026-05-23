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
  <section className="py-28 md:py-36 bg-mist text-secondary-foreground">
    <div className="container">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <div className="flex items-center justify-center gap-4 mb-6">
          <span className="gold-rule" />
          <p className="text-secondary-foreground/55 text-[11px] uppercase tracking-[0.35em]">Por que a SBH</p>
          <span className="gold-rule" />
        </div>
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-secondary-foreground">
          Por que fazer parte da comunidade <em className="not-italic text-brand-aqua">SBH</em>?
        </h2>
        <p className="mt-6 text-secondary-foreground/65 text-lg font-light leading-relaxed">
          Recursos exclusivos, networking qualificado e suporte institucional para a sua jornada médica.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-secondary-foreground/10 border border-secondary-foreground/10">
        {benefits.map((b) => (
          <div
            key={b.title}
            className="group relative bg-mist p-10 hover:bg-white transition-smooth"
          >
            <div className="flex items-center justify-center h-14 w-14 mb-8 border border-accent/40 rounded-full group-hover:bg-accent transition-smooth">
              <b.icon className="h-6 w-6 text-accent group-hover:text-accent-foreground transition-smooth" strokeWidth={1.4} />
            </div>
            <h3 className="font-serif text-2xl text-secondary-foreground mb-3 leading-tight">{b.title}</h3>
            <p className="text-secondary-foreground/65 leading-relaxed font-light">{b.desc}</p>
            <div className="absolute bottom-0 left-0 h-px w-0 bg-accent group-hover:w-full transition-all duration-500" />
          </div>
        ))}
      </div>
    </div>
  </section>
);