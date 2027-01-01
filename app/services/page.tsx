import type { Metadata } from "next";
import { COPY, langHref } from "@/lib/copy";
import { SERVICES, SERVICES_UI } from "@/lib/copy-services";
import { getLang } from "@/lib/lang";
import { jsonLd, pageMetadata, servicesJsonLd } from "@/lib/seo";
import { companyPhone } from "@/lib/site";
import { CrewRequest } from "@/components/site/CrewRequest";
import { Footer, MobileBar } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { LangSuggest } from "@/components/site/LangSuggest";
import { Crumbs, ServiceFaq, ServiceTop } from "@/components/site/ServiceParts";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const ui = SERVICES_UI[lang];
  return pageMetadata("/services", lang, ui.metaTitle, ui.metaDescription);
}

export default async function ServicesPage() {
  const lang = await getLang();
  const t = COPY[lang];
  const ui = SERVICES_UI[lang];
  const phone = companyPhone();
  // Rates, then the published answers on trades, provisions and areas covered.
  const faq = [ui.rate, t.faq.items[2], t.faq.items[4], t.faq.items[1]];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(servicesJsonLd(lang, phone, SERVICES, faq)) }} />
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <Header lang={lang} onHome={false} hasForm />
      <main id="main">
        <ServiceTop lang={lang} phone={phone} title={ui.title} answer={ui.answer} cta={ui.requestAny} stage={5}>
          <Crumbs lang={lang} here={ui.services} />
        </ServiceTop>

        <section className="sec sec--wash" aria-labelledby="list-title">
          <div className="wrap">
            <h2 id="list-title" className="h2">
              {ui.list}
            </h2>
            <ol className="svc-list">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <a href={langHref(`/services/${s.slug}`, lang)}>
                    <h3 className="h3">{s.copy[lang].name}</h3>
                    <p>{s.copy[lang].metaDescription}</p>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <ServiceFaq lang={lang} items={faq} />
        <CrewRequest lang={lang} whatsapp={phone} />
      </main>
      <Footer lang={lang} phone={phone} path="/services" hasForm />
      <MobileBar lang={lang} phone={phone} hasForm />
      <LangSuggest lang={lang} />
    </>
  );
}
