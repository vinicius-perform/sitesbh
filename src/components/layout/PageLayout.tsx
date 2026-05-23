import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export const PageLayout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen flex flex-col bg-background">
    <Navbar />
    <main className="flex-1 pt-[116px] md:pt-[125px]">{children}</main>
    <Footer />
  </div>
);

import { BodySymbol } from "@/components/brand/BodySymbol";

export const PageHeader = ({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) => (
  <section className="bg-hero text-primary-foreground py-28 md:py-40 relative overflow-hidden border-b border-accent/15">
    <BodySymbol className="absolute right-[5%] top-1/2 -translate-y-1/2 h-[120%] w-auto text-accent/12 pointer-events-none hidden md:block" />
    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/35 to-transparent" />
    <div className="container relative">
      {eyebrow && (
        <div className="flex items-center gap-4 mb-6 animate-fade-in">
          <span className="gold-rule" />
          <p className="text-accent text-[11px] uppercase tracking-[0.42em]">{eyebrow}</p>
        </div>
      )}
      <h1 className="font-serif text-5xl md:text-7xl font-normal max-w-4xl leading-[1.05] tracking-tight animate-fade-in-up">{title}</h1>
      {description && (
        <p className="mt-7 text-lg md:text-xl text-primary-foreground/75 max-w-2xl font-light leading-relaxed animate-fade-in-up">{description}</p>
      )}
    </div>
  </section>
);