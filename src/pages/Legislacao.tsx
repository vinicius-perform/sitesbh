import { PageLayout, PageHeader } from "@/components/layout/PageLayout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FileText } from "lucide-react";

const docs = [
  { title: "Resolução CFM nº 2.217/2018", desc: "Código de Ética Médica vigente." },
  { title: "Resolução CFM nº 2.219/2018", desc: "Diretrizes para procedimentos estéticos." },
  { title: "Parecer CFM sobre Harmonização", desc: "Atribuição médica e responsabilidade técnica." },
  { title: "Código de Conduta SBH", desc: "Compromissos éticos dos associados." },
];

const faqs = [
  {
    q: "Quem pode realizar harmonização médica no Brasil?",
    a: "A harmonização é ato médico e deve ser realizada exclusivamente por profissionais com CRM ativo, conforme determinações do CFM.",
  },
  {
    q: "Posso utilizar PMMA na minha prática?",
    a: "Sim, dentro dos parâmetros aprovados pela ANVISA e seguindo protocolos de segurança baseados em evidências.",
  },
  {
    q: "Quais são as obrigações éticas do associado SBH?",
    a: "Atuar com transparência, manter educação continuada, respeitar o código de ética e priorizar a segurança do paciente.",
  },
];

const Legislacao = () => (
  <PageLayout>
    <PageHeader
      eyebrow="Legislação & Ética"
      title="Prática segura, ética e em conformidade"
      description="Os documentos e diretrizes que orientam a atuação do médico harmonizador."
    />
    <section className="py-20 bg-mist text-secondary-foreground">
      <div className="container grid lg:grid-cols-2 gap-12">
        <div>
          <h2 className="font-serif text-4xl text-secondary-foreground mb-8">Documentos oficiais</h2>
          <div className="space-y-4">
            {docs.map((d) => (
              <a
                key={d.title}
                href="#"
                className="flex items-start gap-4 p-5 rounded-2xl border border-secondary-foreground/10 bg-white/75 hover:border-brand-aqua/40 hover:shadow-card-soft transition-smooth"
              >
                <div className="h-10 w-10 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-secondary-foreground">{d.title}</h3>
                  <p className="text-sm text-secondary-foreground/60">{d.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-serif text-4xl text-secondary-foreground mb-8">Perguntas frequentes</h2>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="rounded-2xl border border-secondary-foreground/10 bg-white/75 px-5">
                <AccordionTrigger className="text-left font-medium text-secondary-foreground hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-secondary-foreground/80 leading-relaxed pb-4 pt-1">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  </PageLayout>
);

export default Legislacao;