import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { getLang } from "@/lib/lang";
import { COPY, langHref } from "@/lib/copy";
import { COMPANY, companyPhone, telHref, whatsappHref } from "@/lib/site";
import { jobPostingJsonLd, jsonLd, pageMetadata } from "@/lib/seo";
import { isJobOpen, toJobLite } from "@/lib/jobs";
import { Header } from "@/components/site/Header";
import { Footer, MobileBar } from "@/components/site/Footer";
import { ApplyForm } from "@/components/site/Forms";
import { RoleMeta } from "@/components/site/RolesBoard";
import { IconArrow, IconChat, IconPhone, IconShield } from "@/components/site/Icons";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ id: string }> };

async function loadJob(id: string) {
  try {
    return await db.job.findById(id);
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const [job, lang] = await Promise.all([loadJob(id), getLang()]);
  if (!job) return { title: "Role not found", robots: { index: false } };
  const open = isJobOpen(job);
  const title = `${job.title} job in ${job.location || "Abu Dhabi"}`;
  const description = `${job.title} at ${COMPANY.name}, ${job.location}. ${job.salaryText ? `Salary ${job.salaryText}. ` : ""}${job.description}`.slice(0, 300);
  return {
    ...pageMetadata(`/jobs/${job.id}`, lang, title, description),
    robots: open ? undefined : { index: false, follow: true },
  };
}

export default async function JobPage({ params }: Params) {
  const { id } = await params;
  const [row, lang] = await Promise.all([loadJob(id), getLang()]);
  if (!row) notFound();

  const t = COPY[lang];
  const job = toJobLite(row);
  const open = isJobOpen(row);
  const phone = companyPhone();
  const back = langHref("/jobs", lang);

  return (
    <>
      {open && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(jobPostingJsonLd(row)) }} />}
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <Header lang={lang} onHome={false} />
      <main id="main" className="jobpage">
        <div className="wrap">
          <a className="backlink" href={back}>
            <IconArrow size={16} className="icon-back" />
            {t.roles.back}
          </a>

          <div className="jobpage__grid">
            <article className="jobpage__main">
              <h1 className="h1" dir="auto">{job.title}</h1>
              <p className="jobpage__company">{job.companyName || COMPANY.name}</p>
              <RoleMeta lang={lang} job={job} />
              {!open && (
                <p className="jobpage__closed" role="status">
                  {t.roles.closed}
                </p>
              )}
              {job.description && <p className="jobpage__desc" dir="auto">{job.description}</p>}
              {job.requirements && (
                <>
                  <h2 className="h3">{t.roles.requirements}</h2>
                  <p className="jobpage__desc" dir="auto">{job.requirements}</p>
                </>
              )}
              <div className="protect">
                <IconShield size={28} />
                <div>
                  <p className="h4">{t.protect.title}</p>
                  <p>{t.protect.text}</p>
                </div>
              </div>
            </article>

            {open && (
              <div className="panel jobpage__apply">
                <h2 id="apply-heading" className="h3">
                  {t.apply.title}
                </h2>
                <p className="jobpage__apply-lead">{t.apply.lead}</p>
                <ApplyForm lang={lang} job={job} whatsapp={phone} />
                <div className="jobpage__alt">
                  <a className="btn btn--ghost btn--sm" href={telHref(phone)}>
                    <IconPhone size={17} />
                    {t.ui.call}
                  </a>
                  <a
                    className="btn btn--ghost btn--sm"
                    href={whatsappHref(phone, t.roles.askText(job.title))}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IconChat size={17} />
                    {t.roles.askWhatsApp}
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer lang={lang} phone={phone} path={`/jobs/${row.id}`} />
      <MobileBar lang={lang} phone={phone} hasForm={false} />
    </>
  );
}
