import type { Metadata } from "next";
import { Syne, DM_Sans, Caveat } from "next/font/google";
import "./globals.css";

const display = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const body = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const hand = Caveat({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Mohamed Khaled — Frontend Developer",
  description:
    "Portfolio of Mohamed Khaled — Computer Science student and Frontend Developer based in Obour, Egypt.",
  openGraph: {
    title: "Mohamed Khaled — Frontend Developer",
    description:
      "A cinematic personal portfolio exploring work, craft, and frontend development.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${hand.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#070707] text-[#f2f2f2]">{children}</body>
    </html>
  );
}
