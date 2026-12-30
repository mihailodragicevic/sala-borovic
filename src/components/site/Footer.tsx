import { Link } from "react-router-dom";
import { Facebook, Instagram } from "lucide-react";
import logo from "@/assets/logo.webp";
import {
  CONTACT_ADDRESS,
  CONTACT_EMAIL,
  CONTACT_MAPS_HREF,
  FACEBOOK_HREF,
  INSTAGRAM_HREF,
  PRIMARY_PHONE_DISPLAY,
  PRIMARY_PHONE_HREF,
} from "@/lib/contact";

const pages = [
  { to: "/", label: "Početna" },
  { to: "/o-nama", label: "O nama" },
  { to: "/galerija", label: "Galerija" },
  { to: "/ponude", label: "Ponude" },
  { to: "/kontakt", label: "Kontakt" },
];

const socials = [
  { icon: Instagram, label: "Instagram", href: INSTAGRAM_HREF },
  { icon: Facebook, label: "Facebook", href: FACEBOOK_HREF },
];

const linkClass = "transition-colors hover:text-primary";

export const Footer = () => (
  <footer className="bg-deep pb-24 pt-16 lg:pb-10 lg:pt-20">
    <div className="shell">
      <div className="grid gap-12 md:grid-cols-[1.5fr_0.7fr_1.2fr] lg:gap-20">
        <div>
          <Link to="/" aria-label="Svečana sala Borović, početna" className="inline-block">
            <img src={logo} alt="Svečana sala Borović" width="240" height="98" loading="lazy" className="h-20 w-auto" />
          </Link>
          <p className="mt-6 max-w-sm text-foreground/75">
            Više od trinaest godina ugošćujemo svadbe, rođendane i proslave u srcu Mačve.
          </p>
        </div>

        <nav aria-label="Stranice">
          <ul className="space-y-2">
            {pages.map((page) => (
              <li key={page.to}>
                <Link to={page.to} className={linkClass}>{page.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <a href={PRIMARY_PHONE_HREF} className={`font-serif text-2xl ${linkClass}`}>{PRIMARY_PHONE_DISPLAY}</a>
          <ul className="mt-4 space-y-2">
            <li><a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>{CONTACT_EMAIL}</a></li>
            <li>
              <a href={CONTACT_MAPS_HREF} target="_blank" rel="noreferrer" className={linkClass}>{CONTACT_ADDRESS}</a>
            </li>
          </ul>
          <div className="-ml-3 mt-5 flex">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className={`flex h-11 w-11 items-center justify-center ${linkClass}`}
              >
                <social.icon className="h-[22px] w-[22px]" strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-14 flex flex-col gap-3 border-t border-border/70 pt-6 text-base text-muted-foreground md:flex-row md:justify-between">
        <span>© {new Date().getFullYear()} Svečana sala Borović</span>
        <Link to="/politika-privatnosti" className={linkClass}>Politika privatnosti</Link>
        <span>
          Dizajn i razvoj:{" "}
          <a href="https://mihailodev.com" target="_blank" rel="noopener noreferrer" className={linkClass}>
            Mihailo Dragićević
          </a>
        </span>
      </div>
    </div>
  </footer>
);
