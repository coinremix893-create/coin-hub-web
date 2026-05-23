"use client";

type Props = {
  label: string;
  icon: React.ReactNode;
  active: boolean;
  onClick?: () => void;
  disabled?: boolean;
  variant?: "light" | "dark";
};

export function TokenChip({ label, icon, active, onClick, disabled, variant = "light" }: Props) {
  const dark = variant === "dark";
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-disabled={disabled && !onClick ? true : undefined}
      className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-[13px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500/40 disabled:opacity-50 ${
        active
          ? dark
            ? "bg-background text-foreground"
            : "border border-foreground/20 bg-foreground text-background"
          : dark
            ? "bg-background/10 text-background/70 hover:bg-background/15"
            : "border border-foreground/[0.08] bg-foreground/[0.02] text-foreground/50 hover:border-foreground/15 hover:text-foreground"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
