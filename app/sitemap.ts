import type { MetadataRoute } from "next";
import { SERVICES } from "@/lib/copy-services";
import { pathLangs } from "@/lib/copy";
import { getOpenJobs } from "@/lib/jobs";
import { languageUrls, pageUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

/** Google asks for one entry per language, each listing every version of the page. */
function entries(path: string, lastModified?: Date): MetadataRoute.Sitemap {
  const languages = { ...languageUrls(path), "x-default": pageUrl(path, "en") };
  return pathLangs(path).map((l) => ({ url: pageUrl(path, l), ...(lastModified ? { lastModified } : {}), alternates: { languages } }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const jobs = await getOpenJobs();
  return [
    ...entries("/"),
    ...entries("/services"),
    ...SERVICES.flatMap((s) => entries(`/services/${s.slug}`)),
    ...entries("/jobs"),
    ...jobs.flatMap((j) => entries(`/jobs/${j.id}`, new Date(j.updatedAt))),
    ...entries("/privacy"),
  ];
}
