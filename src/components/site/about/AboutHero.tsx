import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import hero from "@/assets/Unutrasnjost sale.webp";
import { Title } from "@/components/motion/Title";
import { EASE_OUT } from "@/components/motion/config";
import { Cta } from "../Cta";

/** Naslov, pa fotografija sale koja se širi do ivica ekrana dok se skroluje. */
export const AboutHero = () => {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 12%"] });
  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? ["inset(0% 0% 0% 0%)", "inset(0% 0% 0% 0%)"] : ["inset(12% 22% 0% 22%)", "inset(0% 0% 0% 0%)"],
  );
  const y = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["0%", "0%"] : ["-8%", "0%"]);

  return (
    <section className="overflow-hidden pt-36 lg:pt-48">
      <div className="shell flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
        <Title as="h1" immediate text="Mesto gde svaki trenutak postaje uspomena" className="title-xl max-w-[13ch]" />
        <div className="lg:max-w-[23rem] lg:pb-3">
          <p className="lead text-foreground/85">Elegantan ambijent u srcu Mačve, kreiran za proslave koje se pamte.</p>
          <div className="mt-8">
            <Cta to="/galerija" variant="line">Pogledajte galeriju</Cta>
          </div>
        </div>
      </div>

      <motion.div
        ref={ref}
        className="relative mt-14 aspect-[4/5] overflow-hidden sm:aspect-[16/10] lg:mt-20 lg:aspect-[16/8.5]"
        style={{ clipPath }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.45 }}
      >
        <motion.img
          src={hero}
          alt="Unutrašnjost sale Borović sa postavljenim stolovima"
          className="absolute inset-x-0 -top-[6%] h-[112%] w-full object-cover object-[50%_62%]"
          style={{ y }}
          fetchPriority="high"
          decoding="async"
          sizes="100vw"
        />
      </motion.div>
    </section>
  );
};
