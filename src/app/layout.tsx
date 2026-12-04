import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import { person } from "@/content/site";
import { siteUrl } from "@/lib/siteUrl";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], weight: ["800"] });
const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"], weight: ["400", "500"] });

const title = `${person.name} · ${person.role}`;

// Shared by every page; the sharing card image is app/opengraph-image.png.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: person.tagline,
  openGraph: { type: "website", siteName: person.name, locale: "en_US", title, description: person.tagline },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${bricolage.variable} ${jetbrainsMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col overflow-x-clip font-sans">{children}</body>
    </html>
  );
}
