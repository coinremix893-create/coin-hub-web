type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
};

export function PageHeader({ eyebrow, title, subtitle, center }: Props) {
  return (
    <header className={`mb-10 ${center ? "text-center" : ""}`}>
      {eyebrow ? (
        <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.15em] text-emerald-600/80 sm:text-[11px]">
          {eyebrow}
        </p>
      ) : null}
      <h1
        className={`font-semibold tracking-[-0.03em] text-foreground ${eyebrow ? "" : ""} ${
          center ? "text-[clamp(1.75rem,5vw,2.5rem)] leading-tight" : "text-2xl md:text-3xl"
        }`}
      >
        {title}
      </h1>
      {subtitle ? (
        <p
          className={`mt-3 text-[15px] font-light leading-relaxed text-foreground/40 ${
            center ? "mx-auto max-w-md" : "max-w-xl"
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </header>
  );
}
