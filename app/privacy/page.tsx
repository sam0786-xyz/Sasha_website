import type { Metadata } from "next";
import { COPY, HTML_LANG } from "@/lib/copy";
import { PRIVACY, PRIVACY_UPDATED } from "@/lib/copy-privacy";
import { getLang } from "@/lib/lang";
import { pageMetadata } from "@/lib/seo";
import { COMPANY, companyPhone, telHref } from "@/lib/site";
import { Footer, MobileBar } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { LangSuggest } from "@/components/site/LangSuggest";
import { Crumbs } from "@/components/site/ServiceParts";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return pageMetadata("/privacy", lang, PRIVACY[lang].title, PRIVACY[lang].metaDescription);
}

export default async function PrivacyPage() {
  const lang = await getLang();
  const p = PRIVACY[lang];
  const phone = companyPhone();
  const date = new Intl.DateTimeFormat(HTML_LANG[lang], { dateStyle: "long", timeZone: "UTC" }).format(new Date(PRIVACY_UPDATED));

  return (
    <>
      <a className="skip" href="#main">
        {COPY[lang].skip}
      </a>
      <Header lang={lang} onHome={false} />
      <main id="main" className="svc-top">
        <div className="wrap">
          <Crumbs lang={lang} here={p.title} />
          <div className="legal">
            <h1 className="h1">{p.title}</h1>
            <p className="lead">{p.lead}</p>
            <p>
              {p.updated}: <time dateTime={PRIVACY_UPDATED}>{date}</time>
            </p>
            {p.sections.map((s) => (
              <section key={s.t}>
                <h2 className="h3">{s.t}</h2>
                {s.p && <p>{s.p}</p>}
                {s.items && (
                  <ul>
                    {s.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            <p>
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              <br />
              <a href={telHref(phone)} dir="ltr">
                {phone}
              </a>
            </p>
          </div>
        </div>
      </main>
      <Footer lang={lang} phone={phone} path="/privacy" />
      <MobileBar lang={lang} phone={phone} hasForm={false} />
      <LangSuggest lang={lang} />
    </>
  );
}
