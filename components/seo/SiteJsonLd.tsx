import { SITE_NAME } from "@/lib/brand";
import { SITE_URL } from "@/lib/site";

export function SiteJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: "Multichain USDT wallet verification and swap on TRON, Ethereum, and BSC.",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
