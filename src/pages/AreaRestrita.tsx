import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/Logo";
import { Lock } from "lucide-react";
import { toast } from "sonner";

const AreaRestrita = () => {
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Bem-vindo(a) à área do associado!");
  };
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:flex bg-hero text-primary-foreground p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 opacity-25 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--accent)/0.4),transparent_60%)]" />
        <div className="relative [&_a]:text-primary-foreground">
          <Logo variant="light" />
        </div>
        <div className="relative">
          <h2 className="font-serif text-4xl font-bold leading-tight max-w-md">
            O <span className="text-gradient-gold">ecossistema premium</span> dos médicos harmonizadores
          </h2>
          <p className="mt-5 text-primary-foreground/75 max-w-md">
            Acesse cursos exclusivos, certificações, suporte jurídico e o diretório oficial SBH.
          </p>
        </div>
        <p className="relative text-xs text-primary-foreground/60">
          © {new Date().getFullYear()} Sociedade Brasileira de Harmonização
        </p>
      </div>
      <div className="flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8 flex justify-center"><Logo /></div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary text-primary text-xs font-medium mb-5">
            <Lock className="h-3.5 w-3.5" /> Área do Associado
          </div>
          <h1 className="font-serif text-3xl text-primary mb-2">Acesse sua conta</h1>
          <p className="text-muted-foreground mb-8">Entre para acessar seus benefícios exclusivos.</p>

          <form onSubmit={onSubmit} className="space-y-5">
            <div>
              <Label htmlFor="email">E-mail</Label>
              <Input id="email" type="email" placeholder="seu@email.com" required />
            </div>
            <div>
              <div className="flex justify-between items-center">
                <Label htmlFor="password">Senha</Label>
                <a href="#" className="text-xs text-primary hover:text-accent transition-smooth">Esqueci minha senha</a>
              </div>
              <Input id="password" type="password" required />
            </div>
            <Button type="submit" variant="hero" size="lg" className="w-full">
              Entrar
            </Button>
          </form>

          <p className="mt-8 text-sm text-muted-foreground text-center">
            Ainda não é associado?{" "}
            <Link to="/seja-associado" className="text-primary font-medium hover:text-accent transition-smooth">
              Cadastre-se
            </Link>
          </p>

          <p className="mt-10 text-center">
            <Link to="/" className="text-xs text-muted-foreground hover:text-primary transition-smooth">
              ← Voltar ao site
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AreaRestrita;