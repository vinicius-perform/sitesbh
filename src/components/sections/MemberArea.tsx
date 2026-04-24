import { PlayCircle, GraduationCap, Library, Users2, BellRing, ArrowRight, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  { icon: PlayCircle, title: "Lives Exclusivas", desc: "Aulas ao vivo com os maiores nomes da harmonização médica." },
  { icon: Library, title: "Biblioteca Premium", desc: "Acervo completo de aulas gravadas, materiais e protocolos." },
  { icon: GraduationCap, title: "Grade Curricular", desc: "Trilhas estruturadas com cronograma de novos lançamentos." },
  { icon: Users2, title: "Comunidade Médica", desc: "Networking direto com associados e especialistas." },
];

export const MemberArea = () => (
  <section className="py-20 md:py-28 bg-primary text-primary-foreground relative overflow-hidden">
    <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_20%_30%,hsl(var(--accent)/0.35),transparent_55%)]" />
    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_80%_70%,hsl(var(--accent)/0.25),transparent_50%)]" />

    <div className="container relative grid lg:grid-cols-2 gap-14 items-center">
      {/* Left: Copy */}
      <div className="space-y-7">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/40 bg-accent/10 text-accent text-xs uppercase tracking-[0.25em]">
          <Lock className="h-3.5 w-3.5" /> Área de Membros SBH
        </div>
        <h2 className="font-serif text-3xl md:text-5xl font-bold leading-tight">
          Acesso premium às <span className="text-accent">técnicas médicas</span> mais avançadas
        </h2>
        <p className="text-lg text-primary-foreground/75 leading-relaxed max-w-xl">
          Uma plataforma exclusiva com lives semanais, aulas inéditas e uma biblioteca em constante expansão. Conecte-se com referências da harmonização e acelere sua evolução profissional.
        </p>

        <div className="grid sm:grid-cols-2 gap-4 pt-2">
          {features.map((f) => (
            <div
              key={f.title}
              className="flex gap-4 p-5 rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 backdrop-blur hover:border-accent/40 hover:bg-primary-foreground/10 transition-smooth"
            >
              <div className="h-11 w-11 shrink-0 rounded-xl bg-accent/15 flex items-center justify-center">
                <f.icon className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h3 className="font-serif text-lg leading-tight mb-1">{f.title}</h3>
                <p className="text-sm text-primary-foreground/70 leading-snug">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <Button asChild variant="hero" size="xl">
            <a href="https://membros.sbharmonizacao.com.br/" target="_blank" rel="noopener noreferrer">
              Acessar Área de Membros <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
          <Button asChild variant="outlineLight" size="xl">
            <a href="/seja-associado">Quero me associar</a>
          </Button>
        </div>
      </div>

      {/* Right: Visual mockup */}
      <div className="relative">
        <div className="absolute -inset-6 bg-gradient-to-br from-accent/30 via-accent/10 to-transparent rounded-3xl blur-3xl" />
        <div className="relative rounded-3xl border border-accent/20 bg-primary/60 backdrop-blur-md p-6 shadow-elegant">
          {/* Browser bar */}
          <div className="flex items-center gap-2 mb-5">
            <span className="h-2.5 w-2.5 rounded-full bg-primary-foreground/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-primary-foreground/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-primary-foreground/20" />
            <div className="ml-3 flex-1 h-6 rounded-md bg-primary-foreground/5 border border-primary-foreground/10 px-3 flex items-center text-[10px] text-primary-foreground/50">
              membros.sbharmonizacao.com.br
            </div>
          </div>

          {/* Live card */}
          <div className="rounded-2xl overflow-hidden border border-primary-foreground/10 bg-gradient-to-br from-primary-foreground/5 to-transparent">
            <div className="aspect-video relative bg-[radial-gradient(circle_at_center,hsl(var(--accent)/0.25),transparent_70%)] flex items-center justify-center">
              <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-500 text-white text-[10px] font-semibold uppercase tracking-wider">
                <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" /> Ao Vivo
              </div>
              <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/70 text-primary-foreground text-[10px]">
                <BellRing className="h-3 w-3 text-accent" /> 248 assistindo
              </div>
              <div className="h-16 w-16 rounded-full bg-accent flex items-center justify-center shadow-gold">
                <PlayCircle className="h-8 w-8 text-accent-foreground" strokeWidth={1.5} />
              </div>
            </div>
            <div className="p-5">
              <p className="text-[10px] uppercase tracking-[0.25em] text-accent mb-2">Tocando agora</p>
              <h4 className="font-serif text-lg leading-tight">
                Mini Lipo: contorno corporal e projeção glútea
              </h4>
              <p className="text-xs text-primary-foreground/60 mt-1">Dr. Rafael Almenara · Live</p>
            </div>
          </div>

          {/* Schedule list */}
          <div className="mt-4 space-y-2">
            <p className="text-[10px] uppercase tracking-[0.25em] text-primary-foreground/50 px-1">Próximas lives</p>
            {[
              { t: "Tratamento de nódulos com enzimas", d: "01/05" },
              { t: "Tratamentos e intercorrências em HOF", d: "08/05" },
            ].map((item) => (
              <div
                key={item.t}
                className="flex items-center gap-3 p-3 rounded-xl border border-primary-foreground/10 bg-primary-foreground/5"
              >
                <div className="h-8 w-8 rounded-lg bg-accent/15 flex items-center justify-center">
                  <Lock className="h-3.5 w-3.5 text-accent" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">{item.t}</p>
                  <p className="text-[10px] text-primary-foreground/50">Estreia {item.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);