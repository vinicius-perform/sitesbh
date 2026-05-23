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
  <section className="relative py-28 md:py-36 bg-mist text-secondary-foreground overflow-hidden">
    {/* Light Texture Grain */}
    <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22 opacity=%220.03%22/%3E%3C/svg%3E')] mix-blend-multiply pointer-events-none" />
    
    {/* Subtle Ambient Shadow and Glow */}
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--accent-soft)/0.3),transparent_70%)] pointer-events-none blur-3xl" />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-full bg-[radial-gradient(ellipse_at_center,hsl(var(--brand-mist)),transparent_60%)] pointer-events-none" />

    <div className="container relative z-10">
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