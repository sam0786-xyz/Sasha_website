import { COPY, LANG_NAME, langHref, pathLangs, type Lang } from "@/lib/copy";
import { SERVICES } from "@/lib/copy-services";
import { COMPANY, PROFILE, telHref, whatsappHref } from "@/lib/site";
import { HOME } from "@/lib/copy-home";
import { LangLink } from "./LangLink";
import { Logo } from "./Logo";
import { IconChat, IconPhone } from "./Icons";

/** `path` is the page's shared path without its language, so the language links stay on the same page. */
export function Footer({ lang, phone, path, hasForm = path === "/" }: { lang: Lang; phone: string; path: string; hasForm?: boolean }) {
  const t = COPY[lang];
  const base = path === "/" ? "" : langHref("/", lang);
  const h = HOME[lang].nav;
  const links: [string, string][] = [
    [hasForm ? "#contact" : `${base}#contact`, h.request],
    [`${base}#process`, h.how],
    [`${base}#company`, h.company],
    [`${base}#faq`, h.faq],
    [langHref("/jobs", lang), h.jobs],
  ];

  return (
    <footer className="ftr">
      <div className="wrap ftr__grid">
        <div className="ftr__brand">
          <Logo tone="light" />
          <p className="ftr__about">{t.footer.about}</p>
        </div>
        <nav className="ftr__col" aria-label={t.footer.explore}>
          <p className="ftr__head">{t.footer.explore}</p>
          <ul>
            {links.map(([href, label]) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="ftr__col" aria-label={h.services}>
          <p className="ftr__head">
            <a href={langHref("/services", lang)}>{h.services}</a>
          </p>
          <ul>
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <a href={langHref(`/services/${s.slug}`, lang)}>{s.copy[lang].name}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ftr__col">
          <p className="ftr__head">{t.footer.contact}</p>
          <address className="ftr__address">
            <span>{COMPANY.legalName}</span>
            {PROFILE.streetAddress && <span dir="auto">{PROFILE.streetAddress}</span>}
            <span>{t.contact.office}</span>
            <a href={telHref(phone)} dir="ltr">
              {phone}
            </a>
            <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          </address>
        </div>
        <div className="ftr__col">
          <p className="ftr__head">{t.footer.languages}</p>
          <ul>
            {pathLangs(path).map((l) => (
              <li key={l}>
                <LangLink to={l} path={path} current={lang}>
                  {LANG_NAME[l]}
                </LangLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap ftr__base">
        <p>
          © {new Date().getFullYear()} {COMPANY.legalName}. {t.footer.rights}
        </p>
        <p>{COMPANY.licensedActivity}, Abu Dhabi, UAE</p>
        <p>
          <a href={langHref("/privacy", lang)}>{h.privacy}</a>
        </p>
      </div>
    </footer>
  );
}

/** Thumb-reach actions on phones: call, WhatsApp, request a crew. */
export function MobileBar({ lang, phone, hasForm }: { lang: Lang; phone: string; hasForm: boolean }) {
  const t = COPY[lang].mobileBar;
  return (
    <nav className="mbar" aria-label="Quick contact">
      <a href={telHref(phone)} className="mbar__item">
        <IconPhone size={19} />
        {t.call}
      </a>
      <a href={whatsappHref(phone)} className="mbar__item" target="_blank" rel="noopener noreferrer">
        <IconChat size={19} />
        {t.whatsapp}
      </a>
      <a href={`${hasForm ? "" : langHref("/", lang)}#contact`} className="mbar__item mbar__item--cta">
        {t.request}
      </a>
    </nav>
  );
}
