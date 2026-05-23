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

export const PageHeader = ({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) => (
  <section className="bg-hero text-primary-foreground py-28 md:py-40 relative overflow-hidden border-b border-accent/15 shadow-[inset_0_0_100px_rgba(0,0,0,0.5)]">
    {/* Texture Grain */}
    <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22 opacity=%220.04%22/%3E%3C/svg%3E')] mix-blend-overlay pointer-events-none" />
    
    {/* Glow */}
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--brand-aqua)/0.15),transparent_65%)] pointer-events-none blur-3xl" />

    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/35 to-transparent" />
    <div className="container relative z-10">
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