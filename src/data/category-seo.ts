import type { Lang } from "@/data/site";
import type { CategoryId } from "@/data/journal";

// Search <title> (without " | NOVA") and meta description for the article category pages.
// Server-only: read via getJournalCategory (src/lib/journal-data.ts) so these strings stay
// out of the browser bundle. The visible h1, lead and breadcrumbs keep the short category
// title/text from journal.ts.
export const categorySeo: Record<CategoryId, { title: Record<Lang, string>; description: Record<Lang, string> }> = {
  prices: {
    title: {
      ru: "Цены на ремонт квартир в Белграде и Нови-Саде",
      en: "Apartment renovation prices in Belgrade and Novi Sad",
      sr: "Cene renoviranja stana u Beogradu i Novom Sadu",
    },
    description: {
      ru: "Сколько стоит ремонт квартиры в Белграде и Нови-Саде: ставки за м² без материалов, санузел, кухня, студия, косметический ремонт и скрытые расходы.",
      en: "What an apartment renovation costs in Belgrade and Novi Sad: labour rates per m², bathrooms, kitchens, studios, cosmetic work and hidden costs.",
      sr: "Koliko košta renoviranje stana u Beogradu i Novom Sadu: cena rada po m², kupatilo, kuhinja, garsonjera, kozmetičko renoviranje i skriveni troškovi.",
    },
  },
  bath: {
    title: {
      ru: "Ванная и санузел: статьи о ремонте в Белграде",
      en: "Bathroom renovation guides: tiles, tanking, fittings",
      sr: "Kupatilo: saveti za renoviranje u Beogradu",
    },
    description: {
      ru: "Ремонт ванной и санузла в Белграде: цены, гидроизоляция, плитка и затирка, инсталляция, смесители, ванна или душ, мебель и полотенцесушитель.",
      en: "Bathroom renovation in Belgrade: costs, tanking, tiles and grout, concealed WC frames, mixers, bath or walk-in shower, vanity units and towel rails.",
      sr: "Renoviranje kupatila u Beogradu: cene, hidroizolacija, pločice i fug masa, ugradni vodokotlić, slavine, kada ili tuš, nameštaj i grejač za peškire.",
    },
  },
  engineering: {
    title: {
      ru: "Электрика и сантехника при ремонте квартиры",
      en: "Electrics and plumbing in a flat renovation",
      sr: "Elektrika i vodovod pri renoviranju stana",
    },
    description: {
      ru: "Инженерия при ремонте квартиры в Белграде: электрика и розетки, свет, замена труб, бойлер, тёплый пол, отопление и кондиционер, протечки, шумоизоляция.",
      en: "Services in a Belgrade flat renovation: electrics and sockets, lighting, pipes, water heaters, underfloor heating, heating and AC, leaks, soundproofing.",
      sr: "Instalacije pri renoviranju stana u Beogradu: elektrika i utičnice, rasveta, cevi, bojler, podno grejanje, grejanje i klima, curenje, zvučna izolacija.",
    },
  },
  handover: {
    title: {
      ru: "Приёмка ремонта, договор и выбор бригады",
      en: "Renovation handover, contract and choosing a crew",
      sr: "Prijem radova, ugovor i izbor ekipe za renoviranje",
    },
    description: {
      ru: "Как вести ремонт квартиры в Белграде: договор и выбор бригады, приёмка этапов и оплата, технадзор, доп. работы, гарантия, соседи и ремонт удалённо.",
      en: "Running a flat renovation in Belgrade: contract and choosing a crew, accepting stages and payment, inspection, extra work, warranty, neighbours, remote.",
      sr: "Kako voditi renoviranje stana u Beogradu: ugovor i izbor ekipe, prijem faza i plaćanje, stručni nadzor, dodatni radovi, garancija, komšije, na daljinu.",
    },
  },
  prep: {
    title: {
      ru: "Подготовка к ремонту квартиры: с чего начать",
      en: "Preparing a flat renovation: permits, order of work",
      sr: "Priprema za renoviranje stana: dozvole i redosled",
    },
    description: {
      ru: "С чего начать ремонт квартиры в Белграде: разрешения, снос стен, сроки, новостройка под чистовую, стяжка, стены, потолок, пол, окна и двери.",
      en: "Where to start a flat renovation in Belgrade: permits, removing walls, timelines, new-build flats, screed, walls, ceilings, floors, windows and doors.",
      sr: "Odakle početi renoviranje stana u Beogradu: dozvole, rušenje zidova, rokovi, novogradnja pred završnicu, košuljica, zidovi, plafon, pod, stolarija.",
    },
  },
};
