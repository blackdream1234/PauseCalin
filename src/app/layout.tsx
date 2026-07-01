import type { Metadata } from "next";
import { Playfair_Display, Nunito } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Toaster } from "sonner";
import { AppProvider } from "@/lib/context";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pause Câlin – Crèche associative à Toulouse",
  description:
    "Pause Câlin accueille les tout-petits de 10 semaines à 3 ans dans deux lieux de vie chaleureux, sécurisés et bienveillants à Toulouse. Association loi 1901.",
  keywords: ["crèche", "Toulouse", "association", "petite enfance", "garde enfant", "bébé"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body
        className={`${nunito.variable} ${playfair.variable} font-sans bg-cream text-brown antialiased min-h-screen flex flex-col`}
      >
        <AppProvider>
          <Toaster position="top-center" richColors />
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}
