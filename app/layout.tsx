import type { Metadata } from "next";
import { Syne, IBM_Plex_Mono, DM_Sans } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Folikia Nigussie — Backend Engineer",
  description:
    "Backend Engineer focused on building scalable, intelligent, and user-centered digital systems. Experienced in Django, Next.js, Prisma, PostgreSQL, and API-driven architectures.",
  keywords: [
    "Backend Engineer",
    "Software Engineer",
    "Django",
    "Next.js",
    "PostgreSQL",
    "API Architecture",
    "Ethiopia",
    "Adama",
  ],
  authors: [{ name: "Folikia Nigussie" }],
  creator: "Folikia Nigussie",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://folikia.dev",
    title: "Folikia Nigussie — Backend Engineer",
    description:
      "Backend Engineer focused on scalable systems, AI-assisted platforms, and real-world problem solving.",
    siteName: "Folikia Nigussie Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Folikia Nigussie — Backend Engineer",
    description:
      "Backend Engineer focused on scalable systems, AI-assisted platforms, and real-world problem solving.",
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
      className={`${syne.variable} ${ibmPlexMono.variable} ${dmSans.variable} dark`}
    >
      <body className="min-h-screen bg-bg text-ink font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
