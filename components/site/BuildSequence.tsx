"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { OPTIONS, type Lang } from "@/lib/copy";
import { HOME, STAGE_TRADES } from "@/lib/copy-home";
import { track } from "@/lib/track";

/** Tells the crew builder to add the trades for a stage. */
export const ADD_CREW_EVENT = "sasha:add-crew";

const STAGES = STAGE_TRADES.length;
const INTRO = 0.5; // timeline units before stage 1; each stage is 1 unit
const TOTAL = INTRO + STAGES + 0.5;
const startOf = (stage: number) => INTRO + stage - 1;

export function BuildSequence({
  lang,
  scene,
  more,
  children,
}: {
  lang: Lang;
  scene: ReactNode;
  /** The service page for each stage, in stage order. */
  more: { href: string; label: string }[];
  children: ReactNode;
}) {
  const t = HOME[lang].stages;
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let cancelled = false;
    let cleanup = () => {};

    (async () => {
      try {
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        const mm = gsap.matchMedia(el);
        mm.add("(prefers-reduced-motion: no-preference)", () => {
          const all = (s: string) => gsap.utils.toArray<SVGElement>(s, el);
          const floor = (b: string, f: number) => all(`[data-b="${b}"][data-f="${f}"]`);
          const setStage = (time: number) => {
            const stage = Math.max(0, Math.min(STAGES, Math.floor(time - INTRO + 1)));
            if (el.dataset.stage !== String(stage)) el.dataset.stage = String(stage);
          };

          const tl = gsap.timeline({
            defaults: { ease: "power2.out", duration: 0.3 },
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.5,
              onUpdate: (self) => setStage(self.progress * TOTAL),
              onRefresh: (self) => setStage(self.progress * TOTAL),
            },
          });
          const grow = { scaleY: 0, transformOrigin: "50% 100%" };

          // 1. Foundations: dig, set the footings, pour the ground slab
          tl.from(all(".pit"), { scaleY: 0, transformOrigin: "50% 0%" }, 0.3);
          tl.from(all('[data-b="foot"]'), { y: 70, opacity: 0, stagger: 0.07 }, startOf(1) + 0.1);
          tl.from(all('[data-b="ground"]'), { scaleX: 0, transformOrigin: "0% 50%", duration: 0.4 }, startOf(1) + 0.55);

          for (let f = 0; f < 5; f++) {
            // 2. Frame: columns, then the slab they carry, with scaffolding alongside
            const s2 = startOf(2) + f * 0.17;
            tl.from(floor("col", f), { ...grow, duration: 0.14, stagger: 0.012 }, s2);
            tl.from(floor("scaf", f), { ...grow, duration: 0.14 }, s2 + 0.02);
            tl.from(floor("slab", f), { y: -90, opacity: 0, duration: 0.16 }, s2 + 0.1);
            tl.from(floor("inside", f), { opacity: 0, duration: 0.1 }, s2 + 0.2);
            // 3. Blockwork rises course by course
            tl.from(floor("wall", f), { ...grow, duration: 0.24, ease: "steps(7)", stagger: 0.05 }, startOf(3) + 0.05 + f * 0.15);
            // 4. Services are drawn up through the building
            const s4 = startOf(4) + 0.05 + f * 0.14;
            tl.fromTo([...floor("pipe", f), ...floor("cable", f)], { strokeDashoffset: 1, opacity: 1 }, { strokeDashoffset: 0, duration: 0.24, ease: "none" }, s4);
            tl.from(floor("lamp", f), { opacity: 0, duration: 0.05 }, s4 + 0.24);
            // 5. Finishing: facade up, scaffolding down
            const s5 = startOf(5) + 0.05 + f * 0.11;
            tl.from(floor("glass", f), { ...grow, duration: 0.2, stagger: 0.03 }, s5);
            tl.from(floor("band", f), { scaleX: 0, transformOrigin: "0% 50%", duration: 0.2 }, s5 + 0.1);
            tl.to(floor("scaf", f), { opacity: 0, y: 14, duration: 0.12 }, startOf(5) + (4 - f) * 0.08);
          }
          tl.from(all('[data-b="cap"]'), { opacity: 0, y: -16, duration: 0.2 }, startOf(5) + 0.72);

          // Crane: one lift per stage, timed to what the stage needs
          const lift = (at: number, x: number, drop: number) => {
            tl.to(all(".trolley"), { x, duration: 0.34, ease: "power1.inOut" }, at);
            tl.to(all(".rope"), { scaleY: (82 + drop) / 82, transformOrigin: "50% 0%", duration: 0.26, ease: "power1.inOut" }, at + 0.1);
            tl.to(all(".hook"), { y: drop, duration: 0.26, ease: "power1.inOut" }, at + 0.1);
          };
          tl.set(all(".trolley"), { x: 1300 }, 0);
          lift(0.02, 1080, 250);
          lift(startOf(1) + 0.55, 1300, 60);
          lift(startOf(2) + 0.1, 1010, 150);
          lift(startOf(2) + 0.6, 1230, -30);
          lift(startOf(3) + 0.1, 930, 40);
          lift(startOf(3) + 0.6, 1230, -34);
          lift(startOf(4) + 0.2, 1090, -34);
          lift(startOf(5) + 0.05, 1200, -40);
          lift(startOf(5) + 0.45, 806, 120);

          // Background drift and the swaying load are left out on phones, where every frame counts
          const roomy = window.matchMedia("(min-width: 901px)").matches;
          if (roomy) tl.to(all(".skyline"), { x: -36, ease: "none", duration: TOTAL }, 0);
          tl.to(all(".sun"), { x: -30, y: 345, ease: "none", duration: TOTAL }, 0);
          tl.set({}, {}, TOTAL);

          // The load hangs, so it sways a little; only while the scene is on screen
          const sway = gsap.fromTo(all(".cable"), { rotation: -0.7 }, { rotation: 0.7, svgOrigin: "0 258", duration: 2.6, ease: "sine.inOut", yoyo: true, repeat: -1, paused: true });
          const seen = ScrollTrigger.create({ trigger: el, start: "top bottom", end: "bottom top", onToggle: (s) => (roomy && s.isActive ? sway.play() : sway.pause()) });
          if (roomy && seen.isActive) sway.play();

          el.dataset.ready = "";
          return () => {
            delete el.dataset.ready;
            delete el.dataset.stage;
          };
        });
        cleanup = () => mm.revert();
      } catch {
        // The animation could not load: show the finished building and every stage as text.
        el.classList.add("bs--static");
      }
    })();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  function goTo(stage: number) {
    const el = root.current;
    if (!el || el.classList.contains("bs--static")) return;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.offsetTop + ((startOf(stage) + 0.8) / TOTAL) * travel });
  }

  // Keyboard users: bring the stage into view when one of its links is reached
  function showStage(link: HTMLElement, stage: number) {
    if (link.matches(":focus-visible") && root.current?.dataset.stage !== String(stage)) goTo(stage);
  }

  return (
    <section className="bs" ref={root} id="top" data-stage="0" aria-labelledby="hero-title">
      <div className="bs__stage">
        {scene}
        <div className="wrap bs__hero">{children}</div>
        <div className="wrap bs__captions">
          <h2 className="sr-only" id="stages">
            {t.label}
          </h2>
          <ol>
            {t.items.map((s, i) => (
              <li key={s.title} className={`cap cap--${i + 1}`}>
                <p className="cap__n">{t.of(i + 1, STAGES)}</p>
                <h3 className="cap__title">{s.title}</h3>
                <p className="cap__desc">{s.desc}</p>
                <ul className="cap__trades">
                  {STAGE_TRADES[i].map((v) => (
                    <li key={v}>{OPTIONS.trades.find((o) => o.value === v)?.label[lang]}</li>
                  ))}
                </ul>
                <a className="btn btn--primary" href="#contact" onFocus={(e) => showStage(e.currentTarget, i + 1)}
                  onClick={() => {
                    window.dispatchEvent(new CustomEvent(ADD_CREW_EVENT, { detail: STAGE_TRADES[i] }));
                    track("stage_crew_added", { stage: i + 1 });
                  }}
                >
                  {t.add}
                  <span className="sr-only">: {s.title}</span>
                </a>
                <a className="cap__more" href={more[i].href} onFocus={(e) => showStage(e.currentTarget, i + 1)}>
                  {more[i].label}
                </a>
              </li>
            ))}
          </ol>
        </div>
        <div className="wrap bs__rail">
          <ol>
            {t.items.map((s, i) => (
              <li key={s.title}>
                <button type="button" className={`rail rail--${i + 1}`} onClick={() => goTo(i + 1)}>
                  <span className="rail__bar" />
                  <span className="rail__label">{s.title}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
