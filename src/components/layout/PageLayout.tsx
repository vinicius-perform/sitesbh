import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export const PageLayout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen flex flex-col bg-background">
    <Navbar />
    <main className="flex-1">{children}</main>
    <Footer />
  </div>
);

export const PageHeader = ({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) => (
  <section className="bg-hero text-primary-foreground py-20 md:py-28 relative overflow-hidden">
    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--accent)/0.4),transparent_50%)]" />
    <div className="container relative">
      {eyebrow && (
        <p className="text-accent text-sm uppercase tracking-[0.3em] mb-4 animate-fade-in">{eyebrow}</p>
      )}
      <h1 className="font-serif text-4xl md:text-6xl font-bold max-w-3xl animate-fade-in-up">{title}</h1>
      {description && (
        <p className="mt-6 text-lg text-primary-foreground/80 max-w-2xl animate-fade-in-up">{description}</p>
      )}
    </div>
  </section>
);