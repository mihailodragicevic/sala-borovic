import { useEffect, useRef, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { galleryImages } from "@/lib/galleryImages";
import { EASE_OUT } from "@/components/motion/config";

type GalleryLightboxProps = {
  index: number | null;
  onChange: (index: number | null) => void;
};

const slide = {
  enter: (direction: number) => ({ x: direction * 80, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction * -80, opacity: 0 }),
};

const controlClass =
  "flex h-12 w-12 items-center justify-center text-foreground/85 transition-colors hover:text-primary";

export const GalleryLightbox = ({ index, onChange }: GalleryLightboxProps) => {
  const [direction, setDirection] = useState(0);
  const returnFocusTo = useRef<HTMLElement | null>(null);
  const isOpen = index !== null;

  const go = (step: number) => {
    if (index === null) return;
    setDirection(step);
    onChange((index + step + galleryImages.length) % galleryImages.length);
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") go(-1);
      if (event.key === "ArrowRight") go(1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  const image = index === null ? null : galleryImages[index];

  return (
    <DialogPrimitive.Root
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) {
          setDirection(0);
          onChange(null);
        }
      }}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[60] bg-deep/95 data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          onOpenAutoFocus={() => {
            returnFocusTo.current = document.activeElement as HTMLElement | null;
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            returnFocusTo.current?.focus({ preventScroll: true });
          }}
          className="fixed inset-0 z-[60] flex flex-col outline-none"
        >
          <DialogPrimitive.Title className="sr-only">Fotografije sale</DialogPrimitive.Title>
          {image && (
            <MotionConfig reducedMotion="user">
              <div className="flex items-center justify-between px-3 pt-3 sm:px-6">
                <span className="pl-3 text-foreground/80">
                  {image.index + 1} od {galleryImages.length}
                </span>
                <DialogPrimitive.Close className={controlClass} aria-label="Zatvori galeriju">
                  <X className="h-6 w-6" strokeWidth={1.5} />
                </DialogPrimitive.Close>
              </div>

              <div className="relative min-h-0 flex-1 overflow-hidden">
                <AnimatePresence initial={false} custom={direction}>
                  <motion.img
                    key={image.key}
                    src={image.src}
                    alt={image.alt}
                    draggable={false}
                    custom={direction}
                    variants={slide}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.4, ease: EASE_OUT }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.6}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -70 || info.velocity.x < -500) go(1);
                      else if (info.offset.x > 70 || info.velocity.x > 500) go(-1);
                    }}
                    className="absolute inset-0 m-auto max-h-full max-w-full cursor-grab touch-pan-y select-none px-3 active:cursor-grabbing sm:px-20"
                  />
                </AnimatePresence>
              </div>

              <div className="flex items-center justify-center gap-6 py-3 sm:py-5">
                <button type="button" onClick={() => go(-1)} className={controlClass} aria-label="Prethodna fotografija">
                  <ChevronLeft className="h-7 w-7" strokeWidth={1.25} />
                </button>
                <button type="button" onClick={() => go(1)} className={controlClass} aria-label="Sledeća fotografija">
                  <ChevronRight className="h-7 w-7" strokeWidth={1.25} />
                </button>
              </div>
            </MotionConfig>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
};
