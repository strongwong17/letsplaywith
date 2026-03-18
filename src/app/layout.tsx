import type { Metadata } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import { ContentProvider } from "@/lib/ContentContext";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Let's Play With — A Play System",
  description:
    "Not toys. Not furniture. A modular play system designed for creativity, independence, and open-ended play. Ages 2–8.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${instrumentSerif.variable} ${plusJakarta.variable} antialiased`}
      >
        <ContentProvider>{children}</ContentProvider>
      </body>
    </html>
  );
}
