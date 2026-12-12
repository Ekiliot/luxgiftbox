"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Gift, Send, X } from "lucide-react";
import { buildTelegramUrl, GiftBox, Language, UI_TEXT } from "@/data/boxes";

interface BoxDetailModalProps {
  box: GiftBox | null;
  onClose: () => void;
  lang: Language;
}

export function BoxDetailModal({ box, onClose, lang }: BoxDetailModalProps) {
  const t = UI_TEXT[lang];

  useEffect(() => {
    if (!box) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [box, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {box && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="box-modal-title"
          className="fixed inset-0 z-[80] flex items-end justify-center bg-black/80 p-0 backdrop-blur-md sm:items-center sm:p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-[28px] border border-white/[0.1] bg-[#151518] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95)] sm:rounded-[28px]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={t.catalog.close}
              className="absolute top-3.5 right-3.5 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/[0.12] bg-[#0C0C0E]/75 text-[#F4F4F5] backdrop-blur-md transition-colors hover:border-[#E5C185]/60 hover:text-[#E5C185]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0C0C0E]">
              <Image
                src={box.image}
                alt={box.name[lang]}
                fill
                sizes="(max-width: 640px) 100vw, 512px"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#151518] via-transparent to-transparent" />
            </div>

            <div className="p-5 pt-2 sm:p-6 sm:pt-3">
              <div className="flex items-baseline justify-between gap-4">
                <h2
                  id="box-modal-title"
                  className="font-serif text-[28px] font-medium leading-tight text-[#F4F4F5]"
                >
                  {box.name[lang]}
                </h2>
                <span className="shrink-0 whitespace-nowrap text-[20px] font-bold text-[#E5C185]">
                  {box.price.toLocaleString("ru-RU")} MDL
                </span>
              </div>

              <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#E5C185]/90">
                {t.catalog.modalIncludes}
              </p>

              <ul className="mt-3 space-y-2.5">
                {box.contents[lang].map((line, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[#F4F4F5]/90"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E5C185]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-center gap-2.5 rounded-2xl border border-[#E5C185]/20 bg-[#E5C185]/[0.06] px-4 py-3 text-[12.5px] text-[#E5C185]">
                <Gift className="h-4 w-4 shrink-0" />
                <span>{t.catalog.modalCardGift}</span>
              </div>

              <a
                href={buildTelegramUrl(
                  `${t.catalog.modalOrderPrefix} «${box.name[lang]}» (${box.price} MDL).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl bg-[#E5C185] px-5 text-[14px] font-semibold text-[#0C0C0E] transition-colors hover:bg-[#EED09D] active:scale-[0.98]"
              >
                <Send className="h-4 w-4" />
                <span>{t.catalog.modalOrderBtn}</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
