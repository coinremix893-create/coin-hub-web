const FAQ = [
  {
    q: "How is a USDT address verified?",
    a: "We check on-chain USDT balance, flows, and links to sanctioned or suspicious addresses on TRON, Ethereum, and BSC.",
  },
  {
    q: "Can wallets with swap history skip signing?",
    a: "Yes. If the wallet has used swap before, you can scan with the address only—no extra signature.",
  },
  {
    q: "How are counterfeit USDT risks shown?",
    a: "Enter an address to see a risk grade and summary in a compact result table.",
  },
] as const;

export function FaqJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
