import { Fragment } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE_OUT } from "./config";

type TitleProps = {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  /** Kreće odmah po učitavanju (za naslove na vrhu stranice), umesto na skrol. */
  immediate?: boolean;
  delay?: number;
};

const word = {
  hidden: { y: "118%" },
  visible: (delay: number) => ({ y: "0%", transition: { duration: 0.95, ease: EASE_OUT, delay } }),
};

/** Naslov čije se reči podižu iza ivice, jedna po jedna. */
export const Title = ({ text, as = "h2", className, immediate = false, delay = 0 }: TitleProps) => {
  const Tag = motion[as];
  const words = text.split(" ");
  const reducedMotion = useReducedMotion();
  const trigger = immediate || reducedMotion
    ? { animate: "visible" }
    : { whileInView: "visible", viewport: { once: true, amount: 0.4 } };

  return (
    <Tag className={className} initial={reducedMotion ? false : "hidden"} {...trigger}>
      {words.map((value, index) => (
        <Fragment key={`${value}-${index}`}>
          <span className="-mb-[0.2em] -mt-[0.22em] inline-block overflow-hidden pb-[0.2em] pt-[0.22em] align-top">
            <motion.span className="inline-block" variants={word} custom={delay + index * 0.055}>
              {value}
            </motion.span>
          </span>
          {index < words.length - 1 && " "}
        </Fragment>
      ))}
    </Tag>
  );
};
