import type { Metadata } from "next";
import { Fraunces, Schibsted_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const schibstedGrotesk = Schibsted_Grotesk({
  variable: "--font-schibsted-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const description = "Prathmesh Sharma builds web apps and machine learning systems in Ahmedabad. Explore his case studies, live projects and interactive experiments.";

export const metadata: Metadata = {
  metadataBase: new URL("https://prathmeshsharma-ten.vercel.app"),
  title: {
    default: "Prathmesh Sharma — AI/ML & Full-Stack Developer",
    template: "%s — Prathmesh Sharma",
  },
  description,
  keywords: [
    "Prathmesh Sharma",
    "AI/ML developer",
    "full-stack developer",
    "portfolio",
    "B.Tech CSE",
    "React",
    "Python",
    "machine learning",
  ],
  authors: [{ name: "Prathmesh Sharma" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://prathmeshsharma-ten.vercel.app",
    title: "Prathmesh Sharma — AI/ML & Full-Stack Developer",
    description,
    siteName: "Prathmesh Sharma",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prathmesh Sharma — AI/ML & Full-Stack Developer",
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${schibstedGrotesk.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-accent focus:text-bg font-mono text-xs tracking-wider"
        >
          Skip to content
        </a>
        <Providers>
          <Nav />
          <main id="main-content" className="flex-1 pt-[73px]">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
