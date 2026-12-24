"use client";

import React from "react";
import { ArrowLeft, ArrowRight, ArrowUp } from "lucide-react";

export interface DishItem {
  title: string;
  desc: string;
  price: string;
}

export interface ChapterSpreadData {
  eyebrow: string;
  heading: string;
  subtitle: string;
  medallionSrc: string;
  medallionAlt: string;
  sealMain: string;
  sealSub: string;
  spreadLabel: string;
  pageLabel: string;
  dishes: DishItem[];
}

export interface HeritageVisualData {
  spreadId: string;
  hot: boolean;
  variant?: "default" | "olive" | "brass";
  kicker: string;
  mainSrc: string;
  mainAlt: string;
  title: string;
  script: string;
  caption: string;
}

export interface SpreadPopConfig {
  id: string;
  leafIndex: number;
  rightLeafIndex: number;
  popStart: number;
  popEnd: number;
  hot: boolean;
}

export interface DishPreviewItem {
  chapter: string;
  title: string;
  desc: string;
  price: string;
  img: string;
  hot: boolean;
  note: string;
}

export const CHAPTERS: ChapterSpreadData[] = [
  {
    eyebrow: "CHAPTER I",
    heading: "HERITAGE TIFFIN",
    subtitle: "Cast-iron griddles & stone-ground chutneys",
    medallionSrc: "/images/menu/dish-dosa.webp",
    medallionAlt: "Karaikudi Ghee Roast Dosa",
    sealMain: "CH I",
    sealSub: "START",
    spreadLabel: "MANGUDI MASALA • SPREAD 01",
    pageLabel: "PAGE 01",
    dishes: [
      {
        title: "Kuzhi Paniyaram",
        desc: "Crisp fermented rice & black-lentil dumplings tempered with mustard, served with three chutneys.",
        price: "₹360",
      },
      {
        title: "Karaikudi Mutton Varuval",
        desc: "Dry-roasted tender goat morsels coated in 18-spice Chettinad masala & crisp curry leaves.",
        price: "₹680",
      },
      {
        title: "Vazhaipoo Vadai",
        desc: "Crunchy banana-blossom and chana dal fritters served warm with coconut-mint chutney.",
        price: "₹340",
      },
      {
        title: "Ghee Roast Prawn Thokku",
        desc: "Wild tiger prawns glazed in Byadagi chili paste, farm ghee & caramelized shallots.",
        price: "₹720",
      },
      {
        title: "Elai Malli Idli & Kal Dosa",
        desc: "Steamed jasmine-soft rice cakes & crisp griddle dosa paired with arachuvitta sambar.",
        price: "₹320",
      },
    ],
  },
  {
    eyebrow: "CHAPTER II",
    heading: "EARTHEN HEARTH",
    subtitle: "Slow-simmered in seasoned clay mann chatti",
    medallionSrc: "/images/menu/dish-kuzhambu.webp",
    medallionAlt: "Kozhi Milagu Kuzhambu",
    sealMain: "CH II",
    sealSub: "CLAY",
    spreadLabel: "MANGUDI MASALA • SPREAD 02",
    pageLabel: "PAGE 03",
    dishes: [
      {
        title: "Kozhi Milagu Kuzhambu",
        desc: "Free-range chicken simmered in freshly roasted black pepper, cumin & coconut milk.",
        price: "₹640",
      },
      {
        title: "Ennai Kathirikai",
        desc: "Baby purple brinjals stuffed with roasted sesame, peanut & aged tamarind gravy.",
        price: "₹480",
      },
      {
        title: "Meen Moilee",
        desc: "Seer fish steaks poached in first-press coconut milk, green chilies & ginger juliennes.",
        price: "₹760",
      },
      {
        title: "Urundai Kuzhambu",
        desc: "Steamed spiced lentil dumplings steeped in tangy sundried berry & garlic curry.",
        price: "₹460",
      },
      {
        title: "Nandu Milagu Masala",
        desc: "Pulicat blue swimmer crab simmered in roasted fennel, coriander & Tellicherry pepper.",
        price: "₹820",
      },
    ],
  },
  {
    eyebrow: "CHAPTER III",
    heading: "CHARCOAL & ROAST",
    subtitle: "Tamarind embers & iron-tawa sears",
    medallionSrc: "/images/menu/dish-varuval.webp",
    medallionAlt: "Kozhi Milagu Varuval",
    sealMain: "CH III",
    sealSub: "FIRE",
    spreadLabel: "MANGUDI MASALA • SPREAD 03",
    pageLabel: "PAGE 05",
    dishes: [
      {
        title: "Nattu Kozhi Uppu Kari",
        desc: "Country chicken seared with whole dried red chilies, rock salt & cold-pressed gingelly oil.",
        price: "₹620",
      },
      {
        title: "Pollachi Paneer Roast",
        desc: "Char-grilled cottage cheese marinated in kalpasi stone flower & crushed coriander.",
        price: "₹520",
      },
      {
        title: "Lamb Chops Chukka",
        desc: "Double-cut lamb ribs slow-roasted in caramelized pearl onions, fennel & black pepper.",
        price: "₹860",
      },
      {
        title: "Kalan Pepper Fry",
        desc: "Wild oyster and button mushrooms tossed on high flame with curry leaves & garlic.",
        price: "₹460",
      },
      {
        title: "Vanjaram Tawa Pollichathu",
        desc: "Seer fish fillet wrapped in wilted banana leaf with shallots, ginger & cracked pepper.",
        price: "₹780",
      },
    ],
  },
  {
    eyebrow: "CHAPTER IV",
    heading: "RICE & BREADS",
    subtitle: "Short-grain heirloom harvests & flaky griddles",
    medallionSrc: "/images/menu/dish-biryani.webp",
    medallionAlt: "Seeraga Samba Mutton Biryani",
    sealMain: "CH IV",
    sealSub: "GRAIN",
    spreadLabel: "MANGUDI MASALA • SPREAD 04",
    pageLabel: "PAGE 07",
    dishes: [
      {
        title: "Seeraga Samba Mutton Biryani",
        desc: "Fragrant short-grain Tamil rice, tender bone-in goat, fried shallots & brinjal gravy.",
        price: "₹740",
      },
      {
        title: "Virudhunagar Bun Parotta",
        desc: "Crisp-layered, cloud-soft flaky flatbread seared on cast iron with spiced salna.",
        price: "₹240",
      },
      {
        title: "Kavuni Arisi Pongal",
        desc: "Royal Chettinad heirloom black rice simmered with ghee, crushed pepper & cashews.",
        price: "₹440",
      },
      {
        title: "Kumbakonam Curd Rice",
        desc: "Tempered farm yogurt rice, pomegranate jewels, curry leaves & tender mango pickle.",
        price: "₹320",
      },
      {
        title: "Kallappam & Coconut Stew",
        desc: "Toddy-fermented lacy rice hoppers paired with cardamom-scented vegetable milk stew.",
        price: "₹380",
      },
    ],
  },
  {
    eyebrow: "CHAPTER V",
    heading: "KAAPI & BOTANICALS",
    subtitle: "Brass-filter brews & heritage coolers",
    medallionSrc: "/images/menu/dish-halwa.webp",
    medallionAlt: "Kavuni Arisi Halwa",
    sealMain: "CH V",
    sealSub: "BREW",
    spreadLabel: "MANGUDI MASALA • SPREAD 05",
    pageLabel: "PAGE 09",
    dishes: [
      {
        title: "Kumbakonam Degree Kaapi",
        desc: "Single-estate Chikmagalur peaberry decoction frothed in traditional brass davara-tumbler.",
        price: "₹220",
      },
      {
        title: "Nannari & Vetiver Sherbet",
        desc: "Wild sarsaparilla root reduction, chilled Madurai vetiver water & squeezed lime.",
        price: "₹260",
      },
      {
        title: "Panakam Spice Cooler",
        desc: "Karupatti palm jaggery elixir infused with dry ginger, green cardamom & edible camphor.",
        price: "₹240",
      },
      {
        title: "Elaneer Payasam",
        desc: "Chilled tender coconut kheer simmered with reduced farm milk, saffron & roasted cashews.",
        price: "₹340",
      },
      {
        title: "Nilgiri Tulsi & Chukku Infusion",
        desc: "Hand-rolled high-grown green tea steeped with heirloom dry ginger, pepper & wild honey.",
        price: "₹250",
      },
    ],
  },
];

export const HERITAGE_VISUALS: HeritageVisualData[] = [
  {
    spreadId: "spread-1",
    hot: true,
    variant: "brass",
    kicker: "DAWN STONE-GROUND • KARAIKUDI",
    mainSrc: "/images/menu/dish-dosa.webp",
    mainAlt: "Karaikudi Ghee Roast Dosa",
    title: "HERITAGE TIFFIN",
    script: "Cast-Iron Griddles",
    caption:
      "Crisp fermented batters seared in farm ghee and paired with three stone-ground chutneys.",
  },
  {
    spreadId: "spread-2",
    hot: true,
    variant: "olive",
    kicker: "SEASONED MANN CHATTI & BRASS",
    mainSrc: "/images/menu/dish-idli-vada.webp",
    mainAlt: "Mallipoo Idli and Stone-Ground Sambar",
    title: "EARTHEN HEARTH",
    script: "Slow-Simmered Gravies",
    caption:
      "Heirloom tamarind, roasted coconut, and sun-cured spices coaxed over gentle wood embers.",
  },
  {
    spreadId: "spread-3",
    hot: true,
    variant: "default",
    kicker: "TAMARIND WOOD & CAST IRON",
    mainSrc: "/images/menu/dish-varuval.webp",
    mainAlt: "Pepper Roast",
    title: "SPICE & EMBER",
    script: "Roasted to Order",
    caption:
      "Marinated in stone-flower kalpasi, crushed Tellicherry pepper, and cold-pressed sesame oil.",
  },
  {
    spreadId: "spread-4",
    hot: true,
    variant: "brass",
    kicker: "DUM-SEALED IN HEAVY BRASS URULI",
    mainSrc: "/images/menu/dish-biryani.webp",
    mainAlt: "Seeraga Samba Mutton Biryani",
    title: "HEIRLOOM GRAINS",
    script: "Seeraga Samba & Kavuni",
    caption:
      "Short-grain harvest rice slow-steamed with saffron, caramelized shallots, and whole spices.",
  },
  {
    spreadId: "spread-5",
    hot: true,
    variant: "brass",
    kicker: "BRASS DAVARA & BOTANICALS",
    mainSrc: "/images/menu/dish-halwa.webp",
    mainAlt: "Kavuni Arisi Halwa",
    title: "KAAPI & ELIXIRS",
    script: "The Final Sip",
    caption:
      "Single-estate Chikmagalur coffee decoction, wild vetiver roots, and palm jaggery tonics.",
  },
];

export const VIRUNDHU_COURSES = [
  "Panakam Welcome & Karupatti Kuzhi Paniyaram",
  "Karaikudi Milagu Mutton Varuval",
  "Nattu Kozhi Uppu Kari & Vazhaipoo Vadai",
  "Ennai Kathirikai & Kozhi Milagu Kuzhambu",
  "Seeraga Samba Mutton Biryani & Raita",
  "Kumbakonam Curd Rice & Mavadu Pickle",
  "Kavuni Arisi Halwa & Degree Kaapi",
];

export const CHAPTER_PILLS = [
  { label: "COVER", target: 0.24 },
  { label: "I • TIFFIN", target: 0.338 },
  { label: "II • HEARTH", target: 0.458 },
  { label: "III • ROAST", target: 0.578 },
  { label: "IV • GRAINS", target: 0.698 },
  { label: "V • KAAPI", target: 0.818 },
  { label: "VI • VIRUNDHU", target: 0.96 },
];

export const CHAPTER_TARGETS = CHAPTER_PILLS.map((c) => c.target);

export const SPREAD_POP_DATA: SpreadPopConfig[] = [
  { id: "spread-1", leafIndex: 0, rightLeafIndex: 1, popStart: 0.300, popEnd: 0.375, hot: true },
  { id: "spread-2", leafIndex: 1, rightLeafIndex: 2, popStart: 0.420, popEnd: 0.495, hot: true },
  { id: "spread-3", leafIndex: 2, rightLeafIndex: 3, popStart: 0.540, popEnd: 0.615, hot: true },
  { id: "spread-4", leafIndex: 3, rightLeafIndex: 4, popStart: 0.660, popEnd: 0.735, hot: true },
  { id: "spread-5", leafIndex: 4, rightLeafIndex: 5, popStart: 0.780, popEnd: 0.855, hot: true },
];

export const DISH_MEDIA = {
  dosa: "/images/menu/dish-dosa.webp",
  chicken: "/images/menu/dish-varuval.webp",
  biryani: "/images/menu/dish-biryani.webp",
  idli: "/images/menu/dish-idli-vada.webp",
  halwa: "/images/menu/dish-halwa.webp",
  kuzhambu: "/images/menu/dish-kuzhambu.webp",
  kaapi: "/images/menu/dish-kaapi.webp",
  kuzhiPaniyaram: "/images/menu/dish-kuzhi-paniyaram.webp",
  vazhaipooVadai: "/images/menu/dish-vazhaipoo-vadai.webp",
  prawnThokku: "/images/menu/dish-prawn-thokku.webp",
  muttonVaruval: "/images/menu/dish-mutton-varuval.webp",
  ennaiKathirikai: "/images/menu/dish-ennai-kathirikai.webp",
  meenMoilee: "/images/menu/dish-meen-moilee.webp",
  urundaiKuzhambu: "/images/menu/dish-urundai-kuzhambu.webp",
  nanduMasala: "/images/menu/dish-nandu-masala.webp",
  paneerRoast: "/images/menu/dish-paneer-roast.webp",
  lambChops: "/images/menu/dish-lamb-chops.webp",
  kalanPepper: "/images/menu/dish-kalan-pepper.webp",
  vanjaramPollichathu: "/images/menu/dish-vanjaram-pollichathu.webp",
  bunParotta: "/images/menu/dish-bun-parotta.webp",
  curdRice: "/images/menu/dish-curd-rice.webp",
  kallappamStew: "/images/menu/dish-kallappam-stew.webp",
  nannariSherbet: "/images/menu/dish-nannari-sherbet.webp",
  panakam: "/images/menu/dish-panakam.webp",
  elaneerPayasam: "/images/menu/dish-elaneer-payasam.webp",
  tulsiChukku: "/images/menu/dish-tulsi-chukku.webp",
} as const;

export function resolveDishVisual(title: string): { img: string; hot: boolean; note: string } {
  const t = (title || "").toLowerCase();
  if (t.includes("paniyaram")) return { img: DISH_MEDIA.kuzhiPaniyaram, hot: true, note: "CAST-IRON PANIYARAM • FRESH VAZHAI ILAI" };
  if (t.includes("mutton varuval")) return { img: DISH_MEDIA.muttonVaruval, hot: true, note: "18-SPICE CHETTINAD ROAST • FRESH VAZHAI ILAI" };
  if (t.includes("vazhaipoo") || t.includes("vadai")) return { img: DISH_MEDIA.vazhaipooVadai, hot: true, note: "BANANA BLOSSOM FRITTERS • FRESH VAZHAI ILAI" };
  if (t.includes("prawn")) return { img: DISH_MEDIA.prawnThokku, hot: true, note: "BYADAGI GHEE ROAST • FRESH VAZHAI ILAI" };
  if (t.includes("idli") || t.includes("kal dosa")) return { img: DISH_MEDIA.idli, hot: true, note: "STONE-GROUND TIFFIN • FRESH VAZHAI ILAI" };

  if (t.includes("kozhi milagu kuzhambu")) return { img: DISH_MEDIA.kuzhambu, hot: true, note: "EARTHEN MANN CHATTI • FRESH VAZHAI ILAI" };
  if (t.includes("kathirikai")) return { img: DISH_MEDIA.ennaiKathirikai, hot: true, note: "STUFFED BABY BRINJAL • FRESH VAZHAI ILAI" };
  if (t.includes("moilee")) return { img: DISH_MEDIA.meenMoilee, hot: true, note: "COCONUT MILK STEW • FRESH VAZHAI ILAI" };
  if (t.includes("urundai")) return { img: DISH_MEDIA.urundaiKuzhambu, hot: true, note: "SPICED LENTIL DUMPLINGS • FRESH VAZHAI ILAI" };
  if (t.includes("nandu")) return { img: DISH_MEDIA.nanduMasala, hot: true, note: "TELLICHERRY CRAB ROAST • FRESH VAZHAI ILAI" };

  if (t.includes("uppu kari")) return { img: DISH_MEDIA.chicken, hot: true, note: "COUNTRY CHICKEN ROAST • FRESH VAZHAI ILAI" };
  if (t.includes("paneer")) return { img: DISH_MEDIA.paneerRoast, hot: true, note: "KALPASI CHAR-GRILLED • FRESH VAZHAI ILAI" };
  if (t.includes("lamb chops")) return { img: DISH_MEDIA.lambChops, hot: true, note: "SLOW-ROASTED CHUKKA • FRESH VAZHAI ILAI" };
  if (t.includes("kalan") || t.includes("pepper fry")) return { img: DISH_MEDIA.kalanPepper, hot: true, note: "HIGH-FLAME PEPPER FRY • FRESH VAZHAI ILAI" };
  if (t.includes("vanjaram") || t.includes("pollichathu")) return { img: DISH_MEDIA.vanjaramPollichathu, hot: true, note: "TAWA BANANA-LEAF SEAR • FRESH VAZHAI ILAI" };

  if (t.includes("biryani")) return { img: DISH_MEDIA.biryani, hot: true, note: "SEERAGA SAMBA DUM • FRESH VAZHAI ILAI" };
  if (t.includes("parotta")) return { img: DISH_MEDIA.bunParotta, hot: true, note: "FLAKY CAST-IRON BREAD • FRESH VAZHAI ILAI" };
  if (t.includes("kavuni")) return { img: DISH_MEDIA.halwa, hot: true, note: "ROYAL BLACK RICE • FRESH VAZHAI ILAI" };
  if (t.includes("curd rice")) return { img: DISH_MEDIA.curdRice, hot: false, note: "TEMPERED FARM YOGURT • FRESH VAZHAI ILAI" };
  if (t.includes("kallappam")) return { img: DISH_MEDIA.kallappamStew, hot: true, note: "LACY HOPPERS & STEW • FRESH VAZHAI ILAI" };

  if (t.includes("kaapi")) return { img: DISH_MEDIA.kaapi, hot: true, note: "BRASS DAVARA BREW • FRESH VAZHAI ILAI" };
  if (t.includes("nannari") || t.includes("vetiver")) return { img: DISH_MEDIA.nannariSherbet, hot: false, note: "CHILLED ROOT COOLER • FRESH VAZHAI ILAI" };
  if (t.includes("panakam")) return { img: DISH_MEDIA.panakam, hot: false, note: "PALM JAGGERY ELIXIR • FRESH VAZHAI ILAI" };
  if (t.includes("payasam")) return { img: DISH_MEDIA.elaneerPayasam, hot: false, note: "CHILLED TENDER COCONUT • FRESH VAZHAI ILAI" };
  if (t.includes("tulsi") || t.includes("chukku")) return { img: DISH_MEDIA.tulsiChukku, hot: true, note: "WARM HERBAL INFUSION • FRESH VAZHAI ILAI" };

  return { img: DISH_MEDIA.dosa, hot: true, note: "SERVED ON FRESH VAZHAI ILAI" };
}

export const DISH_CATALOG: DishPreviewItem[] = [
  ...CHAPTERS.flatMap((ch) =>
    ch.dishes.map((dish) => {
      const vis = resolveDishVisual(dish.title);
      return {
        chapter: `${ch.eyebrow} • ${ch.heading}`,
        title: dish.title,
        desc: dish.desc,
        price: dish.price,
        img: vis.img,
        hot: vis.hot,
        note: vis.note,
      };
    })
  ),
  ...VIRUNDHU_COURSES.map((course, idx) => {
    const vis = resolveDishVisual(course);
    return {
      chapter: `CHETTINAD VIRUNDHU • COURSE ${String(idx + 1).padStart(2, "0")}`,
      title: course,
      desc: "Part of our seven-course ceremonial banana leaf progression, plated fresh at your table.",
      price: "₹2,450 Feast",
      img: vis.img,
      hot: vis.hot,
      note: vis.note,
    };
  }),
];

function ChapterFrontPage({
  chapter,
  dishStartIndex,
  onSelectDish,
}: {
  chapter: ChapterSpreadData;
  dishStartIndex: number;
  onSelectDish: (catalogIndex: number) => void;
}) {
  return (
    <div className="leaf-face leaf-front">
      <div className="paper-camber-sheen" />
      <div className="curl-gradient" />
      <div className="page-hairline-box" />
      <svg className="page-corner-watermark" viewBox="0 0 200 200" aria-hidden="true">
        <use href="#athangudi-rosette" />
      </svg>

      <div className="page-inner">
        <div className="cat-header">
          <div className="cat-header__text">
            <span className="cat-chapter-eyebrow">{chapter.eyebrow}</span>
            <h2 className="cat-heading">{chapter.heading}</h2>
            <p className="cat-subtitle">{chapter.subtitle}</p>
          </div>
          <div className="cat-header__right">
            <div className="cat-medallion-wrap">
              <div className="mm-mob-steam md:hidden" aria-hidden="true">
                <span className="mm-mob-puff mm-mob-puff--1" />
                <span className="mm-mob-puff mm-mob-puff--2" />
                <span className="mm-mob-puff mm-mob-puff--3" />
                <span className="mm-mob-puff mm-mob-puff--4" />
                <span className="mm-mob-puff mm-mob-puff--5" />
              </div>
              <div className="cat-medallion">
                <img
                  src={chapter.medallionSrc}
                  alt={chapter.medallionAlt}
                  width={520}
                  height={520}
                />
              </div>
            </div>
            <div className="heritage-brass-seal">
              {chapter.sealMain}
              <small>{chapter.sealSub}</small>
            </div>
          </div>
        </div>

        <div className="page-scroll-body">
          <div className="dish-stack">
            {chapter.dishes.map((dish, offset) => {
              const catalogIdx = dishStartIndex + offset;
              return (
                <div
                  key={dish.title}
                  className="dish-row"
                  role="button"
                  tabIndex={0}
                  aria-label={`View ${dish.title} on banana leaf`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectDish(catalogIdx);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      e.stopPropagation();
                      onSelectDish(catalogIdx);
                    }
                  }}
                >
                  <div className="dish-left">
                    <span className="dish-terracotta-dot" />
                    <div className="dish-title">{dish.title}</div>
                  </div>
                  <span className="dish-price">{dish.price}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="page-footer-bar">
          <span>{chapter.spreadLabel}</span>
          <span>{chapter.pageLabel}</span>
        </div>
      </div>
    </div>
  );
}

function HeritageVisualBackPage({
  visual,
  chapter,
  dishStartIndex = 0,
  onSelectDish,
}: {
  visual: HeritageVisualData;
  chapter?: ChapterSpreadData;
  dishStartIndex?: number;
  onSelectDish?: (catalogIdx: number) => void;
}) {
  const variantClass =
    visual.variant === "olive"
      ? "heritage-visual-page heritage-visual-page--olive"
      : visual.variant === "brass"
      ? "heritage-visual-page heritage-visual-page--brass"
      : "heritage-visual-page";

  return (
    <div
      className="leaf-face leaf-back has-pop-dish"
      data-spread={visual.spreadId}
      data-hot={visual.hot ? "true" : "false"}
    >
      <div className="curl-gradient" />
      <div className={variantClass}>
        <div className="heritage-visual-page__border" />
        {/* Mobile-only: Heading + clickable Dish Names on Left Page (opens banana leaf popup) */}
        {chapter ? (
          <div className="mm-mob-left-menu md:hidden">
            <div className="mm-mob-left-head">
              <span className="mm-mob-left-eyebrow">{chapter.eyebrow}</span>
              <h2 className="mm-mob-left-heading">{chapter.heading}</h2>
              <p className="mm-mob-left-sub">{chapter.subtitle}</p>
            </div>
            <div className="mm-mob-left-list">
              {chapter.dishes.map((dish, offset) => {
                const catalogIdx = dishStartIndex + offset;
                return (
                  <button
                    key={dish.title}
                    type="button"
                    className="mm-mob-left-row w-full cursor-pointer border-x-0 border-t-0 bg-transparent text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-mm-brass"
                    aria-label={`View ${dish.title} on banana leaf`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectDish?.(catalogIdx);
                    }}
                  >
                    <span className="mm-mob-left-dish">{dish.title}</span>
                  </button>
                );
              })}
            </div>
            <div className="mm-mob-left-footer">MANGUDI MASALA</div>
          </div>
        ) : null}
        <span className="bleed-kicker">{visual.kicker}</span>
        <div className="dish-stage">
          <div className="dish-shadow" aria-hidden="true" />
          <div className="dish-glow" aria-hidden="true" />
          <div className="dish-presenter">
            <div className="dish">
              <img
                className="heritage-visual-page__main-dish"
                src={visual.mainSrc}
                alt={visual.mainAlt}
                width={520}
                height={520}
              />
              {visual.hot ? (
                <div className="dish-steam" aria-hidden="true">
                  <img
                    className="dish-steam__plume dish-steam__plume--a"
                    src="/images/menu/steam-plume-a.webp"
                    alt=""
                    width={360}
                    height={320}
                  />
                  <img
                    className="dish-steam__plume dish-steam__plume--b"
                    src="/images/menu/steam-plume-b.webp"
                    alt=""
                    width={360}
                    height={320}
                  />
                </div>
              ) : null}
            </div>
          </div>
        </div>
        <div className="bleed-text-block">
          <h3 className="bleed-serif-title">{visual.title}</h3>
          <p className="bleed-script-note">{visual.script}</p>
          <p className="bleed-caption">{visual.caption}</p>
        </div>
      </div>
    </div>
  );
}

export interface MenuBookSectionProps {
  bookStageShellRef: React.RefObject<HTMLDivElement>;
  bookTiltPlaneRef: React.RefObject<HTMLDivElement>;
  bookAssemblyRef: React.RefObject<HTMLDivElement>;
  bookContactShadowRef: React.RefObject<HTMLDivElement>;
  bookAmbientShadowRef: React.RefObject<HTMLDivElement>;
  leafRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
  scrollToProgress: (targetProgress: number) => void;
  onBookClick: (e: React.MouseEvent<HTMLDivElement>) => void;
  onBookTouchStart: (e: React.TouchEvent<HTMLDivElement>) => void;
  onBookTouchEnd: (e: React.TouchEvent<HTMLDivElement>) => void;
  onOpenReserveModal: () => void;
  onSelectDish: (catalogIndex: number) => void;
  activeChapter: number;
  totalChapters: number;
  onPrevPage: () => void;
  onNextPage: () => void;
}

export function MenuBookSection({
  bookStageShellRef,
  bookTiltPlaneRef,
  bookAssemblyRef,
  bookContactShadowRef,
  bookAmbientShadowRef,
  leafRefs,
  scrollToProgress,
  onBookClick,
  onBookTouchStart,
  onBookTouchEnd,
  onOpenReserveModal,
  onSelectDish,
  activeChapter,
  totalChapters,
  onPrevPage,
  onNextPage,
}: MenuBookSectionProps) {
  return (
    <div ref={bookStageShellRef} className="book-stage-shell" id="bookStageShell">
      <div className="table-backdrop" aria-hidden="true">
        <div className="kolam-top-ribbon">
          <svg>
            <rect width="100%" height="16" fill="url(#kambikolam-strip)" />
          </svg>
        </div>
        <svg className="horizon-rosette horizon-rosette--left" viewBox="0 0 200 200">
          <use href="#athangudi-rosette" />
        </svg>
        <svg className="horizon-rosette horizon-rosette--right" viewBox="0 0 200 200">
          <use href="#athangudi-rosette" />
        </svg>
        <div className="table-wood-plane" />
        <div className="table-linen-runner" />
        <div className="table-sunlight-wash" />
      </div>

      {/* ROW 1: Compact Top Heading */}
      <div className="heading-row">
        <h2 className="header-title">MENU</h2>
      </div>

      {/* ROW 2: Centered 3D Perspective Book Stage */}
      <div className="book-row">
        <div className="perspective-stage" id="perspectiveStage">
          <div ref={bookTiltPlaneRef} className="book-tilt-plane" id="bookTiltPlane">
            <div ref={bookAmbientShadowRef} className="book-ambient-shadow" id="bookAmbientShadow" />
            <div ref={bookContactShadowRef} className="book-contact-shadow" id="bookContactShadow" />

            <div
              ref={bookAssemblyRef}
              onClick={onBookClick}
              onTouchStart={onBookTouchStart}
              onTouchEnd={onBookTouchEnd}
              className="book-assembly"
              id="bookAssembly"
            >
              <div className="book-spine" />
              <div className="paper-edge-right" />
              <div className="paper-edge-bottom" />

              {/* STATIC RIGHT BOARD: Spread 6 Right (NANDRI • THANK YOU) */}
              <div className="book-back-board">
                <div className="paper-camber-sheen" />
                <div className="page-hairline-box" />
                <svg className="cover-corner-svg cover-corner-svg--tl" viewBox="0 0 46 46" aria-hidden="true">
                  <use href="#kambikolam-corner" />
                </svg>
                <svg className="cover-corner-svg cover-corner-svg--tr" viewBox="0 0 46 46" aria-hidden="true">
                  <use href="#kambikolam-corner" />
                </svg>
                <svg className="cover-corner-svg cover-corner-svg--bl" viewBox="0 0 46 46" aria-hidden="true">
                  <use href="#kambikolam-corner" />
                </svg>
                <svg className="cover-corner-svg cover-corner-svg--br" viewBox="0 0 46 46" aria-hidden="true">
                  <use href="#kambikolam-corner" />
                </svg>

                <div className="thankyou-wrap">
                  <span className="thankyou-eyebrow">KARAIKUDI • CHENNAI</span>
                  <h2 className="thankyou-serif">NANDRI • THANK YOU</h2>
                  <p className="thankyou-script">Until Your Next Courtyard Feast</p>

                  <div className="thankyou-crest">
                    <span className="font-display text-[22px] tracking-[0.08em] leading-none text-white">
                      MM
                    </span>
                    <span className="text-[7px] font-semibold tracking-[0.2em] text-mm-brass mt-[3px]">
                      EST. 1924
                    </span>
                  </div>

                  <p className="thankyou-hours">
                    Every spice is sun-dried and stone-ground fresh each dawn in Karaikudi.
                    <br />
                    <strong>Lunch:</strong> 12:00 PM – 3:30 PM &nbsp;•&nbsp;{" "}
                    <strong>Dinner:</strong> 7:00 PM – 11:00 PM
                  </p>

                  <button
                    type="button"
                    className="mm-waves-cta mt-1"
                    onClick={(e) => {
                      e.stopPropagation();
                      scrollToProgress(CHAPTER_TARGETS[0]);
                    }}
                  >
                    CLOSE BOOK &amp; RETURN TO COVER
                  </button>
                </div>
              </div>

              {/* LEAF 5: Front = Chapter V (KAAPI & BOTANICALS) | Back = CHETTINAD VIRUNDHU */}
              <div
                id="leaf5"
                ref={(el) => {
                  leafRefs.current[5] = el;
                }}
                className="book-leaf"
                style={{ zIndex: 6 }}
              >
                <ChapterFrontPage
                  chapter={CHAPTERS[4]}
                  dishStartIndex={20}
                  onSelectDish={onSelectDish}
                />

                <div className="leaf-face leaf-back">
                  <div className="paper-camber-sheen" />
                  <div className="curl-gradient" />
                  <div className="page-hairline-box" />
                  <svg className="page-corner-watermark" viewBox="0 0 200 200" aria-hidden="true">
                    <use href="#athangudi-rosette" />
                  </svg>

                  <div className="page-inner">
                    <div className="cat-header">
                      <div className="cat-header__text">
                        <span className="cat-chapter-eyebrow">SEVEN-COURSE BANANA LEAF FEAST</span>
                        <h2 className="cat-heading !text-[clamp(19px,2.5svh,26px)]">
                          CHETTINAD VIRUNDHU
                        </h2>
                        <p className="cat-subtitle">Curated ceremonial progression</p>
                      </div>
                      <div className="heritage-brass-seal">
                        VII
                        <small>FEAST</small>
                      </div>
                    </div>

                    <div className="page-scroll-body">
                      <div className="tasting-card">
                        {VIRUNDHU_COURSES.map((course, idx) => (
                          <div
                            key={course}
                            className="tasting-course-item"
                            role="button"
                            tabIndex={0}
                            aria-label={`View ${course} on banana leaf`}
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectDish(25 + idx);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                e.stopPropagation();
                                onSelectDish(25 + idx);
                              }
                            }}
                          >
                            <span className="tasting-num">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span>{course}</span>
                          </div>
                        ))}

                        <div className="tasting-price-banner">
                          <span className="tasting-price-banner__note">
                            PER GUEST • ADVANCE TABLE REQUEST
                          </span>
                          <span className="tasting-price-banner__amt">₹2,450</span>
                        </div>
                      </div>

                      <div className="text-center mt-[clamp(5px,0.9svh,9px)]">
                        <button
                          type="button"
                          className="mm-waves-cta"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenReserveModal();
                          }}
                        >
                          RESERVE VIRUNDHU TABLE
                        </button>
                      </div>
                    </div>

                    <div className="page-footer-bar">
                      <span>BANANA LEAF CEREMONIAL TABLE</span>
                      <span>PAGE 10</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* LEAVES 4, 3, 2, 1: Front = Chapters IV..I | Back = Heritage Visual Pages (spreads 5..2) */}
              {[3, 2, 1, 0].map((chapterIdx) => {
                const leafIndex = chapterIdx + 1;
                return (
                  <div
                    id={`leaf${leafIndex}`}
                    key={CHAPTERS[chapterIdx].eyebrow}
                    ref={(el) => {
                      leafRefs.current[leafIndex] = el;
                    }}
                    className="book-leaf"
                    style={{ zIndex: 11 - leafIndex }}
                  >
                    <ChapterFrontPage
                      chapter={CHAPTERS[chapterIdx]}
                      dishStartIndex={chapterIdx * 5}
                      onSelectDish={onSelectDish}
                    />
                    <HeritageVisualBackPage
                      visual={HERITAGE_VISUALS[leafIndex]}
                      chapter={CHAPTERS[leafIndex]}
                      dishStartIndex={leafIndex * 5}
                      onSelectDish={onSelectDish}
                    />
                  </div>
                );
              })}

              {/* LEAF 0 (THE HARDCOVER): Front = Antique Gold-Tooled Oxblood Cover | Back = Spread 1 Left */}
              <div
                id="leaf0"
                ref={(el) => {
                  leafRefs.current[0] = el;
                }}
                className="book-leaf"
                style={{ zIndex: 11 }}
              >
                <div className="leaf-face leaf-front cover-leather">
                  <div className="curl-gradient" />
                  <div className="cover-ornate-box">
                    <img
                      className="cover-photo-bg"
                      src="/images/menu/antique-cover.webp"
                      alt="Antique gold-tooled oxblood burgundy leather book cover with scalloped gilt dentelle border and floral corner ornaments"
                      width={820}
                      height={1292}
                      decoding="async"
                    />
                    <div className="cover-photo-scrim" aria-hidden="true" />

                    <div className="cover-bottom-stack">
                      <span className="cover-top-motto">CHETTINAD HERITAGE LUXURY</span>
                      <span className="cover-crest-pill">
                        MM <small>EST. 1924</small>
                      </span>
                      <div className="cover-brand-title">
                        MANGUDI
                        <br />
                        MASALA
                      </div>
                      <div className="cover-gold-divider" aria-hidden="true" />
                      <div className="cover-script-label">Heritage Dining Ledger</div>
                      <span className="cover-sub-region">KARAIKUDI • CHENNAI</span>
                    </div>
                  </div>
                </div>

                <HeritageVisualBackPage
                  visual={HERITAGE_VISUALS[0]}
                  chapter={CHAPTERS[0]}
                  dishStartIndex={0}
                  onSelectDish={onSelectDish}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ROW 3: Left & Right Page-Turn Arrows */}
      <div className="relative z-[14] flex items-center justify-center gap-4 pb-3 pt-1 md:pb-4">
        <button
          type="button"
          onClick={onPrevPage}
          disabled={activeChapter <= 0}
          aria-label="Previous menu page"
          className="inline-flex size-10 items-center justify-center bg-transparent text-mm-ink transition-opacity duration-200 hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mm-brass disabled:pointer-events-none disabled:opacity-30"
        >
          <ArrowLeft className="size-5" strokeWidth={2.5} />
        </button>

        <span className="min-w-[76px] text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-mm-ink/75">
          {activeChapter === 0
            ? "COVER"
            : `SPREAD ${activeChapter} / ${totalChapters - 1}`}
        </span>

        <button
          type="button"
          onClick={onNextPage}
          disabled={activeChapter >= totalChapters - 1}
          aria-label="Next menu page"
          className="inline-flex size-10 items-center justify-center bg-transparent text-mm-ink transition-opacity duration-200 hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mm-brass disabled:pointer-events-none disabled:opacity-30"
        >
          <ArrowRight className="size-5" strokeWidth={2.5} />
        </button>
      </div>

      {/* Subtle Scroll Reminder with Upward Arrow */}
      <div className="relative z-[14] flex items-center justify-center gap-1.5 pb-2 text-[9.5px] font-medium uppercase tracking-[0.22em] text-mm-ink/55 pointer-events-none select-none">
        <ArrowUp className="size-3 animate-bounce" strokeWidth={2} />
        <span>Scroll to explore</span>
      </div>
    </div>
  );
}

export function DishLeafOverlay({
  dishIndex,
  onClose,
  onPrev,
  onNext,
}: {
  dishIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const isOpen = dishIndex !== null;
  const activeDish = DISH_CATALOG[dishIndex ?? 0] ?? DISH_CATALOG[0];

  return (
    <div
      className={`mm-dish-leaf-overlay ${isOpen ? "is-open" : ""}`}
      id="dishLeafOverlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="leafDishTitle"
      aria-hidden={!isOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        type="button"
        className="dish-leaf-close"
        id="closeDishLeafBtn"
        aria-label="Close dish preview"
        onClick={onClose}
      >
        ✕
      </button>
      <div className="dish-leaf-stage" id="dishLeafStage">
        <div className="banana-leaf-platter">
          <img
            className="banana-leaf-img"
            src="/images/menu/banana-leaf.webp"
            alt="Fresh South Indian green banana leaf"
            width={1400}
            height={652}
            decoding="async"
          />
          <div className="banana-leaf-content">
            <div className="banana-leaf-dish-spot">
              <div className="banana-leaf-dish-shadow" aria-hidden="true" />
              <img
                className="banana-leaf-dish-img"
                id="leafDishImg"
                src={activeDish.img}
                alt={`${activeDish.title} served on a fresh green banana leaf`}
                width={560}
                height={560}
              />
              <div
                className={`banana-leaf-steam ${!activeDish.hot ? "is-cold" : ""}`}
                id="leafDishSteam"
                aria-hidden="true"
              >
                <img
                  className="dish-steam__plume dish-steam__plume--a"
                  src="/images/menu/steam-plume-a.webp"
                  alt=""
                  width={360}
                  height={320}
                />
                <img
                  className="dish-steam__plume dish-steam__plume--b"
                  src="/images/menu/steam-plume-b.webp"
                  alt=""
                  width={360}
                  height={320}
                />
              </div>
            </div>
            <div className="banana-leaf-card" id="leafDishCardDesktop">
              <span className="banana-leaf-eyebrow" id="leafDishChapter">
                {activeDish.chapter}
              </span>
              <div className="banana-leaf-header">
                <h3 className="banana-leaf-title" id="leafDishTitle">
                  {activeDish.title}
                </h3>
                <span className="banana-leaf-price" id="leafDishPrice">
                  {activeDish.price}
                </span>
              </div>
              <p className="banana-leaf-desc" id="leafDishDesc">
                {activeDish.desc}
              </p>
              <span className="banana-leaf-note" id="leafDishNote">
                {activeDish.note}
              </span>
              <div className="banana-leaf-nav">
                <button
                  type="button"
                  className="banana-leaf-nav-btn"
                  id="prevLeafDishBtn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onPrev();
                  }}
                >
                  ← PREV
                </button>
                <span className="banana-leaf-counter" id="leafDishCounter">
                  {(dishIndex ?? 0) + 1} / {DISH_CATALOG.length}
                </span>
                <button
                  type="button"
                  className="banana-leaf-nav-btn"
                  id="nextLeafDishBtn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onNext();
                  }}
                >
                  NEXT →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
