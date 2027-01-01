"use client";

import { useEffect, useId, useState } from "react";
import { COPY, OPTIONS, type Lang } from "@/lib/copy";
import { HOME, type TradeValue } from "@/lib/copy-home";
import { track } from "@/lib/track";
import { ADD_CREW_EVENT } from "./BuildSequence";
import { Field, PrivacyNote, Select, SpamTrap, Success, optionLabel, postEnquiry, whatsappDraft } from "./Forms";
import { IconMinus, IconPlus } from "./Icons";

/** Trades offered in the builder, each with the helmet colour its people wear in the crew line-up. */
const TRADES: { value: TradeValue; hat: string }[] = [
  { value: "Shuttering Carpenters", hat: "#f26b1d" },
  { value: "Structural Steel Fixers", hat: "#ffd23f" },
  { value: "Finishing & Block Masons", hat: "#f4f6f5" },
  { value: "Certified Electricians", hat: "#5fb0dd" },
  { value: "Plumbers & Pipe Fitters", hat: "#58b98b" },
  { value: "Certified Scaffolders", hat: "#e2574c" },
  { value: "General Site Helpers", hat: "#e3cfa6" },
  { value: "Civil Site Foremen / Supervisors", hat: "#b79ce0" },
];
const MAX = 500;
const SHOWN = 40;

type Crew = Partial<Record<TradeValue, number>>;

function Figure({ hat }: { hat: string }) {
  return (
    <svg viewBox="-10 -44 22 44" width="22" height="44" aria-hidden="true" className="fig">
      <path d="M-5 -16 L-6 0 H-2.4 L-0.6 -11 L1.4 0 H5 L4.4 -16Z" fill="#7fa6bb" />
      <path d="M-6 -30 Q0 -33.5 6 -30 L5.4 -15 H-5.4Z" fill="#f26b1d" />
      <path d="M-5.8 -22.6 H5.8 V-20.4 H-5.8Z" fill="#fff" />
      <circle cx="0" cy="-36" r="4" fill="#b07a55" />
      <path d="M-5.6 -37 A5.6 5.6 0 0 1 5.6 -37 L7.6 -36.6 V-35.4 H-5.6Z" fill={hat} />
    </svg>
  );
}

/** `first` lists the trades to show at the top, on pages about one kind of work. */
export function CrewRequest({ lang, whatsapp, first = [] }: { lang: Lang; whatsapp: string; first?: TradeValue[] }) {
  const t = COPY[lang];
  const f = t.form;
  const h = HOME[lang].request;
  const uid = useId();
  const id = (s: string) => `${uid}-${s}`;

  const [crew, setCrew] = useState<Crew>({});
  const [area, setArea] = useState(OPTIONS.locations[0].value);
  const [start, setStart] = useState(OPTIONS.mobilisation[1].value);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [site, setSite] = useState("");
  const [duration, setDuration] = useState(OPTIONS.duration[1].value);
  const [prov, setProv] = useState({ accom: false, transport: false, ppe: false, overtime: false });
  const [notes, setNotes] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error" | "empty">("idle");
  const [waHref, setWaHref] = useState<string | null>(null);

  const rank = (v: TradeValue) => (first.includes(v) ? first.indexOf(v) : first.length);
  const label = (v: string) => optionLabel(OPTIONS.trades, v, lang);
  const trades = [...TRADES].sort((a, b) => rank(a.value) - rank(b.value));
  const chosen = TRADES.filter((x) => (crew[x.value] ?? 0) > 0);
  const total = chosen.reduce((n, x) => n + (crew[x.value] ?? 0), 0);

  const setCount = (v: TradeValue, n: number) => {
    setCrew((c) => ({ ...c, [v]: Math.max(0, Math.min(MAX, Math.floor(n) || 0)) }));
    setState((s) => (s === "empty" ? "idle" : s));
  };

  // "Add this crew" in the building sequence starts each of that stage's trades at five people.
  useEffect(() => {
    const add = (e: Event) => {
      const trades = (e as CustomEvent<TradeValue[]>).detail;
      setCrew((c) => ({ ...c, ...Object.fromEntries(trades.map((v) => [v, Math.max(c[v] ?? 0, 5)])) }));
      setState("idle");
    };
    window.addEventListener(ADD_CREW_EVENT, add);
    return () => window.removeEventListener(ADD_CREW_EVENT, add);
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (total === 0 && !notes.trim()) {
      setState("empty");
      return;
    }
    setState("sending");
    const crewText = chosen.map((x) => `${x.value} x ${crew[x.value]}`).join(", ") || "See notes";
    const provisions = [
      prov.accom && "Accommodation by SASHA",
      prov.transport && "Transport by SASHA",
      prov.ppe && "Standard PPE Required",
      prov.overtime && "Overtime Required",
    ].filter(Boolean);
    const ok = await postEnquiry(
      {
        name,
        phone,
        email: email || undefined,
        kind: "Employer Project Requirement",
        companyName: company,
        projectLocation: area,
        workersCount: total ? `${total} Workers` : "",
        tradePosition: crewText.length > 100 ? `${crewText.slice(0, 97)}...` : crewText,
        remarks: notes,
        message: [
          "=== EMPLOYER MANPOWER REQUIREMENT ===",
          `COMPANY: ${company || "Not specified"}`,
          `CONTACT PERSON: ${name}`,
          `PHONE: ${phone}`,
          email && `EMAIL: ${email}`,
          `TOTAL WORKERS: ${total || "Not specified"}`,
          ...chosen.map((x) => `- ${x.value}: ${crew[x.value]}`),
          `LOCATION: ${area}`,
          site && `PROJECT SITE: ${site}`,
          `MOBILIZATION: ${start}`,
          `DURATION: ${duration}`,
          provisions.length > 0 && `PROVISIONS: ${provisions.join(", ")}`,
          notes && `REMARKS: ${notes}`,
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
    track("crew_request_sent", { workers: total, trades: chosen.length, lang });
    setWaHref(
      whatsappDraft(whatsapp, t.wa.employerIntro, [
        ...chosen.map((x): [string, string] => [label(x.value), String(crew[x.value])]),
        [f.contactPerson, name],
        [f.company, company],
        [t.wa.phone, phone],
        [f.projectSite, site],
        [f.location, optionLabel(OPTIONS.locations, area, lang)],
        [f.mobilisation, optionLabel(OPTIONS.mobilisation, start, lang)],
        [f.remarks, notes],
      ]),
    );
    setCrew({});
    setNotes("");
    setState("done");
  }

  return (
    <section id="contact" className="req" aria-labelledby="req-title">
      <div className="wrap">
        <div className="req__head">
          <h2 id="req-title" className="h2">
            {h.title}
          </h2>
          <p className="lead">{h.lead}</p>
        </div>

        {state === "done" ? (
          <div className="panel req__done">
            <Success title={f.successTitle} text={f.successEmployer} again={f.again} onAgain={() => setState("idle")} lang={lang} waHref={waHref} />
          </div>
        ) : (
          <form className="req__grid" onSubmit={submit}>
            <SpamTrap />
            <div className="req__trades">
              <h3 className="h4">{h.trades}</h3>
              <ul>
                {trades.map((x) => {
                  const n = crew[x.value] ?? 0;
                  return (
                    <li key={x.value} className={`tr${n ? " is-on" : ""}`}>
                      <span className="tr__hat" style={{ background: x.hat }} aria-hidden="true" />
                      <label className="tr__name" htmlFor={id(x.value)}>
                        {label(x.value)}
                      </label>
                      <span className="tr__step">
                        <button type="button" onClick={() => setCount(x.value, n - 1)} disabled={n === 0} aria-label={h.remove(label(x.value))}>
                          <IconMinus size={18} />
                        </button>
                        <input
                          id={id(x.value)}
                          type="number"
                          inputMode="numeric"
                          min={0}
                          max={MAX}
                          value={n}
                          onFocus={(e) => e.target.select()}
                          onChange={(e) => setCount(x.value, Number(e.target.value))}
                        />
                        <button type="button" onClick={() => setCount(x.value, n + 1)} aria-label={h.add(label(x.value))}>
                          <IconPlus size={18} />
                        </button>
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="crew">
                <div className="crew__people" aria-hidden="true">
                  {chosen
                    .flatMap((x) => Array.from({ length: crew[x.value] ?? 0 }, (_, i) => ({ key: `${x.value}-${i}`, hat: x.hat })))
                    .slice(0, SHOWN)
                    .map((p) => (
                      <Figure key={p.key} hat={p.hat} />
                    ))}
                  {total > SHOWN && <span className="crew__more">+{total - SHOWN}</span>}
                </div>
                <div className="crew__slab" aria-hidden="true" />
                <p className="crew__count" aria-live="polite">
                  {total ? (
                    <>
                      <strong>{h.people(total)}</strong> {chosen.map((x) => `${label(x.value)}: ${crew[x.value]}`).join(", ")}
                    </>
                  ) : (
                    h.empty
                  )}
                </p>
              </div>
            </div>

            <div className="panel req__form">
              <h3 className="h4">{h.details}</h3>
              <div className="form__grid">
                <Field id={id("ar")} label={f.location}>
                  <Select id={id("ar")} value={area} onChange={setArea} options={OPTIONS.locations} lang={lang} />
                </Field>
                <Field id={id("st")} label={f.mobilisation}>
                  <Select id={id("st")} value={start} onChange={setStart} options={OPTIONS.mobilisation} lang={lang} />
                </Field>
              </div>
              <h3 className="h4">{h.contact}</h3>
              <div className="form__grid">
                <Field id={id("nm")} label={f.fullName} required>
                  <input id={id("nm")} className="input" value={name} onChange={(e) => setName(e.target.value)} required minLength={2} autoComplete="name" />
                </Field>
                <Field id={id("co")} label={f.company} hint={f.optional}>
                  <input id={id("co")} className="input" value={company} onChange={(e) => setCompany(e.target.value)} autoComplete="organization" />
                </Field>
                <Field id={id("ph")} label={f.phone} required wide>
                  <input id={id("ph")} className="input" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required minLength={5} autoComplete="tel" inputMode="tel" placeholder={f.ph.phone} dir="ltr" />
                </Field>
              </div>

              <details className="more">
                <summary>{h.more}</summary>
                <div className="form__grid">
                  <Field id={id("si")} label={f.projectSite}>
                    <input id={id("si")} className="input" value={site} onChange={(e) => setSite(e.target.value)} />
                  </Field>
                  <Field id={id("du")} label={f.duration}>
                    <Select id={id("du")} value={duration} onChange={setDuration} options={OPTIONS.duration} lang={lang} />
                  </Field>
                  <Field id={id("em")} label={f.email} wide>
                    <input id={id("em")} className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder={f.ph.email} dir="ltr" />
                  </Field>
                  <div className="checks field--wide">
                    {(
                      [
                        ["accom", f.provAccom],
                        ["transport", f.provTransport],
                        ["ppe", f.provPPE],
                        ["overtime", f.provOvertime],
                      ] as const
                    ).map(([k, text]) => (
                      <label key={k} className="check">
                        <input type="checkbox" checked={prov[k]} onChange={(e) => setProv((p) => ({ ...p, [k]: e.target.checked }))} />
                        <span>{text}</span>
                      </label>
                    ))}
                  </div>
                  <Field id={id("no")} label={f.remarks} wide>
                    <textarea id={id("no")} className="input input--area" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={f.remarksEmployer} />
                  </Field>
                </div>
              </details>

              {(state === "error" || state === "empty") && (
                <p className="form__error" role="alert">
                  {state === "empty" ? h.needCrew : f.error}
                </p>
              )}
              <button type="submit" className="btn btn--primary btn--lg btn--block" disabled={state === "sending"}>
                {state === "sending" ? f.sending : h.submit}
              </button>
              <PrivacyNote lang={lang} />
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
