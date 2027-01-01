"use client";

import { HTML_LANG, langHref, type Lang } from "@/lib/copy";

/** Link to the same page in another language. Remembers the choice, so the site does not suggest switching back. */
export function LangLink({ to, path, current, className, children }: { to: Lang; path: string; current: Lang; className?: string; children: React.ReactNode }) {
  return (
    <a
      href={langHref(path, to)}
      hrefLang={HTML_LANG[to]}
      lang={HTML_LANG[to]}
      aria-current={to === current ? "true" : undefined}
      className={className}
      onClick={() => {
        document.cookie = `sasha_lang=${to}; path=/; max-age=31536000; samesite=lax`;
      }}
    >
      {children}
    </a>
  );
}
