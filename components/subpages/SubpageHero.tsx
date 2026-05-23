"use client";

import { useTranslation } from "@/components/i18n/LocaleProvider";

type PageKey = "about" | "services" | "contact";

export function SubpageHero({ page }: { page: PageKey }) {
  const t = useTranslation().pages[page];
  return (
    <div className="mb-8 text-center sm:mb-10">
      {t.eyebrow ? (
        <p className="vx-label mx-auto mb-3 max-w-fit">{t.eyebrow}</p>
      ) : null}
      <h1 className="vx-heading">{t.title}</h1>
      {t.subtitle ? <p className="vx-body mx-auto mt-3 max-w-lg">{t.subtitle}</p> : null}
    </div>
  );
}
