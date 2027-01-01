import type { Metadata } from "next";
import { getLang } from "@/lib/lang";
import { COPY } from "@/lib/copy";
import { companyPhone } from "@/lib/site";
import { homeJsonLd, jsonLd, pageMetadata } from "@/lib/seo";
import { getOpenJobs } from "@/lib/jobs";
import { HomePage } from "@/components/site/HomePage";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const t = COPY[lang].meta;
  return pageMetadata("/", lang, t.title, t.description, true);
}

export default async function Home() {
  const lang = await getLang();
  const phone = companyPhone();
  const jobs = await getOpenJobs();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(homeJsonLd(lang, phone)) }} />
      <HomePage lang={lang} jobs={jobs} phone={phone} />
    </>
  );
}
