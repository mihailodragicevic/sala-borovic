import { lazy, Suspense, useState } from "react";
import { Title } from "@/components/motion/Title";
import { featuredGalleryImages } from "@/lib/galleryImages";
import { Cta } from "./Cta";
import { GalleryGrid } from "./GalleryGrid";

const GalleryLightbox = lazy(() =>
  import("./GalleryLightbox").then((module) => ({ default: module.GalleryLightbox })),
);

export const Gallery = () => {
  const [selected, setSelected] = useState<number | null>(null);
  const [wasOpened, setWasOpened] = useState(false);

  const open = (index: number) => {
    setWasOpened(true);
    setSelected(index);
  };

  return (
    <section id="galerija" className="pb-24 lg:pb-36">
      <div className="shell">
        <div className="mb-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between lg:mb-14">
          <Title text="Pogledajte salu pre nego što dođete" className="title-lg max-w-[19ch]" />
          <Cta to="/galerija" variant="line" className="self-start sm:self-auto">Cela galerija</Cta>
        </div>

        <GalleryGrid images={featuredGalleryImages} onOpen={open} />

        {wasOpened && (
          <Suspense fallback={null}>
            <GalleryLightbox index={selected} onChange={setSelected} />
          </Suspense>
        )}
      </div>
    </section>
  );
};
