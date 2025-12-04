import type { Metadata } from "next";
import { Nunito_Sans, Nunito } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";

const NunitoSansFont = Nunito_Sans({
  variable: "--font-nunito-sans",
  weight: ["200", "300", "400", "500", "600", "700", "800", "900", "1000"],
  subsets: ["latin"],
});

const NunitoFont = Nunito({
  variable: "--font-nunito",
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | My Bit Store",
    default: "My Bit Store",
  },
  description: "Buy & Sell Bitcoin at the best price in the market",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${NunitoSansFont.variable} ${NunitoFont.variable} antialiased bg-mbs-background min-h-screen flex flex-col text-mbs-font-primary`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
