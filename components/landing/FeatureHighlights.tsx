const FEATURES = [
  {
    title: "Address scan",
    description:
      "Look up any wallet on TRON, Ethereum, or BSC. See USDT balance, authenticity signals, and counterfeit-token checks.",
  },
  {
    title: "Risk summary",
    description:
      "On-chain indicators—blacklist links, sanctions exposure, and suspicious flows—shown in a clear result table.",
  },
  {
    title: "Swap & verify",
    description:
      "Single-chain USDT and USDC swap with contract approvals. Connect once to unlock deeper verification.",
  },
] as const;

export function FeatureHighlights() {
  return (
    <section className="bs-feature-grid" aria-label="Features">
      {FEATURES.map(({ title, description }) => (
        <article key={title} className="bs-feature-card">
          <h3 className="bs-feature-title">{title}</h3>
          <p className="bs-feature-desc">{description}</p>
        </article>
      ))}
    </section>
  );
}
