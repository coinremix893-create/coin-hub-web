import { SITE_NAME } from "@/lib/brand";
import Link from "next/link";

const FOOTER_LINKS = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
  { href: "/swap", label: "Swap" },
] as const;

export function Footer() {
  return (
    <footer className="bs-footer">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="m-0 text-muted">
          <span className="font-medium text-foreground">{SITE_NAME}</span>
          <span className="mx-2 opacity-40">|</span>
          <span>© {new Date().getFullYear()}</span>
        </p>
        <nav className="flex flex-wrap items-center gap-x-3 gap-y-1" aria-label="Footer">
          {FOOTER_LINKS.map(({ href, label }, i) => (
            <span key={href} className="inline-flex items-center gap-3">
              {i > 0 ? <span className="text-muted/50">|</span> : null}
              <Link href={href} className="bs-footer-link">
                {label}
              </Link>
            </span>
          ))}
        </nav>
      </div>
    </footer>
  );
}
