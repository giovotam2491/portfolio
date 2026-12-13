import type { Metadata } from "next";
import { Be_Vietnam_Pro, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam-pro",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const baseUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://nguyen-tan-tai-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: "Nguyen Tan Tai — Full-Stack & AI-Native Product Engineer",
  description:
    "Full-Stack & AI-Native Product Engineer building production SaaS MVPs, refactoring AI prototypes, and shipping Next.js, TypeScript, Node.js, and PostgreSQL systems.",
  openGraph: {
    type: "website",
    title: "Nguyen Tan Tai — Full-Stack & AI-Native Product Engineer",
    description:
      "Production SaaS engineering with Next.js, React 19, TypeScript, Node.js, and PostgreSQL. Explore the ChốtMẫu case study.",
    siteName: "Nguyen Tan Tai",
  },
  twitter: {
    card: "summary",
    title: "Nguyen Tan Tai — Full-Stack & AI-Native Product Engineer",
    description:
      "Production SaaS engineering with Next.js, React 19, TypeScript, Node.js, and PostgreSQL.",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${beVietnamPro.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-dvh bg-[#FAFAF8] text-[#111214] selection:bg-[#0F5FFE] selection:text-white">
        {children}
      </body>
    </html>
  );
}
