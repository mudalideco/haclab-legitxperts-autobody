import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { DM_Sans } from "next/font/google";
import { SmoothScrollProvider } from "@/components/primitives/SmoothScrollProvider";
import { CursorFollower } from "@/components/primitives/CursorFollower";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LegitXperts Auto Body Care - Professional Car Wash & Detailing",
  description: "Expert auto body care and car wash services in Kyanja, Kampala. Located opposite NWSC Kyanja Branch. Ceramic coating, interior cleaning, engine wash & more. Walk-ins welcome!",
  keywords: "car wash, auto detailing, ceramic coating, Kampala, Kyanja, car cleaning",
  openGraph: {
    title: "LegitXperts Auto Body Care",
    description: "Professional car wash and detailing services in Kampala",
    images: ["/og-image.jpg"],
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
      className={`${outfit.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <SmoothScrollProvider>
          <CursorFollower />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}