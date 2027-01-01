import type { Metadata } from "next";
import { COPY } from "@/lib/copy";
import { HOME } from "@/lib/copy-home";
import { getLang } from "@/lib/lang";
import { getOpenJobs } from "@/lib/jobs";
import { jobsJsonLd, jsonLd, pageMetadata } from "@/lib/seo";
import { companyPhone, telHref, whatsappHref } from "@/lib/site";
import { Faq5 } from "@/components/ui/faq-5";
import { Footer, MobileBar } from "@/components/site/Footer";
import { WorkerForm } from "@/components/site/Forms";
import { Header } from "@/components/site/Header";
import { IconChat, IconPhone, IconShield } from "@/components/site/Icons";
import { LangSuggest } from "@/components/site/LangSuggest";
import { RolesBoard } from "@/components/site/RolesBoard";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const h = HOME[lang].jobs;
  return pageMetadata("/jobs", lang, h.metaTitle, h.metaDescription);
}

export default async function JobsPage() {
  const lang = await getLang();
  const t = COPY[lang];
  const h = HOME[lang].jobs;
  const phone = companyPhone();
  const jobs = await getOpenJobs();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(jobsJsonLd(lang, phone, h.metaTitle, h.metaDescription)) }}
      />
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <Header lang={lang} onHome={false} />
      <main id="main">
        <section className="jobs-top">
          <div className="wrap">
            <h1 className="h1">{h.title}</h1>
            <p className="lead">{h.lead}</p>
            <RolesBoard lang={lang} initialJobs={jobs} phone={phone} />
          </div>
        </section>

        <section className="sec sec--wash" aria-labelledby="general-title">
          <div className="wrap split split--form">
            <div>
              <h2 id="general-title" className="h2">
                {h.general}
              </h2>
              <p className="lead">{h.generalLead}</p>
              <div className="protect">
                <IconShield size={28} />
                <div>
                  <h3 className="h4">{t.protect.title}</h3>
                  <p>{t.protect.text}</p>
                  <p className="actions">
                    <a className="btn btn--ghost btn--sm" href={telHref(phone)}>
                      <IconPhone size={17} />
                      {t.ui.call}
                    </a>
                    <a className="btn btn--ghost btn--sm" href={whatsappHref(phone)} target="_blank" rel="noopener noreferrer">
                      <IconChat size={17} />
                      {t.ui.whatsapp}
                    </a>
                  </p>
                </div>
              </div>
            </div>
            <div className="panel" id="job-application">
              <WorkerForm lang={lang} whatsapp={phone} />
            </div>
          </div>
        </section>

        <section id="faq" className="sec" aria-labelledby="faq-title">
          <div className="wrap faq">
            <h2 id="faq-title" className="h2">
              {h.faq}
            </h2>
            <Faq5 items={t.faq.groups[1].items.map((i) => ({ question: t.faq.items[i].q, answer: t.faq.items[i].a }))} />
          </div>
        </section>
      </main>
      <Footer lang={lang} phone={phone} path="/jobs" />
      <MobileBar lang={lang} phone={phone} hasForm={false} />
      <LangSuggest lang={lang} />
    </>
  );
}
