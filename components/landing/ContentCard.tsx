import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  variant?: "default" | "muted";
};

export function ContentCard({ children, className = "", variant = "default" }: Props) {
  const bg = variant === "muted" ? "bg-foreground/[0.04]" : "bg-foreground/[0.02]";
  return (
    <div
      className={`rounded-2xl border border-foreground/[0.06] p-5 sm:p-6 ${bg} ${className}`}
    >
      {children}
    </div>
  );
}
