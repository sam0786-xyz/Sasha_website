/** Sends a conversion event to Google Tag Manager. Never pass names, numbers or other personal details. */
export function track(event: string, data: Record<string, string | number> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  (w.dataLayer ??= []).push({ event, ...data });
}
