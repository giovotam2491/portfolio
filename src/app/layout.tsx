import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const SITE_TITLE = "Nguyễn Tấn Tài — Kỹ sư Sản phẩm Full-Stack & AI-Native";
const SITE_DESCRIPTION =
  "Trang giới thiệu cá nhân của Nguyễn Tấn Tài — Kỹ sư Sản phẩm Full-Stack & AI-Native tại TP. Hồ Chí Minh. Chuyên xây dựng ứng dụng web với Next.js, TypeScript, Node.js và PostgreSQL.";

export const viewport: Viewport = {
  themeColor: "#07090D",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    locale: "vi_VN",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: "Nguyễn Tấn Tài",
  },
  twitter: {
    card: "summary",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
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
      lang="vi"
      className={`dark ${plusJakartaSans.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-dvh bg-[#07090D] text-[#F3F6FA] selection:bg-[#38BDF8] selection:text-[#07090D]">
        {children}
      </body>
    </html>
  );
}
