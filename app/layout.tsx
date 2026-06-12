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
  title: "Folikia Nigussie — Full-Stack Software Engineer",
  description:
    "Full-Stack Software Engineer with expertise in backend development, RESTful API design, authentication systems, and database architecture. Experienced in JavaScript, Python, Next.js, Django, Prisma, PostgreSQL, and modern software engineering practices.",
  keywords: [
    "Full-Stack Software Engineer",
    "Backend Developer",
    "Software Engineer",
    "RESTful API Development",
    "Django",
    "Next.js",
    "PostgreSQL",
    "Authentication Systems",
    "Database Architecture",
    "JavaScript",
    "Python",
    "Ethiopia",
    "Adama",
  ],
  authors: [{ name: "Folikia Nigussie Haile" }],
  creator: "Folikia Nigussie Haile",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://folikia.dev",
    title: "Folikia Nigussie — Full-Stack Software Engineer",
    description:
      "Full-Stack Software Engineer specializing in backend development, RESTful API design, authentication systems, and database architecture. Building scalable web applications that solve real-world problems.",
    siteName: "Folikia Nigussie Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Folikia Nigussie — Full-Stack Software Engineer",
    description:
      "Full-Stack Software Engineer specializing in backend development, RESTful API design, and database architecture.",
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
