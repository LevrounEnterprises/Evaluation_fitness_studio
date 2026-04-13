import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";
import AnimationObserver from "@/components/ui/AnimationObserver";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Evolutions Fitness Club | Premium Fitness Coimbatore",
  description: "Transform your fitness journey at the most premium fitness club in Coimbatore. Certified trainers, modern equipment, and a luxury environment.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${montserrat.variable} ${inter.variable} font-sans`}>
        <AnimationObserver />
        {children}
      </body>
    </html>
  );
}
