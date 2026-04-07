import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "SANDEY | Modułowe Pergole Drewniane",
  description: "Nowoczesne, modułowe pergole ogrodowe i przyścienne najwyższej jakości. Zobacz nieskończenie wiele możliwości budowy z drewna z SANDEY.",
  keywords: "pergole, pergole drewniane, pergole modułowe, ogród, taras, sandey",
};

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-[100dvh] flex flex-col font-sans bg-stone-50 text-zinc-900">
        <Header />
        <main className="flex-1 flex flex-col">
          {children}
        </main>
        <Footer />
        <CartDrawer />
      </body>
    </html>
  );
}
