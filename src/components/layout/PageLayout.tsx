import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export const PageLayout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen flex flex-col bg-background">
    <Navbar />
    <main className="flex-1 pt-[92px]">{children}</main>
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
  <section className="bg-hero text-primary-foreground py-24 md:py-32 relative overflow-hidden">
    <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary-foreground)/0.04)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary-foreground)/0.03)_1px,transparent_1px)] bg-[size:82px_82px]" />
    <div className="container relative">
      {eyebrow && (
        <p className="text-accent text-sm uppercase tracking-[0.3em] mb-4 animate-fade-in">{eyebrow}</p>
      )}
      <h1 className="font-serif text-5xl md:text-7xl font-bold max-w-4xl leading-[1.02] animate-fade-in-up">{title}</h1>
      {description && (
        <p className="mt-6 text-lg text-primary-foreground/80 max-w-2xl animate-fade-in-up">{description}</p>
      )}
    </div>
  </section>
);