"use client";

import { useEffect, useId, useRef, useState } from "react";
import { COPY, OPTIONS, langHref, type Lang, type Option } from "@/lib/copy";
import { IconChat, IconCheck } from "./Icons";
import { track } from "@/lib/track";

export type JobLite = {
  id: string;
  title: string;
  companyName: string;
  location: string;
  salaryText: string | null;
  experience: string;
  workType: string;
  description: string;
  requirements: string;
  createdAt: string;
  updatedAt: string;
  closesAt: string | null;
};

export async function postEnquiry(
  body: Record<string, unknown>,
  form: HTMLFormElement,
  lang: Lang,
): Promise<boolean> {
  // The hidden "website" field is a spam trap: people never see it, bots fill it in.
  const trap = form.elements.namedItem("website");
  const website = trap instanceof HTMLInputElement ? trap.value : "";
  try {
    const res = await fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...body, lang, website }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

/* ---------- WhatsApp hand-off ---------- */

/** Option label in the visitor's language (falls back to the stored English value). */
export function optionLabel(options: Option[], value: string, lang: Lang) {
  return options.find((o) => o.value === value)?.label[lang] ?? value;
}

/** wa.me link that opens a chat with the company, with the visitor's details already typed. */
export function whatsappDraft(
  number: string,
  intro: string,
  rows: [string, string | undefined | null][],
) {
  const lines = rows
    .filter(([, v]) => v && v.trim())
    // "Where are you now?" reads better as "Where are you now: …"
    .map(
      ([k, v]) =>
        `${k.replace(/\s*[?؟]\s*$/, "")}: ${(v as string).trim().slice(0, 300)}`,
    );
  const text = [intro, "", ...lines].join("\n");
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}

/* ---------- Field primitives ---------- */

const PRIVACY_NOTE: Record<Lang, [string, string]> = {
  en: ["We use these details to reply to you.", "Privacy"],
  ar: ["نستخدم هذه البيانات للرد عليك.", "الخصوصية"],
  hi: ["हम यह जानकारी आपको जवाब देने के लिए इस्तेमाल करते हैं।", "प्राइवेसी"],
  hinglish: ["Hum ye details aapko jawab dene ke liye use karte hain.", "Privacy"],
};

/** One line under every form, with a link to the privacy page. */
export function PrivacyNote({ lang }: { lang: Lang }) {
  const [text, link] = PRIVACY_NOTE[lang];
  return (
    <p className="form__note">
      {text} <a href={langHref("/privacy", lang)}>{link}</a>
    </p>
  );
}

export function SpamTrap() {
  return (
    <div className="hp" aria-hidden="true">
      <label>
        Leave this field empty
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </label>
    </div>
  );
}

export function Field({
  label,
  hint,
  required,
  children,
  id,
  wide,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
  id: string;
  wide?: boolean;
}) {
  return (
    <div className={`field${wide ? " field--wide" : ""}`}>
      <label htmlFor={id} className="field__label">
        {label}
        {required ? (
          <span className="field__req" aria-hidden="true">
            {" "}
            *
          </span>
        ) : hint ? (
          <span className="field__hint"> ({hint})</span>
        ) : null}
      </label>
      {children}
    </div>
  );
}

export function Select({
  id,
  value,
  onChange,
  options,
  lang,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  options: Option[];
  lang: Lang;
}) {
  return (
    <select
      id={id}
      className="input input--select"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label[lang]}
        </option>
      ))}
    </select>
  );
}

export function Success({
  title,
  text,
  again,
  onAgain,
  lang,
  waHref,
}: {
  title: string;
  text: string;
  again: string;
  onAgain: () => void;
  lang: Lang;
  waHref?: string | null;
}) {
  const wa = COPY[lang].wa;
  const [mobile, setMobile] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  // The confirmation is much shorter than the form it replaces: bring it into view and focus it,
  // so people on phones (and screen-reader users) actually see that it was received.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    el.focus({ preventScroll: true });
  }, []);

  // On phones, hand over to WhatsApp automatically once the confirmation has been seen.
  useEffect(() => {
    if (!waHref) return;
    const isPhone = window.matchMedia("(pointer: coarse)").matches;
    setMobile(isPhone);
    if (!isPhone) return;
    const timer = window.setTimeout(() => {
      window.location.href = waHref;
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [waHref]);

  return (
    <div className="form-done" role="status" ref={box} tabIndex={-1}>
      <span className="form-done__icon">
        <IconCheck size={22} />
      </span>
      <p className="form-done__title">{title}</p>
      <p className="form-done__text">{text}</p>
      {waHref && (
        <>
          <a
            className="btn btn--whatsapp"
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconChat size={18} />
            {wa.send}
          </a>
          <p className="form-done__hint">
            {mobile ? wa.hintMobile : wa.hintDesktop}
          </p>
        </>
      )}
      <button
        type="button"
        className="btn btn--ghost btn--sm"
        onClick={onAgain}
      >
        {again}
      </button>
    </div>
  );
}

/* ---------- Apply for a specific role ---------- */

export function ApplyForm({
  lang,
  job,
  whatsapp,
}: {
  lang: Lang;
  job: Pick<JobLite, "title" | "companyName" | "location" | "salaryText">;
  /** Company WhatsApp number; after submitting, the visitor can send their details there. */
  whatsapp?: string;
}) {
  const t = COPY[lang];
  const f = t.form;
  const uid = useId();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [exp, setExp] = useState(OPTIONS.workerExperience[1].value);
  const [loc, setLoc] = useState(OPTIONS.currentLocation[0].value);
  const [visa, setVisa] = useState(OPTIONS.visa[0].value);
  const [remarks, setRemarks] = useState("");
  const [waHref, setWaHref] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">(
    "idle",
  );

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    const company = job.companyName || "SASHA General Contracting";
    const message = [
      `=== IN-PLACE DIRECT WORKER APPLICATION ===`,
      `APPLIED POSITION: ${job.title}`,
      `HIRING COMPANY: ${company}`,
      `MONTHLY SALARY: ${job.salaryText || "Standard UAE Site Wages"}`,
      `PROJECT LOCATION: ${job.location || "Abu Dhabi"}`,
      `APPLICANT NAME: ${name}`,
      `MOBILE / WHATSAPP: ${phone}`,
      email ? `EMAIL: ${email}` : null,
      `EXPERIENCE: ${exp}`,
      `CURRENT LOCATION: ${loc}`,
      `VISA STATUS: ${visa}`,
      remarks ? `REMARKS: ${remarks}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const ok = await postEnquiry(
      {
        name,
        phone,
        email: email || undefined,
        kind: "Worker Direct Job Application",
        companyName: company,
        projectLocation: job.location || "Abu Dhabi",
        tradePosition: job.title,
        experience: exp,
        remarks,
        message,
      },
      form,
      lang,
    );
    if (ok) {
      track("job_application_sent", { lang });
      setWaHref(
        whatsapp
          ? whatsappDraft(whatsapp, t.wa.roleIntro(job.title), [
              [f.fullName, name],
              [t.wa.phone, phone],
              [
                f.yearsExperience,
                optionLabel(OPTIONS.workerExperience, exp, lang),
              ],
              [
                f.currentLocation,
                optionLabel(OPTIONS.currentLocation, loc, lang),
              ],
              [f.visa, optionLabel(OPTIONS.visa, visa, lang)],
              [f.remarks, remarks],
            ])
          : null,
      );
      setName("");
      setPhone("");
      setEmail("");
      setRemarks("");
    }
    setState(ok ? "done" : "error");
  }

  if (state === "done") {
    return (
      <Success
        title={f.successTitle}
        text={f.successWorker}
        again={f.again}
        onAgain={() => setState("idle")}
        lang={lang}
        waHref={waHref}
      />
    );
  }

  return (
    <form className="form" onSubmit={submit}>
      <SpamTrap />
      <div className="form__grid">
        <Field id={`${uid}-n`} label={f.fullName} required>
          <input
            id={`${uid}-n`}
            className="input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            minLength={2}
            autoComplete="name"
            placeholder={f.ph.fullName}
          />
        </Field>
        <Field id={`${uid}-p`} label={f.phone} required>
          <input
            id={`${uid}-p`}
            className="input"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            minLength={5}
            autoComplete="tel"
            inputMode="tel"
            placeholder={f.ph.workerPhone}
            dir="ltr"
          />
        </Field>
        <Field id={`${uid}-x`} label={f.yearsExperience}>
          <Select
            id={`${uid}-x`}
            value={exp}
            onChange={setExp}
            options={OPTIONS.workerExperience}
            lang={lang}
          />
        </Field>
        <Field id={`${uid}-l`} label={f.currentLocation}>
          <Select
            id={`${uid}-l`}
            value={loc}
            onChange={setLoc}
            options={OPTIONS.currentLocation}
            lang={lang}
          />
        </Field>
        <Field id={`${uid}-v`} label={f.visa}>
          <Select
            id={`${uid}-v`}
            value={visa}
            onChange={setVisa}
            options={OPTIONS.visa}
            lang={lang}
          />
        </Field>
        <Field id={`${uid}-e`} label={f.email} hint={f.optional}>
          <input
            id={`${uid}-e`}
            className="input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            placeholder={f.ph.email}
            dir="ltr"
          />
        </Field>
        <Field id={`${uid}-r`} label={f.remarks} hint={f.optional} wide>
          <textarea
            id={`${uid}-r`}
            className="input input--area"
            rows={3}
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            placeholder={f.remarksWorker}
          />
        </Field>
      </div>
      {state === "error" && (
        <p className="form__error" role="alert">
          {f.error}
        </p>
      )}
      <button
        type="submit"
        className="btn btn--primary btn--block"
        disabled={state === "sending"}
      >
        {state === "sending" ? f.sending : t.apply.submit}
      </button>
      <PrivacyNote lang={lang} />
    </form>
  );
}

/* ---------- General worker application (no specific role) ---------- */

export function WorkerForm({ lang, whatsapp }: { lang: Lang; whatsapp: string }) {
  const t = COPY[lang];
  const f = t.form;
  const uid = useId();
  const id = (s: string) => `${uid}-${s}`;
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [trade, setTrade] = useState("");
  const [exp, setExp] = useState(OPTIONS.workerExperience[1].value);
  const [loc, setLoc] = useState(OPTIONS.currentLocation[0].value);
  const [visa, setVisa] = useState(OPTIONS.visa[0].value);
  const [remarks, setRemarks] = useState("");
  const [waHref, setWaHref] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    const ok = await postEnquiry(
      {
        name,
        phone,
        kind: "Worker Job Application",
        projectLocation: loc,
        tradePosition: trade,
        experience: exp,
        remarks,
        message: [
          "=== WORKER / CANDIDATE APPLICATION ===",
          `APPLICANT NAME: ${name}`,
          `PHONE: ${phone}`,
          `APPLIED TRADE: ${trade}`,
          `EXPERIENCE: ${exp}`,
          `CURRENT LOCATION: ${loc}`,
          `VISA STATUS: ${visa}`,
          remarks && `REMARKS: ${remarks}`,
        ]
          .filter(Boolean)
          .join("\n"),
      },
      form,
      lang,
    );
    if (!ok) {
      setState("error");
      return;
    }
    track("worker_application_sent", { lang });
    setWaHref(
      whatsappDraft(whatsapp, t.wa.workerIntro, [
        [f.fullName, name],
        [t.wa.phone, phone],
        [f.applyingFor, trade],
        [f.yearsExperience, optionLabel(OPTIONS.workerExperience, exp, lang)],
        [f.currentLocation, optionLabel(OPTIONS.currentLocation, loc, lang)],
        [f.visa, optionLabel(OPTIONS.visa, visa, lang)],
        [f.remarks, remarks],
      ]),
    );
    setName("");
    setPhone("");
    setTrade("");
    setRemarks("");
    setState("done");
  }

  if (state === "done") {
    return <Success title={f.successTitle} text={f.successWorker} again={f.again} onAgain={() => setState("idle")} lang={lang} waHref={waHref} />;
  }

  return (
    <form className="form" onSubmit={submit}>
      <SpamTrap />
      <div className="form__grid">
        <Field id={id("n")} label={f.fullName} required>
          <input id={id("n")} className="input" value={name} onChange={(e) => setName(e.target.value)} required minLength={2} autoComplete="name" />
        </Field>
        <Field id={id("p")} label={f.phone} required>
          <input id={id("p")} className="input" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required minLength={5} autoComplete="tel" inputMode="tel" placeholder={f.ph.workerPhone} dir="ltr" />
        </Field>
        <Field id={id("t")} label={f.applyingFor} required>
          <input id={id("t")} className="input" value={trade} onChange={(e) => setTrade(e.target.value)} required maxLength={100} placeholder={f.ph.applyingFor} />
        </Field>
        <Field id={id("x")} label={f.yearsExperience}>
          <Select id={id("x")} value={exp} onChange={setExp} options={OPTIONS.workerExperience} lang={lang} />
        </Field>
        <Field id={id("l")} label={f.currentLocation}>
          <Select id={id("l")} value={loc} onChange={setLoc} options={OPTIONS.currentLocation} lang={lang} />
        </Field>
        <Field id={id("v")} label={f.visa}>
          <Select id={id("v")} value={visa} onChange={setVisa} options={OPTIONS.visa} lang={lang} />
        </Field>
        <Field id={id("r")} label={f.remarks} hint={f.optional} wide>
          <textarea id={id("r")} className="input input--area" rows={3} value={remarks} onChange={(e) => setRemarks(e.target.value)} placeholder={f.remarksWorker} />
        </Field>
      </div>
      {state === "error" && (
        <p className="form__error" role="alert">
          {f.error}
        </p>
      )}
      <button type="submit" className="btn btn--primary btn--lg btn--block" disabled={state === "sending"}>
        {state === "sending" ? f.sending : f.submitWorker}
      </button>
      <PrivacyNote lang={lang} />
    </form>
  );
}
