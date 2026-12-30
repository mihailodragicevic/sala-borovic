export type GalleryCategoryId =
  | "sala"
  | "matura"
  | "svedski-sto"
  | "hrana"
  | "apartman";

export type GalleryImage = {
  src: string;
  alt: string;
  key: string;
  category: GalleryCategoryId;
  index: number;
};

export type GalleryCategory = {
  id: GalleryCategoryId;
  label: string;
  description: string;
  images: GalleryImage[];
};

const imageModules = import.meta.glob("../assets/*.{png,webp,jpg,PNG,WEBP,JPG}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const EXCLUDED_FILES = new Set(["logo.png", "logo.webp", "gallery-4.webp"]);

// Chip + section order on the gallery page. Descriptions mirror the venue's
// own captions.
const CATEGORY_META: Array<Omit<GalleryCategory, "images">> = [
  {
    id: "sala",
    label: "Unutrašnjost sale",
    description: "Okrugli i dugi stolovi, podijum za igru, svečani sto sa zavesom od lampica.",
  },
  {
    id: "matura",
    label: "Matura",
    description: "Maturske večeri i dolazak maturanata u salu.",
  },
  {
    id: "svedski-sto",
    label: "Švedski sto",
    description: "Suhomesnato, sirevi, rolati, salate i topla jela, a za kraj voće i kolači.",
  },
  {
    id: "hrana",
    label: "Hrana",
    description: "Jela koja služimo za stolom, od predjela do pečenja.",
  },
  {
    id: "apartman",
    label: "Apartman",
    description: "Bračni krevet, klima, televizor i kupatilo sa tuš kabinom.",
  },
];

const categoryAltMap: Record<GalleryCategoryId, string> = {
  sala: "Unutrašnjost svečane sale Borović",
  matura: "Maturska veče u sali Borović",
  "svedski-sto": "Švedski sto u svečanoj sali Borović",
  hrana: "Jela u svečanoj sali Borović",
  apartman: "Apartman svečane sale Borović",
};

const preferredAltMap: Record<string, string> = {
  "gallery-1.webp": "Elegantna dekoracija stola",
  "gallery-2.webp": "Velika svečana sala",
  "gallery-3.webp": "Rođendanska proslava",
  "Mladenci.webp": "Mladenci na svadbi",
  "about-venue.webp": "Detalj enterijera sale",
  "hero-venue.webp": "Hero slika sale",
};

// Leads each category's grid with the nicest shots when present.
const preferredOrder = [
  "gallery-2.webp",
  "gallery-1.webp",
  "gallery-3.webp",
  "about-venue.webp",
  "hero-venue.webp",
  "Mladenci.webp",
];

const filenameFromPath = (path: string) => path.split("/").pop() ?? path;

const prettifyFilename = (filename: string) =>
  filename
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^./, (char) => char.toUpperCase());

const compareByPreferredOrder = (a: string, b: string) => {
  const aIndex = preferredOrder.indexOf(a);
  const bIndex = preferredOrder.indexOf(b);

  if (aIndex !== -1 || bIndex !== -1) {
    if (aIndex === -1) return 1;
    if (bIndex === -1) return -1;
    return aIndex - bIndex;
  }

  return a.localeCompare(b, "sr-Latn");
};

// Category is read from each file's name prefix; wedding tables (mladen*) now
// live under "sala" since the standalone svadbe category was removed.
const classifyByName = (filename: string): GalleryCategoryId => {
  const name = filename.toLowerCase();
  if (/matur/.test(name)) return "matura";
  if (/apartman/.test(name)) return "apartman";
  if (/svedski-sto|slatki/.test(name)) return "svedski-sto";
  if (/hrana|predjelo/.test(name)) return "hrana";
  return "sala"; // hall interiors, decoration, wedding tables and generic shots
};

type CollectedImage = Omit<GalleryImage, "index">;

const seenSources = new Set<string>();

const collected: CollectedImage[] = Object.entries(imageModules)
  .map(([path, src]) => ({ src, filename: filenameFromPath(path) }))
  .filter(({ filename }) => !EXCLUDED_FILES.has(filename))
  .filter(({ src }) => {
    if (seenSources.has(src)) return false;
    seenSources.add(src);
    return true;
  })
  .map(({ filename, src }) => {
    const category = classifyByName(filename);
    const isImg = /-(img-)?\d+\.webp$/i.test(filename);
    return {
      key: filename,
      src,
      category,
      alt: preferredAltMap[filename] ?? (isImg ? categoryAltMap[category] : prettifyFilename(filename)),
    };
  });

// Flat list ordered by category so the lightbox browses within context.
const ordered: CollectedImage[] = CATEGORY_META.flatMap((meta) =>
  collected
    .filter((image) => image.category === meta.id)
    .sort((a, b) => compareByPreferredOrder(a.key, b.key)),
);

export const galleryImages: GalleryImage[] = ordered.map((image, index) => ({ ...image, index }));

export const galleryCategories: GalleryCategory[] = CATEGORY_META.map((meta) => ({
  ...meta,
  images: galleryImages.filter((image) => image.category === meta.id),
})).filter((category) => category.images.length > 0);

const featuredFilenames = [
  "gallery-2.webp",
  "gallery-1.webp",
  "Mladenci.webp",
  "gallery-3.webp",
  "about-venue.webp",
];

const spanMap: Record<string, string> = {
  "gallery-2.webp": "lg:col-span-2 lg:row-span-2",
  "about-venue.webp": "col-span-2 lg:col-span-1",
};

export const featuredGalleryImages = featuredFilenames
  .map((filename) => galleryImages.find((image) => image.key === filename))
  .filter((image): image is GalleryImage => Boolean(image))
  .map((image) => ({
    ...image,
    span: spanMap[image.key] ?? "",
  }));
