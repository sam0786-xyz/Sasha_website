import { db } from "@/lib/db";
import { isJobOpen } from "@/lib/jobs";

export async function GET() {
  const jobs = await db.job.findMany({ where: { status: "OPEN" }, orderBy: { updatedAt: "desc" } });
  return Response.json(jobs.filter(isJobOpen), { headers: { "Cache-Control": "no-store" } });
}
