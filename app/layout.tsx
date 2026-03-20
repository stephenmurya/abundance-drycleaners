import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";

import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { siteConfig } from "@/lib/site-data";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["500", "600", "700"]
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} | Lagos Island Dry Cleaning & Laundry`,
    template: `%s | ${siteConfig.name}`
  },
  description:
    "Professional dry cleaning, laundry, pressing, and shirt care from 99 Bamgbose Street, Lagos Island. Call or WhatsApp 0803 333 7555.",
  applicationName: siteConfig.name,
  keywords: [
    "dry cleaners Lagos Island",
    "laundry Lagos Island",
    "dry cleaning Marina Lagos",
    "shirt pressing Lagos",
    "Abundance Dry Cleaners Limited"
  ]
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  colorScheme: "light"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${poppins.variable} font-sans`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
