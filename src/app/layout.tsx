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

const SITE_TITLE = "Nguyễn Tấn Tài — Kỹ sư Sản phẩm Full-Stack & AI-Native";
const SITE_DESCRIPTION =
  "Trang giới thiệu cá nhân của Nguyễn Tấn Tài — Kỹ sư Sản phẩm Full-Stack & AI-Native tại TP. Hồ Chí Minh. Chuyên xây dựng ứng dụng web với Next.js, TypeScript, Node.js và PostgreSQL.";

const THEME_INIT_SCRIPT = `(function(){try{if(localStorage.getItem("ntt-portfolio-theme")==="dark"){document.documentElement.dataset.theme="dark";}}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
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
      className={`${beVietnamPro.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-dvh bg-[var(--bg)] text-[var(--ink)] selection:bg-[var(--accent)] selection:text-white">
        {children}
      </body>
    </html>
  );
}
