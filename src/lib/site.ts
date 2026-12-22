export const siteConfig = {
  name: "Hemant Verma",
  title: "Hemant Verma — AI / ML Engineer",
  description:
    "Portfolio of Hemant Verma, an AI / ML Engineer working on applied NLP, Python backend systems, local-LLM tooling, and Android ECG signal processing.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "https://hemant-verma-portfolio.vercel.app"),
  ogImage: "/og.svg",
} as const;

export function pageMetadata(title: string, description: string, path = "/") {
  const url = `${siteConfig.url}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      type: "website" as const,
      images: [{ url: `${siteConfig.url}${siteConfig.ogImage}`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [`${siteConfig.url}${siteConfig.ogImage}`],
    },
  };
}
