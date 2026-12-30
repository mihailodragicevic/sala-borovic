import { useState } from "react";
import { motion } from "motion/react";
import { PageHeader } from "@/components/site/PageHeader";
import { CtaBanner } from "@/components/site/CtaBanner";
import { GalleryGrid } from "@/components/site/GalleryGrid";
import { GalleryLightbox } from "@/components/site/GalleryLightbox";
import { Seo } from "@/components/site/Seo";
import { EASE_OUT } from "@/components/motion/config";
import { galleryCategories, type GalleryCategoryId } from "@/lib/galleryImages";

type Filter = "sve" | GalleryCategoryId;

// U pregledu „Sve": jedna velika + četiri male fotografije po celini.
const PREVIEW_COUNT = 5;

const filters: Array<{ id: Filter; label: string }> = [
  { id: "sve", label: "Sve" },
  ...galleryCategories.map(({ id, label }) => ({ id, label })),
];

const GalleryPage = () => {
  const [activeFilter, setActiveFilter] = useState<Filter>("sve");
  const [selected, setSelected] = useState<number | null>(null);

  const showAll = activeFilter !== "sve";
  const visibleCategories = showAll
    ? galleryCategories.filter((category) => category.id === activeFilter)
    : galleryCategories;

  const openCategory = (id: Filter) => {
    setActiveFilter(id);
    document.getElementById("fotografije")?.scrollIntoView({ block: "start" });
  };

  return (
    <>
      <Seo
        title="Galerija | Svečana sala Borović, Bogatić"
        description="Galerija svečane sale Borović u Bogatiću. Pogledajte salu za svadbe Bogatić, dekoraciju, rođendane i proslave kroz fotografije enterijera i atmosfere."
        pathname="/galerija"
      />
      <PageHeader title="Trenuci u našoj sali" subtitle="Sala, dekoracija, hrana i apartman, onako kako izgledaju uživo." />

      <section id="fotografije" className="scroll-mt-24 pb-24 lg:pb-36">
        <div className="shell">
          <div className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0" role="group" aria-label="Izbor fotografija">
            <div className="flex min-w-max gap-7 border-b border-border sm:gap-9">
              {filters.map((filter) => {
                const isActive = filter.id === activeFilter;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`relative py-4 transition-colors ${
                      isActive ? "text-foreground" : "text-foreground/70 hover:text-foreground"
                    }`}
                  >
                    {filter.label}
                    {isActive && (
                      <motion.span
                        layoutId="gallery-filter"
                        className="absolute inset-x-0 -bottom-px h-0.5 bg-primary"
                        transition={{ duration: 0.5, ease: EASE_OUT }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-14 space-y-20 lg:mt-20 lg:space-y-32">
            {visibleCategories.map((category) => {
              const images = showAll ? category.images : category.images.slice(0, PREVIEW_COUNT);
              const hasMore = !showAll && category.images.length > PREVIEW_COUNT;

              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <h2 className="title-lg">{category.label}</h2>
                      <p className="mt-2 max-w-[52ch] text-foreground/80">{category.description}</p>
                    </div>
                    {hasMore && (
                      <button
                        type="button"
                        onClick={() => openCategory(category.id)}
                        className="text-link shrink-0 self-start text-primary sm:self-auto"
                      >
                        Svih {category.images.length} fotografija
                      </button>
                    )}
                  </div>
                  <GalleryGrid images={images} onOpen={setSelected} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <GalleryLightbox index={selected} onChange={setSelected} />
      <CtaBanner />
    </>
  );
};

export default GalleryPage;
