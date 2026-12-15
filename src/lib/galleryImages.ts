export type GalleryCategoryId =
  | "sala"
  | "svadbe"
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
    id: "svadbe",
    label: "Svadbe",
    description: "Mladenački sto i dekoracija za najlepši dan.",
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

// IMG-*.jpg files have opaque hash names, so they are categorized by hand from a
// visual pass over the photos (apartment rooms, plated food, buffet spreads).
const IMG_CATEGORY: Record<string, GalleryCategoryId> = {
  "IMG-042915e299256b2dba8d31dbc65e9ebd-V.jpg": "hrana",
  "IMG-0e32c1db94cba4fb0fa13e0e7c9cf576-V.jpg": "svedski-sto",
  "IMG-118ffdc4c13f72765fca76cd5e39bbca-V.jpg": "svedski-sto",
  "IMG-19ad60bdc7cf1f49f4358dfe5ce3be70-V.jpg": "svedski-sto",
  "IMG-1db07caf244e5f1da46f1d55151f21f5-V.jpg": "svedski-sto",
  "IMG-2209d6c3c0b9f59e7838fbd494dbcf7f-V.jpg": "hrana",
  "IMG-30e1d56071fd5aefd8bd41616ef44b57-V.jpg": "hrana",
  "IMG-33f4f58402fae2025c0dec6c235891c2-V.jpg": "svedski-sto",
  "IMG-36d92de29a9267cd5a4dee278bd74a88-V.jpg": "hrana",
  "IMG-3799252cdb17c5f991c06723f2d4bb43-V.jpg": "svedski-sto",
  "IMG-3dc9cfa4f68105b06e079ba8d2838418-V.jpg": "svedski-sto",
  "IMG-481467a5999afae26a24eb6d18d502e5-V.jpg": "apartman",
  "IMG-484d45da5c1d847ca8e48f7e62e4e4c0-V.jpg": "hrana",
  "IMG-52c84c881d0bcecb32c0bb197fd2d800-V.jpg": "svedski-sto",
  "IMG-5b3492bd6d1134f5d0084731dc072456-V.jpg": "apartman",
  "IMG-6734bd4e35a3552b3ece4cd03bcef9f3-V.jpg": "apartman",
  "IMG-6d8b56625889aff09c5c1650b5096baa-V.jpg": "svedski-sto",
  "IMG-704d8521e131332dbe6fdef2585b49dc-V.jpg": "sala",
  "IMG-85a5f86d57287f61d7af6c3c5828e507-V.jpg": "apartman",
  "IMG-8c190cc86201ba35825837718e71ee28-V.jpg": "apartman",
  "IMG-8f1d0ecda6afdf44375d2dbca6c868ab-V.jpg": "hrana",
  "IMG-938770552afb426b42a176b0795201e3-V.jpg": "svedski-sto",
  "IMG-9fa7b5dd001b6721dcba41cc8302a8db-V.jpg": "hrana",
  "IMG-a256ea5ae6105ae6e63a74e47eafc032-V.jpg": "apartman",
  "IMG-a732e1f4a7361404a3aeceff355ddb34-V.jpg": "svedski-sto",
  "IMG-a73447e74c7c647ebd7c80e433f9dea2-V.jpg": "svedski-sto",
  "IMG-af5da011349b52b2807be84aa4e69752-V.jpg": "hrana",
  "IMG-bda98ccc61541f6c736e6916436865cd-V.jpg": "svedski-sto",
  "IMG-c74a77478957c45ae8ea8bd08e9f6134-V.jpg": "hrana",
  "IMG-c8a06050e3642ab78b49b95d9a4fe1d2-V.jpg": "svedski-sto",
  "IMG-d81216b442d33400d285ee87c4a3f1d0-V.jpg": "svedski-sto",
  "IMG-dbb5f6b95b13fa92ab9fe439fcbc306c-V.jpg": "apartman",
  "IMG-e450a424401fdd46dd8b592609d7e41a-V.jpg": "hrana",
  "IMG-edb61e33f21fab38cf84ead060fec88d-V.jpg": "hrana",
  "IMG-ee2a479731e62c74d8e77ddae85d49f6-V.jpg": "svedski-sto",
  "IMG-f4d2305cdc8c020b6f6889f60deb6ac9-V.jpg": "svedski-sto",
  "IMG-f64ac746528f82897b051473725aab66-V.jpg": "apartman",
};

const categoryAltMap: Record<GalleryCategoryId, string> = {
  sala: "Unutrašnjost svečane sale Borović",
  svadbe: "Dekoracija za svadbu u sali Borović",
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
    .replace(/\b\w/g, (char) => char.toUpperCase());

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

const classifyByName = (filename: string): GalleryCategoryId => {
  const name = filename.toLowerCase();
  if (/matur/.test(name)) return "matura";
  if (/mladen/.test(name)) return "svadbe";
  if (/predjelo/.test(name)) return "hrana";
  if (/slatki/.test(name)) return "svedski-sto";
  return "sala"; // hall interiors, decoration and generic shots
};

const categoryOf = (filename: string): GalleryCategoryId =>
  IMG_CATEGORY[filename] ?? classifyByName(filename);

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
    const category = categoryOf(filename);
    const isImg = /^img-/i.test(filename);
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
