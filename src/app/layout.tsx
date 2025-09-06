import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Colors Search Assignment - Find and Explore Color Palettes",
  description:
    "Discover and search through beautiful color palettes. A comprehensive color exploration tool for designers and developers to find the perfect color combinations.",
  keywords: [
    "colors",
    "color palette",
    "design",
    "hex colors",
    "color search",
    "color picker",
    "web colors",
    "design tools",
  ],
  authors: [{ name: "David Alejandro Tovar de la Rosa" }],
  creator: "David Alejandro Tovar de la Rosa",
  publisher: "Punta Digital",
  robots: "index, follow",
  openGraph: {
    title: "Colors Search Assignment - Find and Explore Color Palettes",
    description:
      "Discover and search through beautiful color palettes. A comprehensive color exploration tool for designers and developers.",
    type: "website",
    locale: "en_US",
    siteName: "Colors Search Assignment",
  },
  twitter: {
    card: "summary_large_image",
    title: "Colors Search Assignment - Find and Explore Color Palettes",
    description:
      "Discover and search through beautiful color palettes. A comprehensive color exploration tool for designers and developers.",
  },
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#000000",
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
