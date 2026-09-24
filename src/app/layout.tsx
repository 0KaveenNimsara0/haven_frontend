import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DemoBanner } from "@/components/DemoBanner";
import { SavedPropertiesProvider } from "@/context/SavedPropertiesContext";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  style: ["normal", "italic"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "HAVEN — Boutique Villa Discovery Sri Lanka",
  description:
    "Somewhere worth slowing down. Explore an editorial collection of boutique villa sanctuaries across Sri Lanka.",
  keywords: [
    "Sri Lanka boutique villas",
    "Sri Lanka architecture",
    "Galle villas",
    "tropical modernism",
    "luxury retreats",
  ],
  authors: [{ name: "HAVEN Curators" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${newsreader.variable} ${plusJakarta.variable}`}>
      <body className="flex flex-col min-h-screen bg-[#F8F5EE] text-[#252923] antialiased selection:bg-[#B9684C] selection:text-[#F8F5EE]">
        <SavedPropertiesProvider>
          <DemoBanner />
          <Header />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
        </SavedPropertiesProvider>
      </body>
    </html>
  );
}
