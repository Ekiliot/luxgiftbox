"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { Send, Sparkles } from "lucide-react";
import { buildTelegramUrl, Language, UI_TEXT } from "@/data/boxes";
import { SwapBlock, SwapText } from "./Swap";

interface QuickSelectionFormProps {
  lang: Language;
}

export function QuickSelectionForm({ lang }: QuickSelectionFormProps) {
  const q = UI_TEXT[lang].quiz;
  const [whoIdx, setWhoIdx] = useState(0);
  const [budgetIdx, setBudgetIdx] = useState(1);
  const [contact, setContact] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const who = q.whoOptions[whoIdx] ?? q.whoOptions[0];
    const budget = q.budgetOptions[budgetIdx] ?? q.budgetOptions[1];
    const message = q.telegramTemplate(who, budget, contact.trim());
    window.open(buildTelegramUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="custom-order" className="scroll-mt-24 py-14 sm:py-16">
      <div className="relative overflow-hidden rounded-[32px] border border-white/[0.08] bg-[#151518] p-6 sm:p-10">
        {/* Subtle champagne radial accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#E5C185]/10 blur-[90px]"
        />

        <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#E5C185]">
              <Sparkles className="h-3.5 w-3.5" />
              <SwapText swapKey={`quiz-eye-${lang}`}>{q.eyebrow}</SwapText>
            </div>
            <SwapBlock swapKey={`quiz-h-${lang}`} className="mt-3">
              <h2 className="font-serif text-[32px] font-medium leading-[1.1] text-[#F4F4F5] sm:text-[38px]">
                {q.title}
              </h2>
              <p className="mt-3 text-[14.5px] leading-relaxed text-[#A1A1AA]">
                {q.subtitle}
              </p>
            </SwapBlock>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-2xl border border-white/[0.08] bg-[#0C0C0E]/80 p-5 sm:p-6 lg:col-span-7"
          >
            {/* 1. Recipient */}
            <div>
              <SwapText
                swapKey={`who-lbl-${lang}`}
                className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#A1A1AA]"
              >
                {q.whoLabel}
              </SwapText>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {q.whoOptions.map((opt, idx) => {
                  const active = whoIdx === idx;
                  return (
                    <motion.button
                      key={idx}
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setWhoIdx(idx)}
                      className={`min-h-[40px] cursor-pointer rounded-xl border px-3.5 text-[13px] font-medium transition-colors ${
                        active
                          ? "border-[#E5C185] bg-[#E5C185] text-[#0C0C0E]"
                          : "border-white/[0.1] bg-[#151518] text-[#F4F4F5] hover:border-white/[0.22]"
                      }`}
                    >
                      <SwapText swapKey={`who-${idx}-${lang}`}>{opt}</SwapText>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* 2. Budget */}
            <div>
              <SwapText
                swapKey={`bud-lbl-${lang}`}
                className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#A1A1AA]"
              >
                {q.budgetLabel}
              </SwapText>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {q.budgetOptions.map((opt, idx) => {
                  const active = budgetIdx === idx;
                  return (
                    <motion.button
                      key={idx}
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setBudgetIdx(idx)}
                      className={`min-h-[40px] cursor-pointer rounded-xl border px-3.5 text-[13px] font-medium transition-colors ${
                        active
                          ? "border-[#E5C185] bg-[#E5C185] text-[#0C0C0E]"
                          : "border-white/[0.1] bg-[#151518] text-[#F4F4F5] hover:border-white/[0.22]"
                      }`}
                    >
                      <SwapText swapKey={`bud-${idx}-${lang}`}>{opt}</SwapText>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* 3. Contact */}
            <div>
              <label
                htmlFor="gift-contact"
                className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#A1A1AA]"
              >
                <SwapText swapKey={`cnt-lbl-${lang}`}>
                  {q.contactLabel}
                </SwapText>
              </label>
              <input
                id="gift-contact"
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder={q.contactPlaceholder}
                className="mt-2.5 min-h-[46px] w-full rounded-xl border border-white/[0.1] bg-[#151518] px-4 text-[14px] text-[#F4F4F5] placeholder:text-[#A1A1AA]/60 focus:border-[#E5C185] focus:outline-none"
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#E5C185] px-5 text-[14px] font-semibold text-[#0C0C0E] transition-colors hover:bg-[#EED09D]"
            >
              <Send className="h-4 w-4" />
              <SwapText swapKey={`sub-btn-${lang}`}>{q.submitBtn}</SwapText>
            </motion.button>
          </form>
        </div>
      </div>
    </section>
  );
}
