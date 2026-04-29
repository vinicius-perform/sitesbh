import { PageLayout, PageHeader } from "@/components/layout/PageLayout";
import { ArrowRight } from "lucide-react";

const articles = [
  { tag: "Pesquisa", date: "Mar 2026", title: "Avanços no uso de PMMA: segurança e durabilidade", excerpt: "Revisão sistemática sobre o estado da arte em bioimplantes." },
  { tag: "Clínica", date: "Fev 2026", title: "Protocolos de harmonização facial baseados em evidências", excerpt: "Como estruturar planos de tratamento personalizados e seguros." },
  { tag: "Ética", date: "Jan 2026", title: "Comunicação responsável em redes sociais", excerpt: "Diretrizes para divulgação ética da prática médica estética." },
  { tag: "Educação", date: "Dez 2025", title: "Tendências em fellowship internacional", excerpt: "Caminhos para qualificação avançada fora do Brasil." },
];

const Publicacoes = () => (
  <PageLayout>
    <PageHeader
      eyebrow="Conhecimento"
      title="Publicações e estudos científicos"
      description="Conteúdo curado por especialistas para impulsionar sua prática médica."
    />
    <section className="py-20 bg-mist text-secondary-foreground">
      <div className="container grid md:grid-cols-2 gap-6">
        {articles.map((a) => (
          <article key={a.title} className="group rounded-[1.5rem] bg-white/75 border border-secondary-foreground/10 p-7 shadow-card-soft hover:shadow-elegant hover:-translate-y-1 transition-smooth">
            <div className="flex items-center gap-3 text-xs text-secondary-foreground/55 mb-4">
              <span className="px-3 py-1 rounded-full bg-accent/10 text-accent font-medium">{a.tag}</span>
              <span>{a.date}</span>
            </div>
            <h3 className="font-serif text-2xl text-secondary-foreground mb-3">{a.title}</h3>
            <p className="text-secondary-foreground/65 mb-5">{a.excerpt}</p>
            <a href="#" className="inline-flex items-center text-sm font-medium text-secondary-foreground group-hover:text-brand-aqua transition-smooth">
              Ler artigo <ArrowRight className="h-4 w-4 ml-1" />
            </a>
          </article>
        ))}
      </div>
    </section>
  </PageLayout>
);

export default Publicacoes;