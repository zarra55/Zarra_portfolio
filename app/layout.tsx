import type { Metadata } from "next";
import { DM_Sans, IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

const bodyFont = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
});

const monoFont = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Zarra Portfolio",
  description: "Portfolio Next.js yang dibangun dengan Tailwind CSS, shadcn/ui, React Bits, dan siap deploy ke Vercel.",
  openGraph: {
    title: "Zarra Portfolio",
    description: "Visual portfolio with a modern shadcn-inspired interface.",
    type: "website",
  },
  metadataBase: new URL("https://zarra-portfolio.vercel.app"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark">
      <body className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable} bg-background font-body antialiased`}>
        {children}
      </body>
    </html>
  );
}
