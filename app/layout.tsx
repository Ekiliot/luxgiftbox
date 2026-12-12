import type { Metadata, Viewport } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "LUXE BOX — Подарочные боксы с доставкой по Кишинёву | Cutii cadou Chișinău",
  description:
    "Премиальные подарочные наборы в Кишинёве с доставкой за 2 часа. Индивидуальная сборка, бесплатная открытка с вашим текстом и быстрый заказ в Telegram.",
};

export const viewport: Viewport = {
  themeColor: "#0C0C0E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${manrope.variable} ${playfair.variable} dark antialiased`}
    >
      <body className="min-h-screen bg-[#0C0C0E] text-[#F4F4F5] font-sans selection:bg-[#E5C185]/25 selection:text-[#F4F4F5]">
        {children}
      </body>
    </html>
  );
}
