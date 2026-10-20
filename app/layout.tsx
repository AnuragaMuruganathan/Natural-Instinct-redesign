import type { Metadata, Viewport } from "next";
import { Questrial } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/motion/SmoothScroll";
import MotionProvider from "@/components/motion/MotionProvider";
import { CartProvider } from "@/components/store/CartProvider";
import "./globals.css";

// Neuzeit Grotesk (the logo & original site face) is a licensed Adobe font;
// Questrial is the closest free geometric grotesk match.
const brand = Questrial({ weight: "400", subsets: ["latin"], variable: "--font-brand", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://naturalinstincthealing.com"),
  title: {
    default: "Natural Instinct Healing — Fasting & Detox Retreats in Bali, Australia & Spain",
    template: "%s | Natural Instinct Healing",
  },
  description:
    "Award-winning fasting, detox and healing retreats in Bali, Australia and Spain — a holistic model of body, mind and soul awareness since 2011.",
  openGraph: {
    type: "website",
    siteName: "Natural Instinct Healing",
    images: ["/images/2023/11/Tjumpuan-ridge-Ubud.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#332314",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={brand.variable}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-leaf focus:px-5 focus:py-3 focus:text-white">
          Skip to content
        </a>
        <SmoothScroll />
        <MotionProvider>
          <CartProvider>
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </CartProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
