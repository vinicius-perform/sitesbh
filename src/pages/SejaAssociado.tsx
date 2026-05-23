import { PageLayout, PageHeader } from "@/components/layout/PageLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { toast } from "sonner";

const perks = [
  "Selo oficial de associado SBH",
  "Acesso ao clube de benefícios premium",
  "Cursos, fellowships e congressos exclusivos",
  "Suporte jurídico e ético contínuo",
  "Networking nacional e internacional",
  "Diretório público de médicos certificados",
];

const SejaAssociado = () => {
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Solicitação enviada! Entraremos em contato em breve.");
  };

  return (
    <PageLayout>
      <PageHeader
        eyebrow="Associe-se"
        title="Eleve sua carreira ao próximo nível"
        description="Junte-se à comunidade médica que está moldando o futuro da harmonização no Brasil."
      />
      <section className="py-20 bg-mist text-secondary-foreground">
        <div className="container grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="font-serif text-4xl text-secondary-foreground mb-6">O que você recebe</h2>
            <ul className="space-y-4">
              {perks.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span className="h-6 w-6 rounded-full bg-gold flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="h-3.5 w-3.5 text-accent-foreground" />
                  </span>
                  <span className="text-secondary-foreground/75">{p}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 p-6 rounded-2xl bg-white/65 border border-secondary-foreground/10">
              <p className="text-sm text-secondary-foreground/65">
                Aprovação sujeita à validação do CRM ativo e adesão ao código de ética da SBH.
              </p>
            </div>
          </div>

          <form onSubmit={onSubmit} className="rounded-[1.5rem] bg-white/80 border border-secondary-foreground/10 p-8 shadow-elegant space-y-5">
            <h3 className="font-serif text-2xl text-secondary-foreground">Formulário de associação</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Nome completo</Label>
                <Input id="name" required className="bg-white border-primary/15 text-secondary-foreground shadow-sm focus-visible:ring-accent" />
              </div>
              <div>
                <Label htmlFor="crm">CRM</Label>
                <Input id="crm" required className="bg-white border-primary/15 text-secondary-foreground shadow-sm focus-visible:ring-accent" />
              </div>
            </div>
            <div>
              <Label htmlFor="email">E-mail profissional</Label>
              <Input id="email" type="email" required className="bg-white border-primary/15 text-secondary-foreground shadow-sm focus-visible:ring-accent" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="phone">Telefone</Label>
                <Input id="phone" required className="bg-white border-primary/15 text-secondary-foreground shadow-sm focus-visible:ring-accent" />
              </div>
              <div>
                <Label htmlFor="city">Cidade / UF</Label>
                <Input id="city" required className="bg-white border-primary/15 text-secondary-foreground shadow-sm focus-visible:ring-accent" />
              </div>
            </div>
            <div>
              <Label htmlFor="msg">Conte-nos sobre sua atuação</Label>
              <Textarea id="msg" rows={4} className="bg-white border-primary/15 text-secondary-foreground shadow-sm focus-visible:ring-accent resize-none" />
            </div>
            <Button type="submit" variant="gold" size="lg" className="w-full">
              Enviar solicitação
            </Button>
          </form>
        </div>
      </section>
    </PageLayout>
  );
};

export default SejaAssociado;