import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";

type Step = { title: string; text: string };

/** Koraci dogovora. Linija se iscrtava kako se skroluje, a koraci se redom „pale". */
export const ProcessSteps = ({ steps }: { steps: Step[] }) => {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 65%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const [reached, setReached] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setReached(value <= 0 ? 0 : Math.min(steps.length, Math.floor(value * steps.length + 0.15) + 1));
  });

  return (
    <ol ref={ref} className="relative">
      <span className="absolute bottom-6 left-6 top-6 w-px bg-border" aria-hidden="true" />
      <motion.span
        className="absolute bottom-6 left-6 top-6 w-px origin-top bg-primary"
        style={{ scaleY: progress }}
        aria-hidden="true"
      />
      {steps.map((step, index) => {
        const isReached = index < reached;
        return (
          <li key={step.title} className="relative pb-14 pl-20 last:pb-0 lg:pb-20 lg:pl-28">
            <span
              className={`absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full border font-serif text-xl transition-colors duration-500 ${
                isReached
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground/80"
              }`}
              aria-hidden="true"
            >
              {index + 1}
            </span>
            <h3 className="title-md pt-1">{step.title}</h3>
            <p className="mt-3 max-w-[46ch] text-foreground/80">{step.text}</p>
          </li>
        );
      })}
    </ol>
  );
};
