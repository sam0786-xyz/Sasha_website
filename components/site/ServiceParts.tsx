import { COPY, langHref, type Lang } from "@/lib/copy";
import { SERVICES_UI } from "@/lib/copy-services";
import { whatsappHref } from "@/lib/site";
import { Faq5 } from "@/components/ui/faq-5";
import { IconChat } from "./Icons";
import { StageStill } from "./StageStill";

export function Crumbs({ lang, here, parent }: { lang: Lang; here: string; parent?: { name: string; path: string } }) {
  const ui = SERVICES_UI[lang];
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        <li>
          <a href={langHref("/", lang)}>{ui.home}</a>
        </li>
        {parent && (
          <li>
            <a href={langHref(parent.path, lang)}>{parent.name}</a>
          </li>
        )}
        <li>
          <span aria-current="page">{here}</span>
        </li>
      </ol>
    </nav>
  );
}

export function ServiceTop({
  lang,
  phone,
  title,
  answer,
  cta,
  stage,
  children,
}: {
  lang: Lang;
  phone: string;
  title: string;
  answer: string;
  cta: string;
  stage: 1 | 2 | 3 | 4 | 5;
  /** Breadcrumb */
  children: React.ReactNode;
}) {
  return (
    <section className="svc-top">
      <div className="wrap">
        {children}
        <div className="svc-top__grid">
          <div>
            <h1 className="h1">{title}</h1>
            <p className="lead">{answer}</p>
            <div className="actions">
              <a className="btn btn--primary btn--lg" href="#contact">
                {cta}
              </a>
              <a className="btn btn--ghost btn--lg" href={whatsappHref(phone)} target="_blank" rel="noopener noreferrer">
                <IconChat size={19} />
                {COPY[lang].cta.secondary}
              </a>
            </div>
          </div>
          <StageStill stage={stage} />
        </div>
      </div>
    </section>
  );
}

export function ServiceFaq({ lang, items }: { lang: Lang; items: { q: string; a: string }[] }) {
  return (
    <section id="faq" className="sec" aria-labelledby="faq-title">
      <div className="wrap faq">
        <h2 id="faq-title" className="h2">
          {SERVICES_UI[lang].faq}
        </h2>
        <Faq5 items={items.map((f) => ({ question: f.q, answer: f.a }))} />
      </div>
    </section>
  );
}

/** What the client sends, and what they get back in writing. */
export function Brief({ lang, send }: { lang: Lang; send: string[] }) {
  const ui = SERVICES_UI[lang];
  return (
    <section className="sec sec--wash">
      <div className="wrap brief">
        <div>
          <h2 className="h3">{ui.send}</h2>
          <p className="lead">{ui.sendLead}</p>
          <ul>
            {send.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="h3">{ui.back}</h2>
          <p className="lead">{ui.backLead}</p>
          <ul>
            {ui.backItems.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
