import { Link } from "react-router-dom";
import logoGreen from "@/assets/sbh-logo-green.png";
import logoWhite from "@/assets/sbh-logo-white.png";

export const Logo = ({ variant = "dark" }: { variant?: "dark" | "light" }) => {
  const isLight = variant === "light";
  return (
    <Link to="/" className="flex items-center gap-3 group" aria-label="SBH — Sociedade Brasileira de Harmonização">
      <img
        src={isLight ? logoWhite : logoGreen}
        alt="SBH"
        width={240}
        height={80}
        className="h-16 md:h-20 w-auto object-contain transition-smooth group-hover:opacity-90"
      />
      <span
        className={`hidden md:block text-xs uppercase tracking-[0.25em] border-l pl-4 ml-2 leading-tight ${
          isLight
            ? "text-primary-foreground/70 border-primary-foreground/20"
            : "text-muted-foreground border-border"
        }`}
      >
        Sociedade Brasileira<br />de Harmonização
      </span>
    </Link>
  );
};