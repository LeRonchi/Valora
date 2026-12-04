import { WHATSAPP_IS_PLACEHOLDER, siteConfig } from "../../lib/site-config";

export function StructuredData() {
  const origin = window.location.origin;

  const data = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    name: siteConfig.name,
    description: siteConfig.description,
    url: origin,
    image: `${origin}/og-image.png`,
    email: siteConfig.email,
    sameAs: [siteConfig.instagram],
    areaServed: "BR",
    // Só publica o telefone quando o número real estiver no site-config.
    ...(WHATSAPP_IS_PLACEHOLDER ? {} : { telephone: `+${siteConfig.whatsappNumber}` }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}