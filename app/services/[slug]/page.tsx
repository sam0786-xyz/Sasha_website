import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { COPY, langHref } from "@/lib/copy";
import { SERVICES, SERVICES_UI, findService } from "@/lib/copy-services";
import { getLang } from "@/lib/lang";
import { jsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";
import { companyPhone } from "@/lib/site";
import { CrewRequest } from "@/components/site/CrewRequest";
import { Footer, MobileBar } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { LangSuggest } from "@/components/site/LangSuggest";
import { Brief, Crumbs, ServiceFaq, ServiceTop } from "@/components/site/ServiceParts";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) return { title: "Page not found", robots: { index: false } };
  const lang = await getLang();
  const c = service.copy[lang];
  return pageMetadata(`/services/${slug}`, lang, c.metaTitle, c.metaDescription);
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) notFound();

  const lang = await getLang();
  const t = COPY[lang];
  const ui = SERVICES_UI[lang];
  const c = service.copy[lang];
  const phone = companyPhone();
  const path = `/services/${slug}`;
  const at = SERVICES.indexOf(service);
  const prev = SERVICES[at - 1];
  const next = SERVICES[at + 1];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(serviceJsonLd(lang, phone, service)) }} />
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <Header lang={lang} onHome={false} hasForm />
      <main id="main">
        <ServiceTop lang={lang} phone={phone} title={c.title} answer={c.answer} cta={ui.request} stage={service.stage}>
          <Crumbs lang={lang} here={c.name} parent={{ name: ui.services, path: "/services" }} />
        </ServiceTop>

        <section className="sec" aria-labelledby="does-title" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <h2 id="does-title" className="h2">
              {ui.does}
            </h2>
            <ul className="does">
              {c.does.map((d) => (
                <li key={d.t}>
                  <h3 className="h4">{d.t}</h3>
                  <p>{d.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Brief lang={lang} send={c.send} />
        <ServiceFaq lang={lang} items={c.faq} />
        <CrewRequest lang={lang} whatsapp={phone} first={service.trades} />

        <nav className="wrap stagenav" aria-label={ui.list}>
          {prev && (
            <a href={langHref(`/services/${prev.slug}`, lang)}>
              <span>{ui.prev}</span>
              <strong>{prev.copy[lang].name}</strong>
            </a>
          )}
          {next && (
            <a className="is-next" href={langHref(`/services/${next.slug}`, lang)}>
              <span>{ui.next}</span>
              <strong>{next.copy[lang].name}</strong>
            </a>
          )}
        </nav>
      </main>
      <Footer lang={lang} phone={phone} path={path} hasForm />
      <MobileBar lang={lang} phone={phone} hasForm />
      <LangSuggest lang={lang} />
    </>
  );
}
