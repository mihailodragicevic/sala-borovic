import { Link } from "react-router-dom";
import { PRIMARY_PHONE_DISPLAY, PRIMARY_PHONE_HREF } from "@/lib/contact";
import { cn } from "@/lib/utils";

type Variant = "gold" | "line" | "ink";
type Size = "sm" | "lg";

const variants: Record<Variant, string> = {
  gold: "btn-gold", // glavna radnja
  line: "btn-line", // sporedna radnja
  ink: "btn-ink", // na papirnoj kartici
};

const sizes: Record<Size, string> = {
  sm: "h-12 px-6",
  lg: "h-[3.75rem] px-9",
};

type CtaProps = {
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
} & ({ to: string; href?: never } | { href: string; to?: never });

export const ctaClass = (variant: Variant = "gold", size: Size = "lg", className?: string) =>
  cn("btn scoop", variants[variant], sizes[size], className);

export const Cta = ({ children, variant, size, className, to, href }: CtaProps) => {
  const classes = ctaClass(variant, size, className);
  if (to) return <Link to={to} className={classes}>{children}</Link>;
  return <a href={href} className={classes}>{children}</a>;
};

/** Broj telefona uz dugme: natpis gore, broj u jednom redu ispod. */
export const PhoneLine = ({ label = "ili nas pozovite", className }: { label?: string; className?: string }) => (
  <a href={PRIMARY_PHONE_HREF} className={cn("phone-line", className)}>
    <span className="text-base opacity-75">{label}</span>
    <span className="phone-line-number">{PRIMARY_PHONE_DISPLAY}</span>
  </a>
);

type ActionsProps = {
  children: React.ReactNode;
  className?: string;
  /** Za kratke natpise na dugmetu: prelazi u jedan red i u užoj koloni. */
  short?: boolean;
};

/** Red sa dugmetom i telefonom. U uskoj koloni se slaže vertikalno umesto da lomi tekst. */
export const Actions = ({ children, className, short = false }: ActionsProps) => (
  <div className={cn(short ? "actions-short" : "actions", className)}>
    <div className="actions-row">{children}</div>
  </div>
);
