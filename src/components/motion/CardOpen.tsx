import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { EASE_CURTAIN } from "./config";

type CardOpenProps = { children: React.ReactNode; className?: string; immediate?: boolean; delay?: number };

/** Papirna kartica (jelovnik, pozivnica) koja se otvara od sredine, kao presavijena. */
export const CardOpen = ({ children, className, immediate = false, delay = 0 }: CardOpenProps) => {
  const reducedMotion = useReducedMotion();
  const trigger = immediate || reducedMotion
    ? { animate: "open" }
    : { whileInView: "open", viewport: { once: true, amount: 0.25 } };

  return (
    <motion.div initial={reducedMotion ? false : "closed"} {...trigger}>
      <motion.div
        className={cn("scoop paper-card", className)}
        variants={{
          closed: { clipPath: "inset(0% 50% 0% 50%)" },
          open: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.2, ease: EASE_CURTAIN, delay } },
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};
