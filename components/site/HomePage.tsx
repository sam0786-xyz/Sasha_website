import Image from "next/image";
import { COPY, langHref, type Lang } from "@/lib/copy";
import { HOME } from "@/lib/copy-home";
import { SERVICES } from "@/lib/copy-services";
import { PROJECTS } from "@/lib/projects";
import { COMPANY, telHref, whatsappHref } from "@/lib/site";
import { Faq5 } from "@/components/ui/faq-5";
import { BuildScene } from "./BuildScene";
import { BuildSequence } from "./BuildSequence";
import { CrewRequest } from "./CrewRequest";
import { Footer, MobileBar } from "./Footer";
import type { JobLite } from "./Forms";
import { Header } from "./Header";
import { LangSuggest } from "./LangSuggest";
import { IconChat, IconPhone } from "./Icons";

export function HomePage({ lang, jobs, phone }: { lang: Lang; jobs: JobLite[]; phone: string }) {
  const t = COPY[lang];
  const h = HOME[lang];
  const tel = telHref(phone);
  const wa = whatsappHref(phone);
  const jobsHref = langHref("/jobs", lang);
  const clientFaq = t.faq.groups[0];

  return (
    <>
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <Header lang={lang} onHome />

      <main id="main">
        <BuildSequence
          lang={lang}
          scene={<BuildScene />}
          more={SERVICES.map((s) => ({ href: langHref(`/services/${s.slug}`, lang), label: s.copy[lang].name }))}
        >
          <h1 id="hero-title" className="display">
            {h.hero.title}
          </h1>
          <p className="bs__lead">{h.hero.lead}</p>
          <div className="actions">
            <a className="btn btn--primary btn--lg" href="#contact">
              {h.hero.cta}
            </a>
            <a className="btn btn--steel btn--lg" href={tel}>
              <IconPhone size={18} />
              <span>
                {h.hero.call} <bdi className="nowrap">{phone}</bdi>
              </span>
            </a>
          </div>
          <p className="bs__licence">{h.hero.licence}</p>
        </BuildSequence>

        <CrewRequest lang={lang} whatsapp={phone} />

        <section id="process" className="sec" aria-labelledby="process-title">
          <div className="wrap">
            <h2 id="process-title" className="h2">
              {h.how.title}
            </h2>
            <ol className="steps">
              {t.process.steps.map((s) => (
                <li key={s.title}>
                  <h3 className="h4">{s.title}</h3>
                  <p>{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {PROJECTS.length > 0 && (
          <section id="work" className="sec sec--wash" aria-labelledby="work-title">
            <div className="wrap">
              <h2 id="work-title" className="h2">
                {h.work.title}
              </h2>
              <p className="lead">{h.work.lead}</p>
              <ul className="work">
                {PROJECTS.map((p) => (
                  <li key={p.name}>
                    <div className="work__img">
                      <Image src={p.image} alt={p.alt} fill sizes="(max-width: 760px) 100vw, 60vw" />
                    </div>
                    <h3 className="h4" dir="auto">
                      {p.name}
                    </h3>
                    <p dir="auto">
                      {p.scope}, {p.when}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section id="company" className="sec sec--wash" aria-labelledby="company-title">
          <div className="wrap">
            <div className="split">
              <h2 id="company-title" className="h2">
                {h.company.title}
              </h2>
              <p className="lead">{h.company.lead}</p>
            </div>
            <ul className="people">
              {t.company.leaders.map((p, i) => (
                <li key={p.image} className="person">
                  <div className={`person__photo person__photo--${i + 1}`}>
                    <Image src={p.image} alt={p.name} fill sizes="(max-width: 900px) 100vw, 640px" />
                  </div>
                  <h3 className="h3">{p.name}</h3>
                  <p className="person__role">{p.role}</p>
                  <p>{p.bio}</p>
                </li>
              ))}
            </ul>
            <div className="facts">
              <div>
                <h3 className="h4">{h.company.records}</h3>
                <dl>
                  {t.hero.record.map((r) => (
                    <div key={r.k}>
                      <dt>{r.k}</dt>
                      <dd>{r.v}</dd>
                    </div>
                  ))}
                  {COMPANY.licenceNumber && (
                    <div>
                      <dt>{h.company.licenceNo}</dt>
                      <dd dir="ltr">{COMPANY.licenceNumber}</dd>
                    </div>
                  )}
                </dl>
              </div>
              <div>
                <h3 className="h4">{t.company.noticeTitle}</h3>
                <p>{t.company.notice}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="sec" aria-labelledby="faq-title">
          <div className="wrap faq">
            <h2 id="faq-title" className="h2">
              {h.faq.title}
            </h2>
            <Faq5 items={clientFaq.items.map((i) => ({ question: t.faq.items[i].q, answer: t.faq.items[i].a }))} />
          </div>
        </section>

        <section className="closing" aria-labelledby="closing-title">
          <div className="wrap closing__in">
            <div>
              <h2 id="closing-title" className="h2">
                {h.closing.title}
              </h2>
              <p className="lead">{h.closing.text}</p>
            </div>
            <div className="closing__act">
              <a className="closing__phone" href={tel} dir="ltr">
                {phone}
              </a>
              <a className="btn btn--whatsapp btn--lg" href={wa} target="_blank" rel="noopener noreferrer">
                <IconChat size={19} />
                {t.cta.secondary}
              </a>
            </div>
          </div>
        </section>

        <section id="roles" className="sec teaser" aria-labelledby="roles-title">
          <div className="wrap split">
            <div>
              <h2 id="roles-title" className="h3">
                {h.jobsTeaser.title}
              </h2>
              <p>{h.jobsTeaser.text}</p>
              <a className="btn btn--ghost" href={jobsHref}>
                {h.jobsTeaser.all}
              </a>
            </div>
            <ul className="teaser__list">
              {jobs.slice(0, 4).map((j) => (
                <li key={j.id}>
                  <a href={langHref(`/jobs/${j.id}`, lang)}>
                    <span dir="auto">{j.title}</span>
                    <strong dir="auto">{j.salaryText}</strong>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <Footer lang={lang} phone={phone} path="/" />
      <MobileBar lang={lang} phone={phone} hasForm />
      <LangSuggest lang={lang} />
    </>
  );
}
