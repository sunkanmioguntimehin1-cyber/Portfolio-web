import type { Metadata } from "next";
import { Bricolage_Grotesque, Manrope, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ChatBot from "@/components/ChatBot";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SuperSoft — Products shipped, not promised",
  description:
    "SuperSoft is a software engineering company that ships real products — web, mobile, and AI — with enterprise delivery discipline.",
  keywords: [
    "software development",
    "web development",
    "mobile apps",
    "AI solutions",
    "cloud services",
  ],
  openGraph: {
    title: "SuperSoft — Products shipped, not promised",
    description:
      "Software engineering that ships real products — web, mobile, and AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${bricolage.variable} ${manrope.variable} ${plexMono.variable} antialiased`}
      >
        <Header />
        <main>{children}</main>
        <Footer />

        {/* AI Lead Chatbot — floats on all pages */}
        <ChatBot />
      </body>
    </html>
  );
}
