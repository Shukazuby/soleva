import type { Metadata } from "next";
import { Footer } from "./components/footer";
import { StoreProvider } from "./components/store";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SOLEVA_SITE_URL || "http://localhost:3000"),
  title: { default: "SOLEVA | Comfort looks good on you.", template: "%s | SOLEVA" },
  description: "Shop the SOLEVA footwear concept. Everyday clogs, ballet flats, loafers and more, imagined in Lagos.",
  icons: { icon: "/soleva/icon.svg" },
  openGraph: {
    title: "SOLEVA | Comfort looks good on you.",
    description: "From slow mornings to busy streets. Discover footwear designed to move with you.",
    images: ["/soleva/hero.webp"],
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-NG"><body><StoreProvider>{children}<Footer /></StoreProvider></body></html>;
}
