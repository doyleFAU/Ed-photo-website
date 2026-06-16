export type GalleryImage = {
  id: string;
  file: string;
  title: string;
  category: "interior" | "exterior" | "aerial" | "twilight";
  featured?: boolean;
};

export const galleryImages: GalleryImage[] = [
  {
    id: "fountain",
    file: "fountain.jpg",
    title: "Palm Beach Estate",
    category: "exterior",
    featured: true,
  },
  {
    id: "house-front",
    file: "house%20front%20palm%20beach.jpg",
    title: "Oceanfront Facade",
    category: "exterior",
    featured: true,
  },
  {
    id: "living-room",
    file: "Living%20room%20palm%20beach.jpg",
    title: "Living Room",
    category: "interior",
    featured: true,
  },
  {
    id: "dining-2",
    file: "dining%202.jpg",
    title: "Formal Dining",
    category: "interior",
    featured: true,
  },
  {
    id: "dining-table",
    file: "Dining%20Table.jpeg",
    title: "Dining Detail",
    category: "interior",
  },
  {
    id: "backyard-palms",
    file: "backyard%20palms-08ca4f5.JPG",
    title: "Tropical Garden",
    category: "exterior",
    featured: true,
  },
  {
    id: "lago-aerial",
    file: "lago%20aerial.jpg",
    title: "Waterfront Aerial",
    category: "aerial",
    featured: true,
  },
  {
    id: "lago-aerial-2",
    file: "lago%20aerial-350ea0e.jpg",
    title: "Lake Estate",
    category: "aerial",
  },
  {
    id: "pietra-twilight",
    file: "pietra%20twilight.jpg",
    title: "Twilight Exterior",
    category: "twilight",
    featured: true,
  },
  {
    id: "pietra-pool",
    file: "pietra%20aerial%20pool.jpg",
    title: "Pool & Terrace",
    category: "aerial",
  },
  {
    id: "pietra-hall",
    file: "pietra%20hall.jpg",
    title: "Grand Hall",
    category: "interior",
  },
  {
    id: "via-vizcaya-pool",
    file: "via%20vizcaya%20pool.jpg",
    title: "Mediterranean Pool",
    category: "exterior",
  },
  {
    id: "via-vizcaya-stairs",
    file: "via%20vizcaya%20stairs-d6e5ede.jpg",
    title: "Architectural Staircase",
    category: "interior",
  },
  {
    id: "via-vizcaya-piano",
    file: "via%20vizcaya%20piano.jpg",
    title: "Music Room",
    category: "interior",
  },
  {
    id: "lago-kitchen",
    file: "lago%20kitchen.jpg",
    title: "Chef's Kitchen",
    category: "interior",
  },
  {
    id: "lago-dining",
    file: "lago%20dining.jpg",
    title: "Waterfront Dining",
    category: "interior",
  },
  {
    id: "lago-fireplace",
    file: "lago%20fireplace.jpg",
    title: "Fireplace Lounge",
    category: "interior",
  },
  {
    id: "lago-bed",
    file: "lago%20bed-fd9e071.jpg",
    title: "Primary Suite",
    category: "interior",
  },
  {
    id: "lago-back",
    file: "lago%20back-38a3536.jpg",
    title: "Rear Terrace",
    category: "exterior",
  },
  {
    id: "lago-stairs",
    file: "lagoo%20stairs%20and%20gate.jpg",
    title: "Entry Gate",
    category: "exterior",
  },
  {
    id: "white-pool",
    file: "White%20home%20with%20pool.JPG",
    title: "Classic Pool Home",
    category: "exterior",
  },
  {
    id: "pool-white-house",
    file: "Pool%20White%20House.jpeg",
    title: "Resort-Style Pool",
    category: "exterior",
  },
  {
    id: "la-follia",
    file: "La%20follia%20fountain.jpg",
    title: "La Follia Fountain",
    category: "exterior",
  },
  {
    id: "family-room",
    file: "family%20room-b69da47.jpg",
    title: "Family Room",
    category: "interior",
  },
  {
    id: "dining-room",
    file: "dining%20room-a826cfa.jpg",
    title: "Dining Room",
    category: "interior",
  },
  {
    id: "pool",
    file: "pool.jpg",
    title: "Pool at Dusk",
    category: "twilight",
  },
  {
    id: "high-15",
    file: "high-15%202.jpg",
    title: "Penthouse View",
    category: "interior",
  },
  {
    id: "low-26",
    file: "low-26.jpg",
    title: "Coastal Interior",
    category: "interior",
  },
];

export const featuredImages = galleryImages.filter((img) => img.featured);
