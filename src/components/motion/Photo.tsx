import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";
import { EASE_CURTAIN, EASE_OUT } from "./config";

type PhotoProps = {
  src: string;
  alt: string;
  /** Odnos stranica i veličina okvira, npr. "aspect-[3/4]". */
  className?: string;
  sizes?: string;
  srcSet?: string;
  priority?: boolean;
  immediate?: boolean;
  delay?: number;
  /** Tačka fokusa kad se slika seče, npr. "50% 70%". */
  position?: string;
  children?: React.ReactNode;
};

const curtain = {
  hidden: { clipPath: "inset(0% 0% 100% 0%)" },
  visible: (delay: number) => ({
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 1.15, ease: EASE_CURTAIN, delay },
  }),
};

const settle = {
  hidden: { scale: 1.18 },
  visible: (delay: number) => ({ scale: 1, transition: { duration: 1.7, ease: EASE_OUT, delay } }),
};

/** Fotografija koja se otkriva kao zavesa i blago klizi u okviru dok se skroluje. */
export const Photo = ({
  src,
  alt,
  className,
  sizes,
  srcSet,
  priority = false,
  immediate = false,
  delay = 0,
  position,
  children,
}: PhotoProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["0%", "0%"] : ["-4.5%", "4.5%"]);
  const trigger = immediate || reducedMotion
    ? { animate: "visible" }
    : { whileInView: "visible", viewport: { once: true, amount: 0.2 } };

  return (
    <motion.div ref={ref} className={cn("relative", className)} initial={reducedMotion ? false : "hidden"} {...trigger}>
      <motion.div className="absolute inset-0 overflow-hidden" variants={curtain} custom={delay}>
        <motion.div className="absolute inset-x-0 -inset-y-[6%]" style={{ y }}>
          <motion.img
            src={src}
            srcSet={srcSet}
            alt={alt}
            sizes={sizes}
            className="h-full w-full object-cover"
            style={{ objectPosition: position }}
            variants={settle}
            custom={delay}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
            decoding="async"
          />
        </motion.div>
        {children}
      </motion.div>
    </motion.div>
  );
};
