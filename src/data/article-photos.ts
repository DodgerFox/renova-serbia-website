import type { ArticlePhoto } from "@/data/journal";
import type { Lang } from "@/data/site";

type L = Record<Lang, string>;
const t = (ru: string, en: string, sr: string): L => ({ ru, en, sr });

/**
 * Photo library for article covers and inline photos (Unsplash License, credits in photo-credits.ts).
 * Every key ships in /public/photos as `<key>.webp` (1280×720) plus `-960`, `-768` and `-640` (16:9).
 * Alt text describes only what is in the frame (never "our project").
 */
export const articlePhotoAlt = {
  "art-shower-modern": t("Современная ванная с двумя раковинами и душем без поддона", "Modern bathroom with a double vanity and a walk-in shower", "Moderno kupatilo sa dvostrukim lavaboom i walk-in tušem"),
  "art-bathroom-vanity": t("Светлая ванная с душевой за стеклом и тумбой под раковину", "Bright bathroom with a glass shower and a vanity unit", "Svetlo kupatilo sa staklenim tušem i ormarićem ispod lavaboa"),
  "art-lighting-ceiling": t("Три круглых светильника на тёмном потолке", "Three round pendant lights on a dark ceiling", "Tri okrugle lampe na tamnoj tavanici"),
  "art-lighting-warm": t("Спальня со встроенной тёплой подсветкой", "Bedroom with built-in warm lighting", "Spavaća soba sa ugrađenim toplim osvetljenjem"),
  "art-electrician-panel": t("Электрик проверяет электрощит мультиметром", "Electrician testing an electrical panel with a multimeter", "Električar proverava razvodnu tablu multimetrom"),
  "art-electrician-wiring": t("Электрик в каске монтирует проводку на стене", "Electrician in a hard hat installing wiring on a wall", "Električar sa šlemom postavlja instalacije na zidu"),
  "art-floor-parquet": t("Пустая кухня-гостиная с деревянным полом", "Empty open-plan kitchen and living area with a wooden floor", "Prazan dnevni boravak sa kuhinjom i drvenim podom"),
  "art-floor-apartment": t("Пустая комната с серыми стенами и светлым полом", "Empty room with grey walls and light flooring", "Prazna soba sa sivim zidovima i svetlim podom"),
  "art-plan-blueprint": t("Чертёж планировки здания", "Floor plan drawing of a building", "Crtež osnove zgrade"),
  "art-plan-desk": t("Карандаш на строительных чертежах", "Pencil resting on construction drawings", "Olovka na građevinskim crtežima"),
  "art-renovation-room": t("Комната во время ремонта с временными стойками и инструментом", "Room under renovation with temporary props and tools", "Soba u renoviranju sa privremenim podupiračima i alatom"),
  "art-renovation-kitchen": t("Кухня во время ремонта, шкафы укрыты плёнкой", "Kitchen under renovation with cabinets covered in plastic", "Kuhinja u renoviranju, elementi prekriveni folijom"),
  "art-window-bright": t("Светлая гостиная с большим окном и рабочим столом", "Sunlit living room with a large window and a desk", "Svetla dnevna soba sa velikim prozorom i radnim stolom"),
  "art-window-room": t("Светлая гостиная с диваном и высоким окном", "Bright living room with a sofa and a tall window", "Svetla dnevna soba sa sofom i visokim prozorom"),
  "art-keys-handover": t("Рука держит ключи от квартиры у входной двери", "Hand holding apartment keys by the front door", "Ruka drži ključeve stana kod ulaznih vrata"),
  "art-keys-door": t("Рука с ключами у открытой двери квартиры", "Hand holding keys near an open apartment door", "Ruka sa ključevima kod otvorenih vrata stana"),
  "bath-light": t("Светлая ванная с тумбой и плиточным полом", "Light bathroom with a vanity and a tiled floor", "Svetlo kupatilo sa ormarićem i podom od pločica"),
  "finish-interior": t("Гостиная с камином и большими окнами", "Living room with a fireplace and large windows", "Dnevna soba sa kaminom i velikim prozorima"),
  "finish-paint": t("Ровно окрашенная светлая стена в жилой комнате", "An evenly painted light wall in a living room", "Ravnomerno okrečen svetli zid u dnevnoj sobi"),
  "finish-tile": t("Стена ванной под мрамор с небольшим зеркалом", "Marble-look bathroom wall with a small mirror", "Zid kupatila u izgledu mermera sa malim ogledalom"),
  "kitchen-marble": t("Современная кухня с мраморной столешницей и барными стульями", "Modern kitchen with marble worktops and bar stools", "Moderna kuhinja sa mermernom radnom pločom i barskim stolicama"),
  "kitchen-white": t("Белая кухня с мойкой у окна", "White kitchen with a sink by the window", "Bela kuhinja sa sudoperom pored prozora"),
  "living-beige": t("Современная гостиная с большим окном", "Modern living room with a large window", "Moderna dnevna soba sa velikim prozorom"),
  "plaster-hands": t("Руки мастера наносят штукатурку на стену мастерками", "Hands applying plaster to a wall with trowels", "Ruke majstora nanose malter na zid gletericama"),
  "tile-teal": t("Белая керамическая плитка с зелёной деревянной рамой", "White ceramic tiles with a green wooden frame", "Bele keramičke pločice sa zelenim drvenim okvirom"),
} satisfies Record<string, L>;

export type ArticlePhotoKey = keyof typeof articlePhotoAlt;

export const articlePhotoKeys = Object.keys(articlePhotoAlt) as ArticlePhotoKey[];

/** Cover / inline photo for an article: the library alt, or a per-article alt when given. */
export function articlePhoto(key: ArticlePhotoKey, alt?: L): ArticlePhoto {
  return { src: `/photos/${key}`, alt: alt ?? articlePhotoAlt[key] };
}
