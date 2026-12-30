import { AnimatePresence, motion } from "motion/react";
import type { GalleryImage } from "@/lib/galleryImages";
import { EASE_OUT } from "@/components/motion/config";

type GalleryGridProps = { images: GalleryImage[]; onOpen: (index: number) => void };

/**
 * Uspravne fotografije u uspravnim poljima (3:4), prva preko četiri polja,
 * tako da se slike ne seku popreko.
 */
export const GalleryGrid = ({ images, onOpen }: GalleryGridProps) => (
  <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
    <AnimatePresence mode="popLayout" initial={false}>
      {images.map((image, position) => (
        <motion.button
          key={image.key}
          type="button"
          layout
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.94 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          onClick={() => onOpen(image.index)}
          aria-label={`Otvori fotografiju: ${image.alt}`}
          className={`group relative aspect-[3/4] overflow-hidden bg-card ${
            position === 0 ? "col-span-2 row-span-2" : ""
          }`}
        >
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            decoding="async"
            sizes={position === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
            className="h-full w-full object-cover transition-[filter] duration-500 group-hover:brightness-110"
          />
        </motion.button>
      ))}
    </AnimatePresence>
  </div>
);
