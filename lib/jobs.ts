import { unstable_cache } from "next/cache";
import { db, type Job } from "@/lib/db";
import type { JobLite } from "@/components/site/Forms";

/** Cache tag for the public job list; the operations portal clears it whenever a job changes. */
export const JOBS_TAG = "jobs";

/** Open, and not past its closing date. */
export function isJobOpen(j: { status: string; closesAt: string | Date | null }): boolean {
  return j.status === "OPEN" && (!j.closesAt || new Date(j.closesAt).getTime() > Date.now());
}

/** Plain, serialisable job shape for client components. */
export function toJobLite(j: Job): JobLite {
  return {
    id: j.id,
    title: j.title,
    companyName: j.companyName,
    location: j.location,
    salaryText: j.salaryText,
    experience: j.experience,
    workType: j.workType,
    description: j.description,
    requirements: j.requirements,
    createdAt: new Date(j.createdAt).toISOString(),
    updatedAt: new Date(j.updatedAt).toISOString(),
    closesAt: j.closesAt ? new Date(j.closesAt).toISOString() : null,
  };
}

const readOpenJobs = unstable_cache(
  async () => (await db.job.findMany({ where: { status: "OPEN" } })).map(toJobLite),
  ["open-jobs-2"],
  { revalidate: 300, tags: [JOBS_TAG] },
);

/** Open roles. If the database is unreachable the page still renders, with an empty list. */
export async function getOpenJobs(): Promise<JobLite[]> {
  try {
    return (await readOpenJobs()).filter((j) => isJobOpen({ status: "OPEN", closesAt: j.closesAt }));
  } catch (err) {
    console.error("Could not load open roles", err);
    return [];
  }
}
