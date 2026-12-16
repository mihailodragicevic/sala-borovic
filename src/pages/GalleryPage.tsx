import { useEffect, useRef, useState } from "react";
import { Layout } from "@/components/site/Layout";
import { PageHeader } from "@/components/site/PageHeader";
import { CtaBanner } from "@/components/site/CtaBanner";
import { Seo } from "@/components/site/Seo";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { galleryCategories, galleryImages, type GalleryImage } from "@/lib/galleryImages";
import { cn } from "@/lib/utils";

type Filter = "sve" | (typeof galleryCategories)[number]["id"];

// Images shown per section in the "Sve" overview (1 large + 4 = tidy block).
const PREVIEW_COUNT = 5;

const GalleryTile = ({
  image,
  big,
  centered,
  onOpen,
}: {
  image: GalleryImage;
  big: boolean;
  centered: boolean;
  onOpen: () => void;
}) => (
  <div
    className={cn(
      "reveal-up group relative cursor-pointer overflow-hidden rounded-2xl",
      big && "lg:col-span-2 lg:row-span-2",
      // Orphan last tile (odd count) sits centered under the 2-col mobile grid
      // instead of alone in the left column; mosaic is untouched from lg up.
      centered && "col-span-2 mx-auto w-[calc(50%-0.5rem)] lg:col-span-1 lg:mx-0 lg:w-auto",
    )}
    onClick={onOpen}
    onKeyDown={(event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        onOpen();
      }
    }}
    role="button"
    tabIndex={0}
    aria-label={`Otvori sliku: ${image.alt}`}
  >
    <img
      src={image.src}
      alt={image.alt}
      loading="lazy"
      decoding="async"
      sizes={big ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-50" />
  </div>
);

const GalleryPage = () => {
  const [activeFilter, setActiveFilter] = useState<Filter>("sve");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const galleryRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  const openModal = (index: number) => {
    setSelectedIndex(index);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedIndex(null);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isModalOpen) return;
      if (event.key === "ArrowLeft") {
        setSelectedIndex((current) =>
          current === null ? current : (current + galleryImages.length - 1) % galleryImages.length,
        );
      }
      if (event.key === "ArrowRight") {
        setSelectedIndex((current) =>
          current === null ? current : (current + 1) % galleryImages.length,
        );
      }
      if (event.key === "Escape") closeModal();
    };

    if (isModalOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isModalOpen]);

  // useReveal only observes on mount, so tiles mounted by a filter change would
  // stay at opacity:0. Reveal freshly-shown tiles after each change (first load
  // keeps its scroll-triggered animation via useReveal).
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const id = requestAnimationFrame(() => {
      galleryRef.current
        ?.querySelectorAll(".reveal-up:not(.in-view)")
        .forEach((el) => el.classList.add("in-view"));
    });
    return () => cancelAnimationFrame(id);
  }, [activeFilter]);

  const visibleCategories =
    activeFilter === "sve"
      ? galleryCategories
      : galleryCategories.filter((category) => category.id === activeFilter);

  return (
    <Layout>
      <Seo
        title="Galerija | Svečana sala Borović, Bogatić"
        description="Galerija svečane sale Borović u Bogatiću. Pogledajte salu za svadbe Bogatić, dekoraciju, rođendane i proslave kroz fotografije enterijera i atmosfere."
        pathname="/galerija"
      />
      <PageHeader
        eyebrow="Galerija"
        title={<>Trenuci u <span className="text-gradient italic">našoj sali</span></>}
        subtitle="Pogledajte atmosferu nezaboravnih večeri koje smo zajedno sa našim gostima stvarali."
      />

      <section className="pb-28" ref={galleryRef}>
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => setActiveFilter("sve")}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-5 py-2 text-sm transition-colors",
                activeFilter === "sve"
                  ? "border-transparent bg-primary text-primary-foreground"
                  : "border-border text-foreground/75 hover:border-primary/50 hover:text-foreground",
              )}
            >
              Sve
            </button>
            {galleryCategories.map((category) => {
              const active = activeFilter === category.id;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveFilter(category.id)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-5 py-2 text-sm transition-colors",
                    active
                      ? "border-transparent bg-primary text-primary-foreground"
                      : "border-border text-foreground/75 hover:border-primary/50 hover:text-foreground",
                  )}
                >
                  <span>{category.label}</span>
                  <span className={cn("text-xs", active ? "text-primary-foreground/70" : "text-primary/80")}>
                    {category.images.length}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-16 space-y-20">
            {visibleCategories.map((category) => {
              const showAll = activeFilter !== "sve";
              const images = showAll ? category.images : category.images.slice(0, PREVIEW_COUNT);
              const hasMore = category.images.length > PREVIEW_COUNT;

              return (
                <div key={category.id}>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <h2 className="font-serif text-3xl leading-tight sm:text-4xl">{category.label}</h2>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-foreground/60">
                        {category.description}
                      </p>
                    </div>
                    {activeFilter === "sve" && hasMore && (
                      <button
                        onClick={() => setActiveFilter(category.id)}
                        className="shrink-0 text-sm text-primary underline-offset-4 hover:underline"
                      >
                        Sve fotografije ({category.images.length})
                      </button>
                    )}
                  </div>

                  <div className="mt-6 grid auto-rows-[220px] grid-cols-2 gap-4 lg:auto-rows-[260px] lg:grid-cols-4">
                    {images.map((image, index) => (
                      <GalleryTile
                        key={image.key}
                        image={image}
                        big={index === 0}
                        centered={index === images.length - 1 && images.length % 2 === 1}
                        onOpen={() => openModal(image.index)}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="fixed inset-0 z-50 m-0 flex max-h-none max-w-none translate-x-0 translate-y-0 items-center justify-center border-none bg-black/95 p-0 shadow-none">
          {selectedIndex !== null && (
            <div className="relative flex h-full w-full items-center justify-center px-4 py-8 sm:px-8">
              <button
                onClick={closeModal}
                className="absolute right-4 top-4 z-50 rounded-full bg-black/60 p-3 text-white transition-colors hover:bg-black/80"
                aria-label="Zatvori galeriju"
              >
                <X className="h-6 w-6" />
              </button>

              <button
                onClick={() =>
                  setSelectedIndex((selectedIndex + galleryImages.length - 1) % galleryImages.length)
                }
                className="absolute left-4 top-1/2 z-50 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white transition-colors hover:bg-black/80"
                aria-label="Prethodna slika"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <button
                onClick={() => setSelectedIndex((selectedIndex + 1) % galleryImages.length)}
                className="absolute right-4 top-1/2 z-50 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white transition-colors hover:bg-black/80"
                aria-label="Sledeća slika"
              >
                <ChevronRight className="h-6 w-6" />
              </button>

              <div className="flex h-[78vh] w-full max-w-[1200px] items-center justify-center">
                <img
                  src={galleryImages[selectedIndex].src}
                  alt={galleryImages[selectedIndex].alt}
                  decoding="async"
                  className="h-full w-auto max-w-full rounded-2xl object-contain"
                />
              </div>

              <div className="pointer-events-none absolute bottom-4 left-1/2 z-50 -translate-x-1/2 rounded-full bg-black/70 px-4 py-2 text-sm text-white">
                {selectedIndex + 1} / {galleryImages.length}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <CtaBanner />
    </Layout>
  );
};

export default GalleryPage;
