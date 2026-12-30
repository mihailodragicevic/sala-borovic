import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import heroImg from "@/assets/hero-venue.webp";
import heroImgMobile from "@/assets/responsive/hero-venue-mobile.webp";
import { PRIMARY_PHONE_HREF } from "@/lib/contact";
import { Title } from "@/components/motion/Title";
import { EASE_CURTAIN, EASE_OUT } from "@/components/motion/config";
import { Cta } from "./Cta";

const facts = [
  { value: "450", label: "gostiju staje u salu" },
  { value: "13+", label: "godina iskustva" },
  { value: "2000+", label: "održanih proslava" },
  { value: "4,9", label: "prosečna ocena gostiju" },
];

export const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["0%", "0%"] : ["0%", "10%"]);

  return (
    <section
      id="pocetna"
      ref={ref}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden lg:grid lg:grid-cols-[1fr_44vw] lg:items-end"
    >
      {/* Fotografije su uspravne, pa na velikom ekranu dobijaju uspravan okvir umesto da se razvlače. */}
      <motion.div
        className="absolute inset-x-0 top-0 h-[72svh] overflow-hidden lg:bottom-0 lg:left-auto lg:h-auto lg:w-[44vw]"
        initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
        animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
        transition={{ duration: 1.25, ease: EASE_CURTAIN }}
      >
        <motion.div className="absolute inset-0" style={{ y: photoY }}>
          <motion.img
            src={heroImg}
            srcSet={`${heroImgMobile} 768w, ${heroImg} 1086w`}
            sizes="(min-width: 1024px) 44vw, 100vw"
            alt="Unutrašnjost svečane sale Borović u Bogatiću, postavljeni stolovi i luk od balona"
            className="h-full w-full object-cover"
            fetchPriority="high"
            decoding="async"
            width="1086"
            height="1448"
            initial={{ scale: 1.16 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2, ease: EASE_OUT }}
          />
        </motion.div>
        <div className="absolute inset-x-0 -bottom-1 top-0 bg-gradient-to-t from-background from-3% via-background/60 via-50% to-background/15 lg:hidden" />
        <div className="absolute inset-x-0 top-0 hidden h-40 bg-gradient-to-b from-background/80 to-transparent lg:block" />
      </motion.div>
      <div className="absolute inset-x-0 top-[calc(72svh-2px)] h-1 bg-background lg:hidden" aria-hidden="true" />

      <div className="relative z-10 px-5 pb-12 pt-[44svh] sm:px-8 lg:pb-14 lg:pl-[max(3rem,calc((100vw-82rem)/2+3rem))] lg:pr-16 lg:pt-36">
        <Title
          as="h1"
          immediate
          delay={0.35}
          text={"Sala za svadbe i\u00a0proslave u\u00a0Bogatiću"}
          className="title-xl max-w-[12ch]"
        />
        <p className="lead mt-6 max-w-[34ch] text-foreground/85">
          Elegantan prostor u srcu Mačve za venčanja, rođendane i sve vaše svečanosti.
        </p>

        <div className="mt-9 flex flex-col gap-4 sm:flex-row">
          <Cta href={PRIMARY_PHONE_HREF}>Pozovite nas</Cta>
          <Cta to="/galerija" variant="line">Pogledajte galeriju</Cta>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-foreground/20 pt-6 sm:grid-cols-4 lg:mt-16">
          {facts.map((fact) => (
            <div key={fact.label} className="flex flex-col-reverse justify-end">
              <dt className="max-w-[14ch] text-base leading-snug text-foreground/75">{fact.label}</dt>
              <dd className="font-serif text-3xl leading-tight text-primary">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
