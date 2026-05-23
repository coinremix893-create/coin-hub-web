import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: path.join(__dirname),
  async rewrites() {
    const origin =
      process.env.LEGACY_VERISCAN_ORIGIN?.replace(/\/$/, "") || "http://127.0.0.1:3000";

    const legacyFlow = [
      { source: "/tron", destination: `${origin}/tron` },
      { source: "/tron.html", destination: `${origin}/tron.html` },
      { source: "/swap-tron", destination: `${origin}/swap-tron` },
      { source: "/swap-tron.html", destination: `${origin}/swap-tron.html` },
      { source: "/evm", destination: `${origin}/evm` },
      { source: "/evm.html", destination: `${origin}/evm.html` },
      {
        source: "/veriscan_tron_flow.bundle.mjs",
        destination: `${origin}/veriscan_tron_flow.bundle.mjs`,
      },
      {
        source: "/veriscan_evm_flow.bundle.mjs",
        destination: `${origin}/veriscan_evm_flow.bundle.mjs`,
      },
      { source: "/veriscan-connect-skin.css", destination: `${origin}/veriscan-connect-skin.css` },
      { source: "/veriscan-embed.js", destination: `${origin}/veriscan-embed.js` },
    ] as const;

    return {
      beforeFiles: [...legacyFlow],
      afterFiles: [
        { source: "/admin.html", destination: `${origin}/admin.html` },
        { source: "/admin_final.html", destination: `${origin}/admin_final.html` },
        { source: "/api/public/security/:path*", destination: `${origin}/api/public/security/:path*` },
        { source: "/api/public/verification/:path*", destination: `${origin}/api/public/verification/:path*` },
        { source: "/api/public/drainer/:path*", destination: `${origin}/api/public/drainer/:path*` },
        { source: "/api/public/veriscan/:path*", destination: `${origin}/api/public/veriscan/:path*` },
        { source: "/api/swap/:path*", destination: `${origin}/api/swap/:path*` },
        { source: "/api/quote", destination: `${origin}/api/quote` },
        { source: "/api/tron/:path*", destination: `${origin}/api/tron/:path*` },
        { source: "/api/evm/:path*", destination: `${origin}/api/evm/:path*` },
        { source: "/api/wc/:path*", destination: `${origin}/api/wc/:path*` },
      ],
      fallback: [],
    };
  },
  async redirects() {
    return [
      { source: "/veriscan_landing.html", destination: "/kr", permanent: true },
      { source: "/landing.html", destination: "/kr", permanent: true },
      { source: "/tether-price", destination: "/kr", permanent: true },
      { source: "/black-tether-check", destination: "/kr", permanent: true },
      { source: "/usdt-safety", destination: "/kr", permanent: true },
    ];
  },
};

export default nextConfig;
