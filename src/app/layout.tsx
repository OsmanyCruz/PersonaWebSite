import type { Metadata } from "next";
import localFont from "next/font/local";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const avantGarde = localFont({
  src: "../fonts/AvantGarde-Demi.ttf",
  variable: "--font-display",
  display: "swap",
  weight: "600",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Osmany Cruz .G — Backend Developer & API Architect",
  description:
    "Building robust systems, shipping clean code. Backend developer specializing in API architecture, system optimization, and technical excellence.",
  keywords: [
    "backend developer",
    "API architect",
    "Node.js",
    "Python",
    "portfolio",
    "Osmany",
  ],
  openGraph: {
    title: "Osmany Cruz .G — Backend Developer & API Architect",
    description:
      "Building robust systems, shipping clean code. Backend developer specializing in API architecture, system optimization, and technical excellence.",
    type: "website",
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
      className={`${avantGarde.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
