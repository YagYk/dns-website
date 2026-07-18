import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { BUSINESS_NAME, BUSINESS_CITY } from "@/data/mock";

// Using Outfit as it provides a very similar geometric, modern feel to Google Sans, but is 100% free and open-source.
const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${BUSINESS_NAME} | Wood Polishing & Industrial Finishing Materials`,
  description:
    `Trusted wholesale supplier of lacquers, thinners, shellac, abrasives, adhesives, sealers, sandpapers, and woodworking consumables based in ${BUSINESS_CITY}. Serving retailers Pan India since 1987.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground">
        <Navbar />
        {/* Adjusted padding to cleanly offset the navbar height */}
        <main className="flex-1 pt-[104px] sm:pt-[116px]">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
