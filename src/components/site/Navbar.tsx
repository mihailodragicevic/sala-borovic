import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import logo from "@/assets/logo.webp";
import { PRIMARY_PHONE_HREF } from "@/lib/contact";
import { EASE_OUT } from "@/components/motion/config";
import { Cta, PhoneLine } from "./Cta";

const links = [
  { to: "/", label: "Početna" },
  { to: "/o-nama", label: "O nama" },
  { to: "/galerija", label: "Galerija" },
  { to: "/ponude", label: "Ponude" },
  { to: "/kontakt", label: "Kontakt" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${
        scrolled || open ? "border-border bg-background" : "border-transparent"
      }`}
    >
      <div className="shell flex h-20 items-center gap-10 lg:h-[5.5rem]">
        <Link to="/" aria-label="Svečana sala Borović, početna" className="shrink-0">
          <img src={logo} alt="Svečana sala Borović" width="240" height="98" className="h-12 w-auto lg:h-14" />
        </Link>

        <nav className="ml-4 hidden items-center gap-8 lg:flex" aria-label="Glavni meni">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === "/"} className="group relative py-2 text-lg">
              {({ isActive }) => (
                <>
                  <span
                    className={`transition-colors ${
                      isActive ? "text-foreground" : "text-foreground/75 group-hover:text-foreground"
                    }`}
                  >
                    {link.label}
                  </span>
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-1 flex justify-center text-primary">
                      <motion.span
                        layoutId="nav-tile"
                        className="block h-[7px] w-[7px] bg-current"
                        style={{ rotate: 45 }}
                        transition={{ duration: 0.6, ease: EASE_OUT }}
                      />
                    </span>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto hidden lg:block">
          <Cta href={PRIMARY_PHONE_HREF} size="sm">Pozovite nas</Cta>
        </div>

        <button
          type="button"
          className="-mr-3 ml-auto flex h-12 w-12 items-center justify-center lg:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Zatvori meni" : "Otvori meni"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          <span className="relative block h-3 w-7">
            <motion.span
              className="absolute inset-x-0 top-0 h-px bg-foreground"
              animate={open ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
            />
            <motion.span
              className="absolute inset-x-0 bottom-0 h-px bg-foreground"
              animate={open ? { y: -5, rotate: -45 } : { y: 0, rotate: 0 }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
            />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            className="overflow-hidden bg-background lg:hidden"
            initial={{ height: 0 }}
            animate={{ height: "calc(100dvh - 5rem)" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
          >
            <div className="shell flex h-[calc(100dvh-5rem)] flex-col justify-between overflow-y-auto pb-10 pt-6">
              <nav className="flex flex-col" aria-label="Glavni meni">
                {links.map((link, index) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.45, ease: EASE_OUT, delay: 0.08 + index * 0.05 }}
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === "/"}
                      className={({ isActive }) =>
                        `flex items-center justify-between border-b border-border py-4 font-serif text-3xl ${
                          isActive ? "text-primary" : "text-foreground"
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-10 flex flex-col items-center gap-6">
                <Cta to="/kontakt" className="w-full">Pošaljite upit</Cta>
                <PhoneLine />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
