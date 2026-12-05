import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono, Bodoni_Moda } from "next/font/google";
import "./globals.css";
import { profile } from "@/content/site";
import Atmosphere from "@/components/Atmosphere";

/* Display face. Moonscape is commercial and not on Google Fonts, so this
   Didone stands in at the same extreme thick/thin contrast. To swap in the
   real thing: drop the file in public/fonts/, add an @font-face block in
   globals.css naming it "Moonscape", and point --font-display at it. */
const display = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-display-face",
  display: "swap",
});

/* Headings and body. Geometric but engineered, not friendly-round. */
const sans = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans-face",
  display: "swap",
});

/* Every label, date, tag and command line. */
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono-face",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.role}`,
  description: `${profile.role} · ${profile.blurb} · ${profile.focus}`,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${display.variable}`}>
      <body className="bg-ground text-chalk antialiased">
        <Atmosphere />
        {children}
      </body>
    </html>
  );
}
