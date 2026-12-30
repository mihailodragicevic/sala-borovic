import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Phone } from "lucide-react";
import { PRIMARY_PHONE_HREF } from "@/lib/contact";
import { EASE_OUT } from "@/components/motion/config";

/** Na telefonu: dugme za poziv koje se pojavi tek kad se prođe vrh stranice. */
export const MobileCallButton = () => {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  useMotionValueEvent(scrollY, "change", (value) => setVisible(value > 520));

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={PRIMARY_PHONE_HREF}
          aria-label="Pozovite nas"
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_6px_20px_hsl(var(--deep)/0.6)] lg:hidden"
          initial={{ y: 90 }}
          animate={{ y: 0 }}
          exit={{ y: 90 }}
          whileTap={{ scale: 0.94 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
        </motion.a>
      )}
    </AnimatePresence>
  );
};
