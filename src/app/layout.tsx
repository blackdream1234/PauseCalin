import type { Metadata } from "next";
import { Outfit } from "next/font/google"; // Using Outfit as requested/implied style
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Toaster } from "sonner";
import { AppProvider } from "@/lib/context";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Pause Câlin - Crèche & Bébé Nurse",
  description: "Nursery application for Pause Câlin.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${outfit.variable} antialiased min-h-screen flex flex-col`}>
        <AppProvider>
          <Toaster position="top-center" richColors />
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}
