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
  <section className="py-20 md:py-28 bg-secondary/30">
    <div className="container">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-accent text-sm uppercase tracking-[0.3em] mb-3">Por que a SBH</p>
        <h2 className="font-serif text-3xl md:text-5xl text-primary font-bold">
          Tudo que você precisa para crescer com autoridade
        </h2>
        <p className="mt-5 text-muted-foreground text-lg">
          Recursos exclusivos, networking qualificado e suporte completo para sua jornada médica.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {benefits.map((b, i) => (
          <div
            key={b.title}
            className="group relative bg-card rounded-2xl p-8 border border-border hover:border-accent/40 hover:-translate-y-1 transition-smooth shadow-card-soft hover:shadow-elegant"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="h-14 w-14 rounded-xl bg-primary/5 group-hover:bg-gold flex items-center justify-center mb-5 transition-smooth">
              <b.icon className="h-7 w-7 text-primary group-hover:text-accent-foreground transition-smooth" />
            </div>
            <h3 className="font-serif text-xl text-primary mb-2">{b.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{b.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);