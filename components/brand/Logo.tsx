import { SITE_NAME } from "@/lib/brand";
import Link from "next/link";

type Props = {
  href?: string;
  className?: string;
  onClick?: () => void;
};

/** Text wordmark — "Coin" + accent "Hub" */
export function Logo({ href = "/", className = "", onClick }: Props) {
  const parts = SITE_NAME.trim().split(/\s+/);
  const head = parts.slice(0, -1).join(" ") || parts[0] || SITE_NAME;
  const tail = parts.length > 1 ? parts[parts.length - 1] : "";

  const mark = (
    <span className="bs-wordmark">
      {tail ? (
        <>
          {head}
          <span className="bs-wordmark-accent"> {tail}</span>
        </>
      ) : (
        SITE_NAME
      )}
    </span>
  );

  if (!href) {
    return <span className={className}>{mark}</span>;
  }

  return (
    <Link href={href} onClick={onClick} className={`no-underline ${className}`}>
      {mark}
    </Link>
  );
}
