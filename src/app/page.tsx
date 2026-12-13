import type { Metadata } from "next";
import { PortfolioApp } from "@/components/PortfolioApp";
import type { Locale } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

type SearchParams = Promise<{ lang?: string | string[] }>;

function resolveLocale(rawLang?: string | string[]): Locale {
  const val = Array.isArray(rawLang) ? rawLang[0] : rawLang;
  return val === "en" ? "en" : "vi";
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParams;
}): Promise<Metadata> {
  const params = await searchParams;
  const locale = resolveLocale(params.lang);

  const isEn = locale === "en";
  const title = isEn
    ? "Nguyen Tan Tai — Full-Stack & AI-Native Product Engineer"
    : "Nguyễn Tấn Tài — Kỹ sư Sản phẩm Full-Stack & AI-Native";
  const description = isEn
    ? "Personal portfolio of Nguyen Tan Tai — Full-Stack & AI-Native Product Engineer in Ho Chi Minh City. Building durable web software with Next.js, TypeScript, Node.js, and PostgreSQL."
    : "Trang giới thiệu cá nhân của Nguyễn Tấn Tài — Kỹ sư Sản phẩm Full-Stack & AI-Native tại TP. Hồ Chí Minh. Chuyên xây dựng ứng dụng web với Next.js, TypeScript, Node.js và PostgreSQL.";

  return {
    title,
    description,
    alternates: {
      canonical: isEn ? "/?lang=en" : "/",
    },
    openGraph: {
      type: "website",
      url: isEn ? `${SITE_URL}/?lang=en` : SITE_URL,
      locale: isEn ? "en_US" : "vi_VN",
      title,
      description,
      siteName: isEn ? "Nguyen Tan Tai" : "Nguyễn Tấn Tài",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const initialLocale = resolveLocale(params.lang);

  return <PortfolioApp initialLocale={initialLocale} />;
}
