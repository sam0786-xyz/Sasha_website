/** Google Analytics property that receives leads (it is loaded by the GTM container). */
const GA4_ID = "G-XB6GKVT2S6";

/** Google's own names: "generate_lead" can be marked as a key event in Analytics. */
const GA_EVENTS: Record<string, string> = {
  crew_request_sent: "generate_lead",
  worker_application_sent: "job_application",
  job_application_sent: "job_application",
};

/** Records a conversion in Tag Manager and Analytics. Never pass names, numbers or other personal details. */
export function track(event: string, data: Record<string, string | number> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
  (w.dataLayer ??= []).push({ event, ...data });
  const ga = GA_EVENTS[event];
  if (ga) w.gtag?.("event", ga, { ...data, form: event, send_to: GA4_ID });
}
