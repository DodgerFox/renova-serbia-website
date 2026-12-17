import type { Lang } from "@/data/site";

/**
 * Stock photos (Unsplash License: free to use, attribution not required but given).
 * They illustrate the level of finish and the premises types. They are NOT NOVA's own projects.
 * Files are self-hosted in /public/photos as `<file>.webp` (1280w) plus `-960`, `-768` and `-640`, cropped to 16:9.
 */
export const photoCredits: { file: string; use: string; author: string; page: string; source: string }[] = [
  { file: "plaster-hands", use: "home gallery, plaster, /services/plastering-screed-belgrade hero", author: "Sasun Bughdaryan", page: "https://unsplash.com/photos/hands-applying-plaster-to-a-wall-with-trowels-Re1O5byZ8bY", source: "photo-1768839725085-829e6ac7ac26" },
  { file: "commercial-hall", use: "home commercial slide, /commercial hub, /services/demolition-belgrade hero", author: "Declan Sun", page: "https://unsplash.com/photos/modern-white-interior-with-large-columns-and-windows-jdsSkQNTPuo", source: "photo-1771678040129-477a44bd37ea" },
  { file: "bath-light", use: "home bathroom slide, /commercial/salon, /services/bathroom-belgrade and /services/plumbing-belgrade heroes", author: "Clay Banks", page: "https://unsplash.com/photos/a-modern-bathroom-with-a-vanity-and-tiled-floor-DsrHsPt3uFg", source: "photo-1758239873506-82d0e76244f6" },
  { file: "kitchen-white", use: "home kitchen slide, /services/kitchen-belgrade hero", author: "Lotus Design N Print", page: "https://unsplash.com/photos/a-kitchen-with-a-sink-and-a-window-3JdubjN5xTI", source: "photo-1643034738686-d69e7bc047e1" },
  { file: "finish-tile", use: "home gallery, tile, /services/tiling-belgrade and /services/bathroom-novi-sad heroes", author: "sveta_r", page: "https://unsplash.com/photos/marble-bathroom-wall-with-a-small-mirror-VQr_FOr7SRc", source: "photo-1741472288683-af40b1f6a6db" },
  { file: "living-beige", use: "home hero slide, apartments, /services/apartment-novi-sad and /services/cosmetic-belgrade heroes; og.jpg (1200×630, with NOVA wordmark)", author: "Lumbardh Plluzhina", page: "https://unsplash.com/photos/a-modern-living-room-with-a-large-window-7NvBEeHDY7M", source: "photo-1682184805271-11671b7ecf4c" },
  { file: "kitchen-marble", use: "home gallery, kitchen", author: "Medea Dzagnidze", page: "https://unsplash.com/photos/a-modern-kitchen-with-marble-counter-tops-and-stools-1jy1WNfqHos", source: "photo-1671197244266-73129c97c096" },
  { file: "finish-paint", use: "home gallery, paint, /services/painting-belgrade hero", author: "bgoodpic", page: "https://images.unsplash.com/photo-1789841417999-67a24a247c90", source: "photo-1789841417999-67a24a247c90" },
  { file: "finish-interior", use: "home gallery, interior, /services/electrical-belgrade and /services/drywall-belgrade heroes", author: "Clay Banks", page: "https://unsplash.com/photos/modern-living-room-with-fireplace-and-large-windows-IE0m2PUI4Fg", source: "photo-1774199496664-a9690967be5a" },
  { file: "tile-teal", use: "home gallery, cladding", author: "Marcus Lenk", page: "https://unsplash.com/photos/green-wooden-frame-on-white-ceramic-tiles-JBycEca_Fu4", source: "photo-1625646333826-c30c4e4d73d2" },
  { file: "shop-hall", use: "/commercial/shop hero and hub type card", author: "Declan Sun", page: "https://unsplash.com/photos/modern-white-interior-with-large-cylindrical-columns-rM-x_2Lz3eo", source: "photo-1771678039697-be711cc352e0" },
  { file: "cafe-modern", use: "/commercial/cafe hero", author: "Jacob Baltierra", page: "https://unsplash.com/photos/a-restaurant-with-a-long-counter-and-wooden-chairs-eGa-akClgIw", source: "photo-1633583960343-e258fb899aef" },
  { file: "restaurant-hall", use: "/commercial/restaurant hero", author: "insung yoon", page: "https://unsplash.com/photos/modern-dining-room-with-warm-natural-light-raTBX-Mo4x8", source: "photo-1768836180164-070b4c1a8f94" },
  { file: "office-light", use: "/commercial/office and /commercial/clinic heroes", author: "Deliberate Directions", page: "https://unsplash.com/photos/modern-office-space-with-a-bright-sunny-interior-yTrgkVaY1TM", source: "photo-1746021451691-4385f318ec13" },
  { file: "art-shower-modern", use: "article covers and inline photos (src/data/article-photos.ts)", author: "Peter Muniz", page: "https://unsplash.com/photos/modern-bathroom-with-double-vanity-and-walk-in-shower-6YEMkA-2ji8", source: "photo-1763485955497-f5ef5d178698" },
  { file: "art-bathroom-vanity", use: "article covers and inline photos (src/data/article-photos.ts)", author: "Lotus Design N Print", page: "https://unsplash.com/photos/modern-bathroom-with-shower-and-vanity-g51F6-WYzyU", source: "photo-1584622650111-993a426fbf0a" },
  { file: "art-lighting-ceiling", use: "article covers and inline photos (src/data/article-photos.ts)", author: "Leonardo Vargas", page: "https://unsplash.com/photos/three-glowing-orbs-on-a-dark-ceiling-zAPE-ApdVrU", source: "photo-1766128867458-753a3cc1175e" },
  { file: "art-lighting-warm", use: "article covers and inline photos (src/data/article-photos.ts)", author: "Lukáš Parničan", page: "https://unsplash.com/photos/a-modern-bedroom-with-a-bed-and-built-in-lighting-LZ3IQuhGbQE", source: "photo-1774716926071-fc03e73d0806" },
  { file: "art-electrician-panel", use: "article covers and inline photos (src/data/article-photos.ts)", author: "Toolmash Expo", page: "https://unsplash.com/photos/electrician-testing-electrical-panel-with-multimeter-PkHf7BUWbtk", source: "photo-1758101755915-462eddc23f57" },
  { file: "art-electrician-wiring", use: "article covers and inline photos (src/data/article-photos.ts)", author: "Emmanuel Ikwuegbu", page: "https://unsplash.com/photos/electrician-installing-wiring-with-yellow-hardhat-_2AlIm-F6pw", source: "photo-1621905251189-08b45d6a269e" },
  { file: "art-floor-parquet", use: "article covers and inline photos (src/data/article-photos.ts)", author: "Steven Ungermann", page: "https://unsplash.com/photos/brown-parquet-floor-CVTmLMv5oG4", source: "photo-1569152811536-fb47aced8409" },
  { file: "art-floor-apartment", use: "article covers and inline photos (src/data/article-photos.ts)", author: "Josh Lemmon", page: "https://unsplash.com/photos/empty-room-with-grey-walls-y2mAxcgm19s", source: "photo-1789353527927-21e987b43eb2" },
  { file: "art-plan-blueprint", use: "article covers and inline photos (src/data/article-photos.ts)", author: "Amsterdam City Archives", page: "https://unsplash.com/photos/a-drawing-of-a-floor-plan-of-a-building--StEPF2CK2M", source: "photo-1721244654210-a505a99661e9" },
  { file: "art-plan-desk", use: "article covers and inline photos (src/data/article-photos.ts)", author: "Sven Mieke", page: "https://unsplash.com/photos/brown-pencil-on-white-printing-paper-fteR0e2BzKo", source: "photo-1542621334-a254cf47733d" },
  { file: "art-renovation-room", use: "article covers and inline photos (src/data/article-photos.ts)", author: "Stefan Lehner", page: "https://unsplash.com/photos/room-renovation-with-metal-support-poles-biRt6RXejuk", source: "photo-1634586648651-f1fb9ec10d90" },
  { file: "art-renovation-kitchen", use: "article covers and inline photos (src/data/article-photos.ts)", author: "immo RENOVATION", page: "https://unsplash.com/photos/kitchen-renovation-with-white-cabinets-UqNEbyRQ660", source: "photo-1618832515490-e181c4794a45" },
  { file: "art-window-bright", use: "article covers and inline photos (src/data/article-photos.ts)", author: "Med Badr Chemmaoui", page: "https://unsplash.com/photos/home-office-living-room-workspace-xtDpXi_a-YQ", source: "photo-1613575831056-0acd5da8f085" },
  { file: "art-window-room", use: "article covers and inline photos (src/data/article-photos.ts)", author: "MD SHAFAAT HOSSAIN", page: "https://unsplash.com/photos/a-living-room-with-a-couch-a-table-and-a-window-Sy8uuOlRDQU", source: "photo-1713832139677-a03a41b602e3" },
  { file: "art-keys-handover", use: "article covers and inline photos (src/data/article-photos.ts)", author: "Jakub Żerdzicki", page: "https://unsplash.com/photos/holding-house-keys-in-front-of-the-entrance-bqUZEAeWuok", source: "photo-1741156386380-0236c72eb6f9" },
  { file: "art-keys-door", use: "article covers and inline photos (src/data/article-photos.ts)", author: "Unsplash", page: "https://unsplash.com/photos/a-hand-holds-a-keyring-near-an-open-door-z8OGyY0v24w", source: "photo-1746682975155-ae1cce0853a3" },
];

export const photoCreditLabel: Record<Lang, string> = {
  ru: "Фото: Unsplash",
  en: "Photos: Unsplash",
  sr: "Foto: Unsplash",
};
