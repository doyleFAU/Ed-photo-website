export type GalleryImage = {
  id: string;
  file: string;
  title: string;
  category: "interior" | "exterior" | "aerial" | "twilight";
  featured?: boolean;
};

function titleFromFilename(filename: string): string {
  return filename
    .replace(/\.[^.]+$/, "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function slugFromFilename(filename: string): string {
  return filename
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const photoCatalog: Array<{
  file: string;
  category: GalleryImage["category"];
  featured?: boolean;
}> = [
  { file: "pietra twilight.JPG", category: "twilight", featured: true },
  { file: "Aerial Photo.JPG", category: "aerial", featured: true },
  { file: "lago aerial.JPG", category: "aerial", featured: true },
  { file: "pietra aerial pool.JPG", category: "aerial", featured: true },
  { file: "Interior brown door.JPG", category: "interior" },
  { file: "Kitchen Bahama Dr.JPG", category: "interior" },
  { file: "Living Rm Bahama Ln.JPG", category: "interior" },
  { file: "Living room palm beach.JPG", category: "interior", featured: true },
  { file: "bedroom chanel.JPG", category: "interior" },
  { file: "beige bedroom wicker bed.JPG", category: "interior" },
  { file: "beige kitchen.JPG", category: "interior" },
  { file: "blue curtains.JPG", category: "interior" },
  { file: "brown bedroom.JPG", category: "interior" },
  { file: "checkerboard floor.JPG", category: "interior" },
  { file: "dining 2.JPG", category: "interior", featured: true },
  { file: "dining room.JPG", category: "interior" },
  { file: "kitchen valencia.JPG", category: "interior" },
  { file: "lago bed.JPG", category: "interior" },
  { file: "lago dining.JPG", category: "interior" },
  { file: "lago fireplace.JPG", category: "interior" },
  { file: "lago kitchen.JPG", category: "interior" },
  { file: "living rm blue rug.JPG", category: "interior" },
  { file: "living rm love.JPG", category: "interior" },
  { file: "pietra hall.JPG", category: "interior" },
  { file: "via vizcaya living.JPG", category: "interior" },
  { file: "via vizcaya piano.JPG", category: "interior" },
  { file: "via vizcaya stairs.JPG", category: "interior" },
  { file: "white kitchen sabal palm cir.JPG", category: "interior" },
  { file: "white living rm tall windows.JPG", category: "interior" },
  { file: "House Front.JPG", category: "exterior" },
  { file: "La follia fountain.JPG", category: "exterior" },
  { file: "Miami Buildings.JPG", category: "exterior" },
  { file: "Ocean View.JPG", category: "exterior" },
  { file: "Palm Beach Marina.JPG", category: "exterior" },
  { file: "Pier.JPG", category: "exterior" },
  { file: "Pool White House.JPG", category: "exterior" },
  { file: "Pool home.JPG", category: "exterior" },
  { file: "White House with Greenery.JPG", category: "exterior" },
  { file: "White home with pool.JPG", category: "exterior", featured: true },
  { file: "backyard palms.JPG", category: "exterior", featured: true },
  { file: "backyard slide.JPG", category: "exterior" },
  { file: "fountain.JPG", category: "exterior", featured: true },
  { file: "front sabal palm dr.JPG", category: "exterior" },
  { file: "house front palm beach.JPG", category: "exterior", featured: true },
  { file: "lago back.JPG", category: "exterior" },
  { file: "lago gate.JPG", category: "exterior" },
  { file: "lagoo stairs and gate.JPG", category: "exterior" },
  { file: "lagoo vertical.JPG", category: "exterior" },
  { file: "native dancer .JPG", category: "exterior" },
  { file: "pool.JPG", category: "exterior" },
  { file: "via vizcaya front.JPG", category: "exterior" },
  { file: "via vizcaya pool.JPG", category: "exterior" },
];

export const galleryImages: GalleryImage[] = photoCatalog.map((photo) => ({
  id: slugFromFilename(photo.file),
  file: photo.file,
  title: titleFromFilename(photo.file),
  category: photo.category,
  featured: photo.featured,
}));

export const featuredImages = galleryImages.filter((img) => img.featured);

export const galleryCategories = [
  "all",
  "interior",
  "exterior",
  "aerial",
  "twilight",
] as const;

export type GalleryCategory = (typeof galleryCategories)[number];

export function isGalleryCategory(value: string | null): value is GalleryCategory {
  return galleryCategories.includes(value as GalleryCategory);
}
