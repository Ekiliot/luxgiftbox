"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  Gift,
  RotateCcw,
  Send,
  Star,
  Truck,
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
import { BoxDetailModal } from "./BoxDetailModal";
import { QuickSelectionForm } from "./QuickSelectionForm";
import { SwapBlock, SwapText } from "./Swap";

const EASE = [0.4, 0, 0.2, 1] as const;

export function LuxeGiftBoxPage() {
  const [lang, setLang] = useState<Language>("ru");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [budget, setBudget] = useState<BudgetFilter>("all");
  const [selectedBox, setSelectedBox] = useState<GiftBox | null>(null);

  const t = UI_TEXT[lang];

  const filteredBoxes = useMemo(() => {
    return GIFT_BOXES.filter((box) => {
      if (category !== "all" && box.category !== category) return false;
      if (budget !== "all" && box.budget !== budget) return false;
      return true;
    });
  }, [category, budget]);

  const advantageIcons = [Clock, Gift, Truck];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#0C0C0E] text-[#F4F4F5]">
      {/* Subtle choreographed champagne ambient glow (starts at 0, zero SSR flash) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: EASE }}
          className="absolute -top-48 left-1/2 h-[480px] w-[720px] -translate-x-1/2"
        >
          <div className="h-full w-full rounded-full bg-[#E5C185] opacity-[0.06] blur-[150px]" />
        </motion.div>
      </div>

      {/* 1. Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#0C0C0E]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <a href="#" className="flex shrink-0 items-center gap-2.5">
            <LuxeLogo className="h-9 w-9" />
            <span className="whitespace-nowrap font-serif text-[18px] font-semibold tracking-[0.1em] text-[#F4F4F5]">
              LUXE BOX
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-[13.5px] font-medium text-[#A1A1AA] md:flex"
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
              className="inline-flex items-center rounded-xl border border-white/[0.08] bg-[#151518] p-0.5"
            >
              {(["ru", "ro"] as const).map((code) => {
                const active = lang === code;
                return (
                  <motion.button
                    key={code}
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => setLang(code)}
                    className={`relative z-10 min-h-[36px] min-w-[36px] cursor-pointer rounded-lg px-2.5 text-[11.5px] font-semibold uppercase tracking-[0.06em] transition-colors ${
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
                        className="absolute inset-0 -z-10 rounded-lg bg-[#E5C185]"
                      />
                    )}
                    {code}
                  </motion.button>
                );
              })}
            </div>

            <a
              href="#custom-order"
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#E5C185] px-4 text-[13px] font-semibold text-[#0C0C0E] transition-colors hover:bg-[#EED09D] active:scale-[0.98]"
            >
              <SwapText swapKey={`nav-ord-${lang}`}>{t.nav.orderBtn}</SwapText>
            </a>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* 2. Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: EASE, delay: 0.15 }}
          className="pt-14 pb-12 text-center sm:pt-20 sm:pb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5C185]/25 bg-[#E5C185]/[0.07] px-4 py-1.5 text-[12px] font-medium tracking-[0.08em] uppercase text-[#E5C185]">
            <SwapText swapKey={`hero-eye-${lang}`}>{t.hero.eyebrow}</SwapText>
          </div>

          <SwapBlock swapKey={`hero-h-${lang}`} className="mx-auto mt-6 max-w-3xl">
            <h1 className="font-serif text-[36px] font-medium leading-[1.08] tracking-[-0.02em] text-[#F4F4F5] sm:text-[54px] lg:text-[62px]">
              {t.hero.titleStart}{" "}
              <span className="italic text-[#E5C185]">{t.hero.titleAccent}</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-[#A1A1AA] sm:text-[16.5px]">
              {t.hero.subtitle}
            </p>
          </SwapBlock>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <motion.a
              href="#catalog"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex min-h-[50px] items-center gap-2 whitespace-nowrap rounded-2xl bg-[#E5C185] px-7 text-[14.5px] font-semibold text-[#0C0C0E] shadow-[0_14px_34px_-14px_rgba(229,193,133,0.45)] transition-colors hover:bg-[#EED09D]"
            >
              <SwapText swapKey={`hero-cta-${lang}`}>{t.hero.cta}</SwapText>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </motion.a>

            <motion.a
              href="#custom-order"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex min-h-[50px] items-center whitespace-nowrap rounded-2xl border border-white/[0.12] bg-[#151518] px-6 text-[14px] font-medium text-[#F4F4F5] transition-colors hover:border-[#E5C185]/45"
            >
              <SwapText swapKey={`hero-sec-${lang}`}>
                {t.hero.secondaryCta}
              </SwapText>
            </motion.a>
          </div>
        </motion.section>

        {/* 3. Catalog with Category & Budget Filters */}
        <section id="catalog" className="scroll-mt-24 py-8 sm:py-10">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SwapBlock swapKey={`cat-h-${lang}`}>
              <h2 className="font-serif text-[32px] font-medium leading-tight text-[#F4F4F5] sm:text-[38px]">
                {t.catalog.title}
              </h2>
              <p className="mt-1.5 text-[14px] text-[#A1A1AA]">
                {t.catalog.subtitle}
              </p>
            </SwapBlock>

            {/* Filter controls */}
            <div className="flex flex-col gap-2.5 sm:items-end">
              {/* Category tabs */}
              <div
                role="tablist"
                aria-label="Gift box categories"
                className="flex flex-wrap gap-1.5 rounded-2xl border border-white/[0.08] bg-[#151518] p-1"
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
                      className={`relative z-10 min-h-[38px] cursor-pointer whitespace-nowrap rounded-xl px-3.5 text-[13px] font-medium transition-colors ${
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
                          className="absolute inset-0 -z-10 rounded-xl bg-[#E5C185]"
                        />
                      )}
                      <SwapText swapKey={`cat-${c.key}-${lang}`}>
                        {c.label}
                      </SwapText>
                    </button>
                  );
                })}
              </div>

              {/* Budget chips */}
              <div className="flex flex-wrap gap-1.5">
                {t.catalog.budgets.map((b) => {
                  const active = budget === b.key;
                  return (
                    <button
                      key={b.key}
                      type="button"
                      onClick={() => setBudget(b.key)}
                      className={`min-h-[34px] cursor-pointer whitespace-nowrap rounded-full border px-3 text-[12px] font-medium transition-colors ${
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

          {/* 6 Box Cards Grid */}
          <div className="mt-8">
            <AnimatePresence mode="wait">
              {filteredBoxes.length > 0 ? (
                <motion.div
                  key={`${category}-${budget}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {filteredBoxes.map((box, idx) => (
                    <motion.article
                      key={box.id}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: 0.55,
                        delay: idx * 0.06,
                        ease: EASE,
                      }}
                      whileHover={{ y: -4 }}
                      className="group flex flex-col overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#151518] transition-colors duration-300 hover:border-[#E5C185]/35"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0C0C0E]">
                        <Image
                          src={box.image}
                          alt={box.name[lang]}
                          fill
                          sizes="(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 360px"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#151518]/80 via-transparent to-transparent" />
                        {box.tag && (
                          <span className="absolute top-3.5 left-3.5 rounded-full border border-[#E5C185]/35 bg-[#0C0C0E]/75 px-3 py-1 text-[11px] font-medium tracking-[0.04em] text-[#E5C185] backdrop-blur-md">
                            <SwapText swapKey={`tag-${box.id}-${lang}`}>
                              {box.tag[lang]}
                            </SwapText>
                          </span>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <div className="flex items-baseline justify-between gap-2">
                            <h3 className="font-serif text-[22px] font-medium leading-snug text-[#F4F4F5]">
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

                        <button
                          type="button"
                          onClick={() => setSelectedBox(box)}
                          className="mt-5 flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 text-[13.5px] font-semibold text-[#F4F4F5] transition-all duration-200 hover:border-[#E5C185]/60 hover:bg-[#E5C185] hover:text-[#0C0C0E] active:scale-[0.98]"
                        >
                          <SwapText swapKey={`det-${lang}`}>
                            {t.catalog.detailsBtn}
                          </SwapText>
                        </button>
                      </div>
                    </motion.article>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center rounded-[24px] border border-white/[0.08] bg-[#151518] px-6 py-14 text-center"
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
                    className="mt-4 inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl bg-[#E5C185] px-4 text-[13px] font-semibold text-[#0C0C0E]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    {t.catalog.emptyReset}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* 4. Advantages (3 compact cards) */}
        <section id="delivery" className="scroll-mt-24 py-12 sm:py-14">
          <SwapBlock swapKey={`adv-h-${lang}`} className="mb-7">
            <h2 className="font-serif text-[30px] font-medium text-[#F4F4F5] sm:text-[36px]">
              {t.advantages.title}
            </h2>
          </SwapBlock>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {t.advantages.items.map((adv, idx) => {
              const Icon = advantageIcons[idx] ?? Gift;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE }}
                  className="rounded-2xl border border-white/[0.08] bg-[#151518] p-6 transition-colors hover:border-[#E5C185]/30"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5C185]/25 bg-[#E5C185]/[0.08] text-[#E5C185]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <SwapBlock swapKey={`adv-${idx}-${lang}`} className="mt-4">
                    <h3 className="text-[16px] font-semibold text-[#F4F4F5]">
                      {adv.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[#A1A1AA]">
                      {adv.text}
                    </p>
                  </SwapBlock>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Reviews section */}
        <section id="reviews" className="scroll-mt-24 py-10 sm:py-12">
          <SwapBlock swapKey={`rev-h-${lang}`} className="mb-7">
            <h2 className="font-serif text-[30px] font-medium text-[#F4F4F5] sm:text-[36px]">
              {t.reviews.title}
            </h2>
          </SwapBlock>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {t.reviews.items.map((rev, idx) => (
              <motion.figure
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE }}
                className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#151518] p-6"
              >
                <div>
                  <div className="flex gap-1" aria-label="5 / 5">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star
                        key={s}
                        className="h-3.5 w-3.5 fill-[#E5C185] text-[#E5C185]"
                      />
                    ))}
                  </div>
                  <SwapBlock swapKey={`rev-t-${idx}-${lang}`} className="mt-4">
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
              </motion.figure>
            ))}
          </div>
        </section>

        {/* 5. Quick Selection Telegram Form */}
        <QuickSelectionForm lang={lang} />
      </main>

      {/* 6. Footer */}
      <footer className="relative z-10 mt-6 border-t border-white/[0.07] bg-[#111114]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-9 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <LuxeLogo className="h-8 w-8" />
              <span className="font-serif text-[17px] font-semibold tracking-[0.1em] text-[#F4F4F5]">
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
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/[0.1] bg-[#151518] px-4 text-[13px] font-medium text-[#F4F4F5] transition-colors hover:border-[#E5C185]/50"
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
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#E5C185] px-4 text-[13px] font-semibold text-[#0C0C0E] transition-colors hover:bg-[#EED09D]"
            >
              <Send className="h-4 w-4" />
              <span>Telegram</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Box Detail Modal */}
      <BoxDetailModal
        box={selectedBox}
        onClose={() => setSelectedBox(null)}
        lang={lang}
      />
    </div>
  );
}
