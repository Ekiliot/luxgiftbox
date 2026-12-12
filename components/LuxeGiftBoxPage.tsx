"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Gift,
  RotateCcw,
  Send,
  Star,
} from "lucide-react";
import {
  BudgetFilter,
  buildTelegramUrl,
  CategoryFilter,
  CONTACT,
  GIFT_BOXES,
  GiftBox,
  Language,
  UI_TEXT,
} from "@/data/boxes";
import { LuxeLogo } from "./LuxeLogo";
import { LuxeCard } from "./LuxeCard";
import { SmoothScroll } from "./SmoothScroll";
import { BoxDetailModal } from "./BoxDetailModal";
import { QuickSelectionForm } from "./QuickSelectionForm";
import { SwapBlock, SwapText } from "./Swap";

const EASE = [0.4, 0, 0.2, 1] as const;

// Asymmetric editorial lookbook spans when all 6 boxes are visible
const EDITORIAL_SPANS = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-6",
  "lg:col-span-6",
];

const HERO_FEATURED_IDS = ["botanical-amber", "noir-reserve", "artisan-spa"];

export function LuxeGiftBoxPage() {
  const [lang, setLang] = useState<Language>("ru");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [budget, setBudget] = useState<BudgetFilter>("all");
  const [selectedBox, setSelectedBox] = useState<GiftBox | null>(null);
  const [heroIdx, setHeroIdx] = useState(0);
  const [hoveredAdv, setHoveredAdv] = useState<number | null>(null);

  const t = UI_TEXT[lang];

  const featuredBoxes = useMemo(
    () =>
      HERO_FEATURED_IDS.map((id) =>
        GIFT_BOXES.find((b) => b.id === id)
      ).filter((b): b is GiftBox => Boolean(b)),
    []
  );
  const heroBox = featuredBoxes[heroIdx] ?? GIFT_BOXES[0];

  const filteredBoxes = useMemo(() => {
    return GIFT_BOXES.filter((box) => {
      if (category !== "all" && box.category !== category) return false;
      if (budget !== "all" && box.budget !== budget) return false;
      return true;
    });
  }, [category, budget]);

  const isEditorialFull = category === "all" && budget === "all";

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#0C0C0E] text-[#F4F4F5]">
      <SmoothScroll />

      {/* Subtle tactile matte paper grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 opacity-[0.026] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Choreographed warm champagne top light (zero SSR flash) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: EASE }}
          className="absolute -top-48 left-1/2 h-[500px] w-[760px] -translate-x-1/2"
        >
          <div className="h-full w-full rounded-full bg-[#E5C185] opacity-[0.06] blur-[160px]" />
        </motion.div>
      </div>

      {/* 4-layer invisible progressive top blur behind floating header */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-30 h-28"
      >
        <div
          className="absolute inset-0 backdrop-blur-[1.5px]"
          style={{
            maskImage:
              "linear-gradient(to bottom, black 0%, black 55%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, black 55%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-0 backdrop-blur-[4px]"
          style={{
            maskImage:
              "linear-gradient(to bottom, black 0%, black 32%, transparent 78%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, black 32%, transparent 78%)",
          }}
        />
        <div
          className="absolute inset-0 backdrop-blur-[9px]"
          style={{
            maskImage: "linear-gradient(to bottom, black 0%, transparent 50%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, transparent 50%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0C0C0E]/75 via-[#0C0C0E]/20 to-transparent" />
      </div>

      {/* 1. Floating Glass Pill Header */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE, delay: 0.15 }}
        className="sticky top-3 z-40 mx-auto max-w-6xl px-4 sm:px-6"
      >
        <div className="flex items-center justify-between gap-2 rounded-full border border-white/[0.09] bg-[#151518]/75 px-3 py-2 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:px-4">
          <a href="#" className="flex shrink-0 items-center gap-2.5 pl-1">
            <LuxeLogo className="h-8 w-8" />
            <span className="whitespace-nowrap font-serif text-[16px] font-semibold tracking-[0.12em] text-[#F4F4F5] sm:text-[17px]">
              LUXE BOX
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-[13px] font-medium text-[#A1A1AA] md:flex"
          >
            <a
              href="#catalog"
              className="transition-colors hover:text-[#F4F4F5]"
            >
              <SwapText swapKey={`nav-cat-${lang}`}>{t.nav.catalog}</SwapText>
            </a>
            <a
              href="#delivery"
              className="transition-colors hover:text-[#F4F4F5]"
            >
              <SwapText swapKey={`nav-del-${lang}`}>{t.nav.delivery}</SwapText>
            </a>
            <a
              href="#reviews"
              className="transition-colors hover:text-[#F4F4F5]"
            >
              <SwapText swapKey={`nav-rev-${lang}`}>{t.nav.reviews}</SwapText>
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-full border border-white/[0.08] bg-[#0C0C0E] p-0.5"
            >
              {(["ru", "ro"] as const).map((code) => {
                const active = lang === code;
                return (
                  <motion.button
                    key={code}
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => setLang(code)}
                    className={`relative z-10 min-h-[34px] min-w-[34px] cursor-pointer rounded-full px-2.5 text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors ${
                      active
                        ? "text-[#0C0C0E]"
                        : "text-[#A1A1AA] hover:text-[#F4F4F5]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="luxeLangPill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 -z-10 rounded-full bg-[#E5C185]"
                      />
                    )}
                    {code}
                  </motion.button>
                );
              })}
            </div>

            <a
              href="#custom-order"
              className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#E5C185] px-4 text-[12.5px] font-semibold text-[#0C0C0E] transition-colors hover:bg-[#EED09D] active:scale-[0.98]"
            >
              <SwapText swapKey={`nav-ord-${lang}`}>{t.nav.orderBtn}</SwapText>
            </a>
          </div>
        </div>
      </motion.header>

      <main className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* 2. Mobile Magazine-Cover Poster Hero (< lg) */}
        <motion.section
          initial={{ opacity: 0, y: 16, filter: "blur(5px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.85, ease: EASE, delay: 0.22 }}
          className="pt-4 pb-8 lg:hidden"
        >
          <div className="relative overflow-hidden rounded-[30px] border border-white/[0.1] bg-[#151518] shadow-[0_28px_70px_-24px_rgba(0,0,0,0.9)]">
            {/* Full-bleed moody background photo with live 01/03 switcher */}
            <div className="relative flex min-h-[540px] w-full flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`mob-${heroBox.id}`}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="absolute inset-0"
                >
                  <Image
                    src={heroBox.image}
                    alt={heroBox.name[lang]}
                    fill
                    priority
                    sizes="94vw"
                    className="object-cover brightness-[0.82] contrast-[1.08] saturate-[0.86] sepia-[0.08]"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Editorial dark gradient scrim */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C0C0E] via-[#0C0C0E]/60 to-[#0C0C0E]/20" />

              {/* Top poster controls */}
              <div className="relative z-10 flex items-center justify-between p-4">
                <button
                  type="button"
                  onClick={() => setSelectedBox(heroBox)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-[#0C0C0E]/65 px-3 py-1.5 text-[11px] font-medium text-[#F4F4F5] backdrop-blur-md"
                >
                  <span className="text-[#E5C185]">
                    0{heroIdx + 1}/0{featuredBoxes.length}
                  </span>
                  <span className="h-3 w-px bg-white/15" />
                  <span>{heroBox.name[lang]}</span>
                  <ArrowUpRight className="h-3 w-3 text-[#E5C185]" />
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setHeroIdx(
                        (i) =>
                          (i - 1 + featuredBoxes.length) % featuredBoxes.length
                      )
                    }
                    aria-label="Previous featured box"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.14] bg-[#0C0C0E]/65 text-[#F4F4F5] backdrop-blur-md"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setHeroIdx((i) => (i + 1) % featuredBoxes.length)
                    }
                    aria-label="Next featured box"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.14] bg-[#0C0C0E]/65 text-[#F4F4F5] backdrop-blur-md"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Bottom editorial copy overlaid on the poster */}
              <div className="relative z-10 mt-auto px-5 pt-24 pb-5">
                <div className="inline-flex items-center gap-2">
                  <span className="h-px w-5 bg-[#E5C185]/80" />
                  <SwapText
                    swapKey={`m-hero-eye-${lang}`}
                    className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#E5C185]"
                  >
                    {t.hero.eyebrow}
                  </SwapText>
                </div>

                <SwapBlock swapKey={`m-hero-h-${lang}`} className="mt-3">
                  <h1 className="font-serif text-[34px] font-medium leading-[1.05] tracking-[-0.02em] text-[#F4F4F5]">
                    {t.hero.titleStart}{" "}
                    <span className="italic text-[#E5C185]">
                      {t.hero.titleAccent}
                    </span>
                  </h1>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-[#F4F4F5]/75">
                    {t.hero.subtitle}
                  </p>
                </SwapBlock>

                <div className="mt-5 grid grid-cols-[1fr_auto] gap-2">
                  <a
                    href="#catalog"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#E5C185] px-5 text-[13.5px] font-semibold text-[#0C0C0E] shadow-[0_12px_30px_-10px_rgba(229,193,133,0.45)] active:scale-[0.98]"
                  >
                    <SwapText swapKey={`m-hero-cta-${lang}`}>
                      {t.hero.cta}
                    </SwapText>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#custom-order"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/[0.18] bg-[#0C0C0E]/60 px-4 text-[13px] font-medium text-[#F4F4F5] backdrop-blur-md active:scale-[0.98]"
                  >
                    {lang === "ru" ? "Подбор" : "Selectare"}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Compact atelier specs pill strip below poster */}
          <div className="mt-3 grid grid-cols-3 divide-x divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-[#151518] py-3 text-center">
            <div>
              <p className="font-serif text-[18px] font-medium text-[#F4F4F5]">
                2h
              </p>
              <p className="text-[10.5px] text-[#A1A1AA]">
                {lang === "ru" ? "Кишинёв" : "Chișinău"}
              </p>
            </div>
            <div>
              <p className="font-serif text-[18px] font-medium text-[#E5C185]">
                0 MDL
              </p>
              <p className="text-[10.5px] text-[#A1A1AA]">
                {lang === "ru" ? "открытка" : "felicitare"}
              </p>
            </div>
            <div>
              <p className="font-serif text-[18px] font-medium text-[#F4F4F5]">
                40 min
              </p>
              <p className="text-[10.5px] text-[#A1A1AA]">
                {lang === "ru" ? "сборка" : "asamblare"}
              </p>
            </div>
          </div>
        </motion.section>

        {/* 2. Desktop Asymmetric Editorial Split Hero (lg+) */}
        <section className="hidden grid-cols-12 items-center gap-10 pt-16 pb-16 lg:grid">
          {/* Left Editorial Typography */}
          <motion.div
            initial={{ opacity: 0, y: 18, filter: "blur(5px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.25 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2.5">
              <span className="h-px w-7 bg-[#E5C185]/70" />
              <SwapText
                swapKey={`hero-eye-${lang}`}
                className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-[#E5C185]"
              >
                {t.hero.eyebrow}
              </SwapText>
            </div>

            <SwapBlock swapKey={`hero-h-${lang}`} className="mt-5">
              <h1 className="font-serif text-[38px] font-medium leading-[1.04] tracking-[-0.02em] text-[#F4F4F5] sm:text-[52px] lg:text-[60px]">
                {t.hero.titleStart}{" "}
                <span className="italic text-[#E5C185]">
                  {t.hero.titleAccent}
                </span>
              </h1>
              <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#A1A1AA] sm:text-[16px]">
                {t.hero.subtitle}
              </p>
            </SwapBlock>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <motion.a
                href="#catalog"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex min-h-[50px] items-center gap-2 whitespace-nowrap rounded-full bg-[#E5C185] px-7 text-[14px] font-semibold text-[#0C0C0E] shadow-[0_14px_34px_-14px_rgba(229,193,133,0.45)] transition-colors hover:bg-[#EED09D]"
              >
                <SwapText swapKey={`hero-cta-${lang}`}>{t.hero.cta}</SwapText>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </motion.a>

              <motion.a
                href="#custom-order"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex min-h-[50px] items-center whitespace-nowrap rounded-full border border-white/[0.12] bg-[#151518] px-6 text-[13.5px] font-medium text-[#F4F4F5] transition-colors hover:border-[#E5C185]/45"
              >
                <SwapText swapKey={`hero-sec-${lang}`}>
                  {t.hero.secondaryCta}
                </SwapText>
              </motion.a>
            </div>

            {/* Subtle atelier numbers strip */}
            <div className="mt-9 grid max-w-md grid-cols-3 gap-4 border-t border-white/[0.07] pt-5">
              <div>
                <p className="font-serif text-[24px] font-medium text-[#F4F4F5]">
                  2h
                </p>
                <p className="text-[11.5px] text-[#A1A1AA]">
                  {lang === "ru" ? "доставка Кишинёв" : "livrare Chișinău"}
                </p>
              </div>
              <div>
                <p className="font-serif text-[24px] font-medium text-[#E5C185]">
                  0 MDL
                </p>
                <p className="text-[11.5px] text-[#A1A1AA]">
                  {lang === "ru" ? "открытка в подарок" : "felicitare cadou"}
                </p>
              </div>
              <div>
                <p className="font-serif text-[24px] font-medium text-[#F4F4F5]">
                  40 min
                </p>
                <p className="text-[11.5px] text-[#A1A1AA]">
                  {lang === "ru" ? "ручная сборка" : "asamblare manuală"}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Interactive Atelier Showcase Card */}
          <motion.div
            initial={{ opacity: 0, y: 22, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.34 }}
            className="lg:col-span-5"
          >
            <LuxeCard className="p-3.5">
              <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-[20px] bg-[#0C0C0E]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={heroBox.id}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={heroBox.image}
                      alt={heroBox.name[lang]}
                      fill
                      priority
                      sizes="(max-width: 1024px) 92vw, 440px"
                      className="object-cover brightness-[0.9] contrast-[1.06] saturate-[0.86] sepia-[0.08]"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C0C0E]/90 via-[#0C0C0E]/20 to-transparent" />

                {/* Top showcase bar: index + prev/next */}
                <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between">
                  <span className="rounded-full border border-white/[0.14] bg-[#0C0C0E]/70 px-3 py-1 text-[11px] font-medium tracking-[0.12em] text-[#E5C185] backdrop-blur-md">
                    0{heroIdx + 1} / 0{featuredBoxes.length}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setHeroIdx(
                          (i) =>
                            (i - 1 + featuredBoxes.length) %
                            featuredBoxes.length
                        )
                      }
                      aria-label="Previous featured box"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/[0.14] bg-[#0C0C0E]/70 text-[#F4F4F5] backdrop-blur-md transition-colors hover:border-[#E5C185]/60 hover:text-[#E5C185]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setHeroIdx((i) => (i + 1) % featuredBoxes.length)
                      }
                      aria-label="Next featured box"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/[0.14] bg-[#0C0C0E]/70 text-[#F4F4F5] backdrop-blur-md transition-colors hover:border-[#E5C185]/60 hover:text-[#E5C185]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Bottom info overlay */}
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-serif text-[26px] font-medium leading-tight text-[#F4F4F5]">
                      {heroBox.name[lang]}
                    </p>
                    <p className="mt-0.5 text-[14px] font-semibold text-[#E5C185]">
                      {heroBox.price.toLocaleString("ru-RU")} MDL
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedBox(heroBox)}
                    className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-white/[0.18] bg-white/[0.1] px-4 text-[12.5px] font-semibold text-[#F4F4F5] backdrop-blur-md transition-colors hover:border-[#E5C185] hover:bg-[#E5C185] hover:text-[#0C0C0E]"
                  >
                    <SwapText swapKey={`hero-det-${lang}`}>
                      {t.catalog.detailsBtn}
                    </SwapText>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </LuxeCard>
          </motion.div>
        </section>

        {/* 3. Asymmetric Editorial Lookbook Catalog */}
        <section id="catalog" className="scroll-mt-24 py-8 sm:py-12">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SwapBlock swapKey={`cat-h-${lang}`}>
              <h2 className="font-serif text-[32px] font-medium leading-tight text-[#F4F4F5] sm:text-[40px]">
                {t.catalog.title}
              </h2>
              <p className="mt-1.5 text-[14px] text-[#A1A1AA]">
                {t.catalog.subtitle}
              </p>
            </SwapBlock>

            {/* Filter controls */}
            <div className="flex flex-col items-start gap-2.5 sm:items-end">
              <div
                role="tablist"
                aria-label="Gift box categories"
                className="inline-flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-full border border-white/[0.08] bg-[#151518] p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {t.catalog.categories.map((c) => {
                  const active = category === c.key;
                  return (
                    <button
                      key={c.key}
                      role="tab"
                      aria-selected={active}
                      type="button"
                      onClick={() => setCategory(c.key)}
                      className={`relative z-10 min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3.5 text-[12.5px] font-medium transition-colors sm:px-4 sm:text-[13px] ${
                        active
                          ? "text-[#0C0C0E]"
                          : "text-[#A1A1AA] hover:text-[#F4F4F5]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="luxeCategoryPill"
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 32,
                          }}
                          className="absolute inset-0 -z-10 rounded-full bg-[#E5C185]"
                        />
                      )}
                      <SwapText swapKey={`cat-${c.key}-${lang}`}>
                        {c.label}
                      </SwapText>
                    </button>
                  );
                })}
              </div>

              <div className="flex max-w-full flex-nowrap gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible sm:pb-0">
                {t.catalog.budgets.map((b) => {
                  const active = budget === b.key;
                  return (
                    <button
                      key={b.key}
                      type="button"
                      onClick={() => setBudget(b.key)}
                      className={`min-h-[34px] cursor-pointer whitespace-nowrap rounded-full border px-3.5 text-[12px] font-medium transition-colors ${
                        active
                          ? "border-[#E5C185]/70 bg-[#E5C185]/15 text-[#E5C185]"
                          : "border-white/[0.08] bg-[#151518] text-[#A1A1AA] hover:border-white/[0.2] hover:text-[#F4F4F5]"
                      }`}
                    >
                      <SwapText swapKey={`budf-${b.key}-${lang}`}>
                        {b.label}
                      </SwapText>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile editorial swipe hint */}
          <p className="mt-6 flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.14em] text-[#E5C185]/75 lg:hidden">
            <span>{lang === "ru" ? "← Свайпайте коллекцию →" : "← Glisează colecția →"}</span>
            <span>0{filteredBoxes.length}</span>
          </p>

          {/* Mobile Horizontal Snap-Lookbook / Desktop Asymmetric Bento Grid */}
          <div className="mt-3 lg:mt-8">
            <AnimatePresence mode="wait">
              {filteredBoxes.length > 0 ? (
                <motion.div
                  key={`${category}-${budget}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="-mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:grid lg:grid-cols-12 lg:gap-4 lg:overflow-visible lg:px-0 lg:pb-0"
                >
                  {filteredBoxes.map((box, idx) => {
                    const spanClass = isEditorialFull
                      ? EDITORIAL_SPANS[idx] ?? "lg:col-span-6"
                      : "lg:col-span-4";
                    const isWide =
                      isEditorialFull && (idx === 0 || idx === 3);

                    return (
                      <motion.div
                        key={box.id}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{
                          duration: 0.65,
                          delay: idx * 0.06,
                          ease: EASE,
                        }}
                        className={`w-[82vw] max-w-[320px] shrink-0 snap-center lg:w-auto lg:max-w-none lg:shrink ${spanClass}`}
                      >
                        <LuxeCard className="h-full">
                          <article
                            onClick={() => setSelectedBox(box)}
                            className="group/box flex h-full cursor-pointer flex-col"
                          >
                            <div
                              className={`relative w-full overflow-hidden bg-[#0C0C0E] ${
                                isWide
                                  ? "aspect-[4/4.3] lg:aspect-[16/9]"
                                  : "aspect-[4/4.3] lg:aspect-[4/3]"
                              }`}
                            >
                              <Image
                                src={box.image}
                                alt={box.name[lang]}
                                fill
                                sizes={
                                  isWide
                                    ? "(max-width: 1024px) 84vw, 640px"
                                    : "(max-width: 1024px) 84vw, 440px"
                                }
                                className="object-cover brightness-[0.9] contrast-[1.06] saturate-[0.86] sepia-[0.08] transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover/box:scale-105"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#151518] via-[#151518]/15 to-transparent" />

                              {/* Index + optional badge */}
                              <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                                <span className="rounded-full border border-white/[0.12] bg-[#0C0C0E]/65 px-2.5 py-0.5 text-[10.5px] font-medium tracking-[0.1em] text-[#A1A1AA] backdrop-blur-md">
                                  0{idx + 1}
                                </span>
                                {box.tag && (
                                  <span className="rounded-full border border-[#E5C185]/35 bg-[#0C0C0E]/75 px-3 py-1 text-[11px] font-medium tracking-[0.04em] text-[#E5C185] backdrop-blur-md">
                                    <SwapText swapKey={`tag-${box.id}-${lang}`}>
                                      {box.tag[lang]}
                                    </SwapText>
                                  </span>
                                )}
                              </div>

                              {/* Recessed hover pill (rauno.me/craft touch) */}
                              <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center">
                                <span className="inline-flex translate-y-2 items-center gap-1.5 rounded-full border border-[#E5C185]/35 bg-[#0C0C0E]/85 px-3.5 py-1.5 text-[11.5px] font-medium text-[#E5C185] opacity-0 backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover/box:translate-y-0 group-hover/box:opacity-100">
                                  <span>{t.catalog.detailsBtn}</span>
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </span>
                              </div>
                            </div>

                            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                              <div>
                                <div className="flex items-baseline justify-between gap-3">
                                  <h3 className="font-serif text-[23px] font-medium leading-snug text-[#F4F4F5] transition-colors group-hover/box:text-[#E5C185]">
                                    {box.name[lang]}
                                  </h3>
                                  <span className="shrink-0 whitespace-nowrap text-[16px] font-bold text-[#E5C185]">
                                    {box.price.toLocaleString("ru-RU")} MDL
                                  </span>
                                </div>
                                <SwapBlock
                                  swapKey={`sum-${box.id}-${lang}`}
                                  className="mt-2"
                                >
                                  <p className="text-[13.5px] leading-relaxed text-[#A1A1AA]">
                                    {box.shortSummary[lang]}
                                  </p>
                                </SwapBlock>
                              </div>

                              <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-3.5 text-[12.5px] font-medium text-[#A1A1AA] transition-colors group-hover/box:text-[#F4F4F5]">
                                <SwapText swapKey={`det-${lang}`}>
                                  {t.catalog.detailsBtn}
                                </SwapText>
                                <ArrowUpRight className="h-4 w-4 text-[#E5C185] transition-transform duration-200 group-hover/box:translate-x-0.5 group-hover/box:-translate-y-0.5" />
                              </div>
                            </div>
                          </article>
                        </LuxeCard>
                      </motion.div>
                    );
                  })}
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center rounded-[26px] border border-white/[0.08] bg-[#151518] px-6 py-14 text-center"
                >
                  <Gift className="h-8 w-8 text-[#E5C185]" />
                  <p className="mt-3 text-[15px] font-medium text-[#F4F4F5]">
                    {t.catalog.emptyTitle}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCategory("all");
                      setBudget("all");
                    }}
                    className="mt-4 inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-[#E5C185] px-5 text-[13px] font-semibold text-[#0C0C0E]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    {t.catalog.emptyReset}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* 4. Editorial Numbered Advantages Ledger */}
        <section id="delivery" className="scroll-mt-24 py-10 sm:py-14">
          <LuxeCard className="p-6 sm:p-9">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E5C185]">
                  Atelier Standard
                </p>
                <SwapBlock swapKey={`adv-h-${lang}`} className="mt-2.5">
                  <h2 className="font-serif text-[30px] font-medium leading-tight text-[#F4F4F5] sm:text-[36px]">
                    {t.advantages.title}
                  </h2>
                </SwapBlock>
              </div>

              <div
                onMouseLeave={() => setHoveredAdv(null)}
                className="divide-y divide-white/[0.07] lg:col-span-8"
              >
                {t.advantages.items.map((adv, idx) => {
                  const active = hoveredAdv === idx;
                  return (
                    <div
                      key={idx}
                      onMouseEnter={() => setHoveredAdv(idx)}
                      className="relative grid gap-2 rounded-2xl px-4 py-5 first:pt-4 last:pb-4 sm:grid-cols-[56px_1fr]"
                    >
                      {active && (
                        <motion.span
                          layoutId="luxeAdvHover"
                          transition={{
                            type: "spring",
                            stiffness: 360,
                            damping: 32,
                          }}
                          className="pointer-events-none absolute inset-0 rounded-2xl bg-[#E5C185]/[0.05]"
                        />
                      )}
                      <span className="relative z-10 font-serif text-[22px] italic text-[#E5C185]">
                        0{idx + 1}
                      </span>
                      <SwapBlock
                        swapKey={`adv-${idx}-${lang}`}
                        className="relative z-10"
                      >
                        <h3 className="text-[16px] font-semibold text-[#F4F4F5]">
                          {adv.title}
                        </h3>
                        <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#A1A1AA]">
                          {adv.text}
                        </p>
                      </SwapBlock>
                    </div>
                  );
                })}
              </div>
            </div>
          </LuxeCard>
        </section>

        {/* Reviews section */}
        <section id="reviews" className="scroll-mt-24 py-8 sm:py-12">
          <SwapBlock swapKey={`rev-h-${lang}`} className="mb-7">
            <h2 className="font-serif text-[30px] font-medium text-[#F4F4F5] sm:text-[36px]">
              {t.reviews.title}
            </h2>
          </SwapBlock>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {t.reviews.items.map((rev, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE }}
              >
                <LuxeCard className="h-full p-6">
                  <figure className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex gap-1" aria-label="5 / 5">
                        {Array.from({ length: 5 }).map((_, s) => (
                          <Star
                            key={s}
                            className="h-3.5 w-3.5 fill-[#E5C185] text-[#E5C185]"
                          />
                        ))}
                      </div>
                      <SwapBlock
                        swapKey={`rev-t-${idx}-${lang}`}
                        className="mt-4"
                      >
                        <blockquote className="text-[14px] leading-relaxed text-[#F4F4F5]/90">
                          «{rev.text}»
                        </blockquote>
                      </SwapBlock>
                    </div>

                    <figcaption className="mt-5 border-t border-white/[0.07] pt-3.5 text-[12.5px]">
                      <span className="block font-semibold text-[#F4F4F5]">
                        {rev.name}
                      </span>
                      <span className="text-[#E5C185]/80">{rev.box}</span>
                    </figcaption>
                  </figure>
                </LuxeCard>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 5. Quick Selection Telegram Form */}
        <QuickSelectionForm lang={lang} />
      </main>

      {/* 6. Footer */}
      <footer className="relative z-10 mt-6 border-t border-white/[0.07] bg-[#0F0F12] pb-24 lg:pb-0">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-9 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <LuxeLogo className="h-8 w-8" />
              <span className="font-serif text-[17px] font-semibold tracking-[0.12em] text-[#F4F4F5]">
                LUXE BOX
              </span>
            </div>
            <SwapBlock swapKey={`ft-${lang}`} className="mt-3">
              <p className="text-[13px] text-[#A1A1AA]">
                {t.footer.deliveryTerms}
              </p>
              <p className="mt-1 text-[12.5px] text-[#A1A1AA]/75">
                {t.footer.hours} • {CONTACT.phone}
              </p>
            </SwapBlock>
            <p className="mt-2 text-[12px] text-[#A1A1AA]/60">
              {t.footer.copyright}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/[0.1] bg-[#151518] px-5 text-[13px] font-medium text-[#F4F4F5] transition-colors hover:border-[#E5C185]/50"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-4 w-4 text-[#E5C185]"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>Instagram</span>
            </a>

            <a
              href={buildTelegramUrl(
                lang === "ru"
                  ? "Здравствуйте! Хочу заказать подарочный бокс."
                  : "Bună ziua! Doresc să comand o cutie cadou."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#E5C185] px-5 text-[13px] font-semibold text-[#0C0C0E] transition-colors hover:bg-[#EED09D]"
            >
              <Send className="h-4 w-4" />
              <span>Telegram</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile Floating Atelier Dock */}
      <nav
        aria-label="Mobile quick dock"
        className="fixed bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/[0.12] bg-[#151518]/85 p-1.5 shadow-[0_18px_50px_-14px_rgba(0,0,0,0.9)] backdrop-blur-xl lg:hidden"
      >
        <a
          href="#catalog"
          className="rounded-full px-3.5 py-2 text-[12px] font-medium text-[#F4F4F5] transition-colors hover:bg-white/[0.08]"
        >
          {t.nav.catalog}
        </a>
        <a
          href="#custom-order"
          className="rounded-full px-3.5 py-2 text-[12px] font-medium text-[#A1A1AA] transition-colors hover:bg-white/[0.08] hover:text-[#F4F4F5]"
        >
          {lang === "ru" ? "Подбор" : "Selectare"}
        </a>
        <a
          href={buildTelegramUrl(
            lang === "ru"
              ? "Здравствуйте! Хочу заказать подарочный бокс."
              : "Bună ziua! Doresc să comand o cutie cadou."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#E5C185] px-4 py-2 text-[12px] font-semibold text-[#0C0C0E]"
        >
          <Send className="h-3 w-3" />
          <span>Telegram</span>
        </a>
      </nav>

      {/* Box Detail Modal */}
      <BoxDetailModal
        box={selectedBox}
        onClose={() => setSelectedBox(null)}
        lang={lang}
      />
    </div>
  );
}
