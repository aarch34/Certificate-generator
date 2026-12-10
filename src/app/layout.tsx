import type { Metadata } from "next";
import { Inter, Cinzel, Great_Vibes, Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
});

const greatVibes = Great_Vibes({
  weight: "400",
  variable: "--font-great-vibes",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

// Matches the body text on the Canva certificate.
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Participation Certificate - PHF Nagaprakash Memorial Chess Tournament",
  description:
    "Download your Certificate of Participation for the PHF Nagaprakash Memorial Chess Tournament, Edition 5, organised by the Rotaract Club of Swarna Bengaluru on 13 December 2026.",
  keywords: [
    "PHF Nagaprakash Memorial",
    "Chess Tournament",
    "Rotaract Club of Swarna Bengaluru",
    "RCSB",
    "Participation Certificate",
    "Rotary District 3192",
  ],
  authors: [{ name: "Rotaract Club of Swarna Bengaluru" }],
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cinzel.variable} ${greatVibes.variable} ${playfair.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#070605] text-[#f5efe3] font-sans antialiased flex flex-col justify-between overflow-x-hidden selection:bg-[#d4af37]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
