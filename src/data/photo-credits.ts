import type { Lang } from "@/data/site";

/**
 * Stock photos (Unsplash License: free to use, attribution not required but given).
 * They illustrate the level of finish and the premises types. They are NOT NOVA's own projects.
 * Files are self-hosted in /public/photos as `<file>.webp` (1280w) plus `-960` and `-640`, cropped to 16:9.
 */
export const photoCredits: { file: string; use: string; author: string; page: string; source: string }[] = [
  { file: "plaster-hands", use: "home gallery, plaster", author: "Sasun Bughdaryan", page: "https://unsplash.com/photos/hands-applying-plaster-to-a-wall-with-trowels-Re1O5byZ8bY", source: "photo-1768839725085-829e6ac7ac26" },
  { file: "retail-store", use: "home commercial slide, /commercial hub", author: "Zooey Li", page: "https://unsplash.com/photos/modern-retail-store-interior-with-display-shelves-and-products-lkDZJL5psKU", source: "photo-1771033834141-023d630b3965" },
  { file: "bath-light", use: "home bathroom slide", author: "Clay Banks", page: "https://unsplash.com/photos/a-modern-bathroom-with-a-vanity-and-tiled-floor-DsrHsPt3uFg", source: "photo-1758239873506-82d0e76244f6" },
  { file: "kitchen-white", use: "home kitchen slide", author: "Lotus Design N Print", page: "https://unsplash.com/photos/a-kitchen-with-a-sink-and-a-window-3JdubjN5xTI", source: "photo-1643034738686-d69e7bc047e1" },
  { file: "tile-hand", use: "home gallery, tile", author: "charlesdeluvio", page: "https://unsplash.com/photos/person-holding-white-tile-LyQi9DS7AEg", source: "photo-1523413307857-ef24c53571ae" },
  { file: "living-beige", use: "home hero slide, apartments; og.jpg (1200×630, with NOVA wordmark)", author: "Lumbardh Plluzhina", page: "https://unsplash.com/photos/a-modern-living-room-with-a-large-window-7NvBEeHDY7M", source: "photo-1682184805271-11671b7ecf4c" },
  { file: "kitchen-marble", use: "home gallery, kitchen", author: "Medea Dzagnidze", page: "https://unsplash.com/photos/a-modern-kitchen-with-marble-counter-tops-and-stools-1jy1WNfqHos", source: "photo-1671197244266-73129c97c096" },
  { file: "paint-tray", use: "home gallery, paint", author: "Karl Solano", page: "https://unsplash.com/photos/paint-roller-in-white-paint-tray-eQ-8iUrb07g", source: "photo-1599619585752-c3edb42a414c" },
  { file: "living-warm", use: "home gallery, interior", author: "Bozica Uglesic", page: "https://unsplash.com/photos/a-living-room-with-a-couch-and-a-table-8tOPzx3k62g", source: "photo-1663756915304-40b7eda63e41" },
  { file: "tile-teal", use: "home gallery, cladding", author: "Marcus Lenk", page: "https://unsplash.com/photos/green-wooden-frame-on-white-ceramic-tiles-JBycEca_Fu4", source: "photo-1625646333826-c30c4e4d73d2" },
  { file: "cafe-bar", use: "/commercial/cafe hero", author: "Camila Escobar Navarro", page: "https://unsplash.com/photos/interior-of-a-cozy-coffee-shop-with-wooden-accents-VPxuFJGYd-A", source: "photo-1670523685691-c1f01daa090b" },
  { file: "restaurant-hall", use: "/commercial/restaurant hero", author: "insung yoon", page: "https://unsplash.com/photos/modern-dining-room-with-warm-natural-light-raTBX-Mo4x8", source: "photo-1768836180164-070b4c1a8f94" },
  { file: "office-light", use: "/commercial/office hero", author: "Deliberate Directions", page: "https://unsplash.com/photos/modern-office-space-with-a-bright-sunny-interior-yTrgkVaY1TM", source: "photo-1746021451691-4385f318ec13" },
];

export const photoCreditLabel: Record<Lang, string> = {
  ru: "Фото: Unsplash",
  en: "Photos: Unsplash",
  sr: "Foto: Unsplash",
};
