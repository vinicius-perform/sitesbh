import { Link } from "react-router-dom";

export const Logo = ({ variant = "dark" }: { variant?: "dark" | "light" }) => {
  const isLight = variant === "light";
  return (
    <Link to="/" className="flex items-center gap-3 group">
      <div className="relative h-11 w-11 rounded-full bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center shadow-card-soft group-hover:shadow-gold transition-smooth">
        <span className="font-serif text-accent text-lg font-bold">S</span>
        <div className="absolute inset-0 rounded-full ring-1 ring-accent/40" />
      </div>
      <div className="flex flex-col leading-tight">
        <span className={`font-serif text-xl font-bold ${isLight ? "text-primary-foreground" : "text-primary"}`}>
          SBH
        </span>
        <span className={`text-[10px] uppercase tracking-[0.2em] ${isLight ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
          Harmonização Médica
        </span>
      </div>
    </Link>
  );
};