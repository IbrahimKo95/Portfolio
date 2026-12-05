"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { CV_PATH, EMAIL, GITHUB, LINKEDIN, PATH, PATH_END, PATH_START, PROJECTS, STACK, UI, formatDate, type Locale, type Project, type Step } from "@/lib/content";

const NEUTRAL: [string, string, string] = ["#C9C9CF", "#6A6A72", "#3A3A42"];
const SHIFT: Record<string, [number, number][]> = {
  kairos: [[0, 0], [0, 0], [0, 0]],
  spot: [[8, 6], [-6, -4], [4, -8]],
  trame: [[-6, 8], [6, -6], [-8, 4]],
  motif: [[6, -6], [-8, 6], [6, 6]],
  neutral: [[-4, -4], [4, 4], [0, 6]],
};
const MONTHS = (PATH_END - PATH_START + 1) * 12;
const monthIndex = (ym: string) => { const [y, m] = ym.split("-").map(Number); return (y - PATH_START) * 12 + (m - 1); };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function Portfolio({ lang }: { lang: Locale }) {
  const t = UI[lang];
  const [tab, setTab] = useState(0);
  const [query, setQuery] = useState("");
  const [sel, setSel] = useState(0);
  const [shot, setShot] = useState(0);
  const [pathSel, setPathSel] = useState("si4you");
  const [detail, setDetail] = useState(false);
  const [status, setStatus] = useState("");
  const [viewerIndex, setViewerIndex] = useState(0);
  const [shown, setShown] = useState<Project | null>(PROJECTS[0]);
  const [swapping, setSwapping] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const glassRef = useRef<HTMLElement>(null);
  const lightsRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const searchRef = useRef<HTMLInputElement>(null);
  const viewerRef = useRef<HTMLDialogElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const introNameRef = useRef<HTMLDivElement>(null);
  const introSubRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const statusTimer = useRef<number>(0);
  const reduceRef = useRef(false);

  // ---------- recherche ----------
  const results = useMemo(() => {
    const q = norm(query.trim());
    if (!q) return PROJECTS;
    return PROJECTS.filter((p) => norm([p.label, p.kind[lang], p.desc[lang], p.stack, p.keywords, p.points[lang].join(" ")].join(" ")).includes(q));
  }, [query, lang]);
  const pathHit = useMemo(() => {
    const q = norm(query.trim());
    if (!q) return null;
    return PATH.find((s) => norm([s.label, s.role[lang], s.place[lang], s.points[lang].join(" "), s.tech].join(" ")).includes(q)) ?? null;
  }, [query, lang]);
  const current = results[Math.min(sel, results.length - 1)] ?? null;

  useEffect(() => {
    if (!query.trim()) return;
    if (!results.length && pathHit) { setPathSel(pathHit.id); setTab(1); }
    else if (results.length && tab !== 0) setTab(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  // fondu entre deux fiches
  useEffect(() => {
    if (current?.id === shown?.id) return;
    if (reduceRef.current || !shown) { setShown(current); return; }
    setSwapping(true);
    const id = window.setTimeout(() => { setShown(current); setShot(0); setSwapping(false); }, 110);
    return () => window.clearTimeout(id);
  }, [current, shown]);

  // ---------- lumières ----------
  const lightKey = tab === 0 && current ? current.id : "neutral";
  useEffect(() => {
    const pal = tab === 0 && current ? current.palette : NEUTRAL;
    const sh = SHIFT[lightKey] ?? SHIFT.neutral;
    lightsRef.current?.querySelectorAll<HTMLElement>("i").forEach((el, k) => {
      el.style.backgroundColor = pal[k];
      el.style.translate = `${sh[k][0]}vmax ${sh[k][1]}vmax`;
    });
    glassRef.current?.style.setProperty("--acc", tab === 0 && current ? current.palette[0] : "#F2F2F0");
  }, [lightKey, tab, current]);

  // ---------- onglets ----------
  const placePill = useCallback(() => {
    const b = tabRefs.current[tab], pill = pillRef.current;
    if (!b || !pill) return;
    pill.style.width = `${b.offsetWidth}px`;
    pill.style.transform = `translateX(${b.offsetLeft}px)`;
  }, [tab]);
  useIso(() => { placePill(); }, [placePill, lang]);
  useEffect(() => {
    document.fonts?.ready.then(placePill);
    window.addEventListener("resize", placePill);
    return () => window.removeEventListener("resize", placePill);
  }, [placePill]);
  const onTabsKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (tab + (e.key === "ArrowRight" ? 1 : 2)) % 3;
    setTab(next);
    tabRefs.current[next]?.focus();
  };

  // ---------- actions ----------
  const say = (msg: string) => {
    setStatus(msg);
    window.clearTimeout(statusTimer.current);
    statusTimer.current = window.setTimeout(() => setStatus(""), 2600);
  };
  const copyMail = async () => {
    try { await navigator.clipboard.writeText(EMAIL); say(t.copied(EMAIL)); }
    catch { window.location.href = `mailto:${EMAIL}`; }
  };
  const move = (d: number) => { if (!results.length) return; setSel((s) => Math.max(0, Math.min(results.length - 1, Math.min(s, results.length - 1) + d))); };
  const activate = () => {
    if (tab !== 0 || !current) return;
    const main = current.links.find((l) => l.main);
    if (main) window.open(main.href, "_blank", "noopener");
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target === searchRef.current || viewerRef.current?.open) return;
      const onControl = !!target.closest("a,button,[role=tab],input");
      if (e.key === "/") { e.preventDefault(); searchRef.current?.focus(); }
      else if (!onControl && tab === 0 && (e.key === "ArrowDown" || e.key === "ArrowUp")) { e.preventDefault(); move(e.key === "ArrowDown" ? 1 : -1); }
      else if (!onControl && tab === 0 && e.key === "Enter") activate();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const onSearchKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (tab === 0 && (e.key === "ArrowDown" || e.key === "ArrowUp")) { e.preventDefault(); move(e.key === "ArrowDown" ? 1 : -1); }
    else if (e.key === "Enter") { e.preventDefault(); activate(); }
    else if (e.key === "Escape") { if (query) { setQuery(""); setSel(0); } else searchRef.current?.blur(); }
  };

  // ---------- visionneuse ----------
  const openViewer = (k: number) => { setViewerIndex(k); viewerRef.current?.showModal(); };
  const stepViewer = (d: number) => { if (!shown) return; const n = shown.shots.length; setViewerIndex((k) => (k + d + n) % n); };

  // ---------- le verre suit le curseur, et le lancement ----------
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    reduceRef.current = reduce;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const root = rootRef.current!, glass = glassRef.current!, lights = lightsRef.current!;
    const cleanups: (() => void)[] = [];

    if (fine && !reduce) {
      let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
      const loop = () => {
        cx += (tx - cx) * 0.07; cy += (ty - cy) * 0.07;
        if (!root.classList.contains("launching")) glass.style.transform = `rotateX(${(-cy * 1.6).toFixed(3)}deg) rotateY(${(cx * 2.2).toFixed(3)}deg)`;
        lights.style.transform = `translate(${(-cx * 2.4).toFixed(3)}vmax, ${(-cy * 2.4).toFixed(3)}vmax)`;
        raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.001 ? requestAnimationFrame(loop) : 0;
      };
      const onMove = (e: PointerEvent) => {
        tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5;
        const r = glass.getBoundingClientRect();
        glass.style.setProperty("--mx", `${e.clientX - r.left}px`);
        glass.style.setProperty("--my", `${e.clientY - r.top}px`);
        glass.style.setProperty("--shine", "1");
        if (!raf) raf = requestAnimationFrame(loop);
      };
      const onLeave = () => { tx = 0; ty = 0; glass.style.setProperty("--shine", "0"); if (!raf) raf = requestAnimationFrame(loop); };
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
      cleanups.push(() => { window.removeEventListener("pointermove", onMove); document.removeEventListener("pointerleave", onLeave); cancelAnimationFrame(raf); });
    }

    // Lancement : le nom sort du flou, puis rejoint sa place pendant que le verre se forme autour de lui.
    // À chaque ouverture, sautable d'un clic ou d'une touche, coupé si l'utilisateur préfère moins d'animations.
    const pending = () => document.documentElement.classList.remove("intro-pending");
    if (reduce) pending();
    if (!reduce) {
      const intro = introRef.current!, nm = introNameRef.current!, sub = introSubRef.current!, h1 = nameRef.current!;
      intro.hidden = false;
      root.classList.add("launching", "dawn");
      pending();
      const anims: Animation[] = [];
      const A = (el: Element, kf: Keyframe[], o: KeyframeAnimationOptions) => { const a = el.animate(kf, { fill: "both", ...o }); anims.push(a); return a; };
      let done = false, t1 = 0, t2 = 0;
      const finish = () => {
        if (done) return; done = true;
        window.clearTimeout(t1); window.clearTimeout(t2);
        anims.forEach((a) => { try { a.cancel(); } catch { /* déjà terminée */ } });
        root.classList.remove("launching", "dawn");
        intro.hidden = true; h1.style.visibility = "";
      };
      const run = () => {
        requestAnimationFrame(() => root.classList.remove("dawn"));
        [...nm.children].forEach((s, i) => A(s, [{ opacity: 0, filter: "blur(14px)", transform: "translateY(.15em)" }, { opacity: 1, filter: "blur(0px)", transform: "none" }], { duration: 700, delay: 120 + i * 38, easing: "cubic-bezier(.23,1,.32,1)" }));
        A(sub, [{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 500, delay: 700, easing: "ease-out" });
        t1 = window.setTimeout(() => {
          if (done) return;
          root.classList.remove("launching");
          h1.style.visibility = "hidden";
          const from = nm.getBoundingClientRect(), to = h1.getBoundingClientRect();
          const sx = to.width / from.width;
          A(nm, [{ transform: "none" }, { transform: `translate(${to.left - from.left}px, ${to.top - from.top - (from.height * sx - to.height) / 2}px) scale(${sx})` }], { duration: 900, easing: "cubic-bezier(.77,0,.175,1)" });
          A(sub, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, easing: "ease-out" });
          const g = glass.getBoundingClientRect();
          const clip = `inset(${Math.max(0, to.top - g.top - 18)}px ${Math.max(0, g.right - to.right - 24)}px ${Math.max(0, g.bottom - to.bottom - 18)}px ${Math.max(0, to.left - g.left - 24)}px round 18px)`;
          A(glass, [{ clipPath: clip, opacity: 0.4 }, { clipPath: "inset(0px 0px 0px 0px round 26px)", opacity: 1 }], { duration: 950, easing: "cubic-bezier(.77,0,.175,1)" });
          glass.querySelectorAll(".top p, .contact, .bar, .view:not([hidden]), .foot").forEach((c, i) =>
            A(c, [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 600, delay: 560 + i * 70, easing: "cubic-bezier(.23,1,.32,1)" }));
          t2 = window.setTimeout(finish, 1500);
        }, 1500);
      };
      const ready = document.fonts ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 700))]) : Promise.resolve();
      ready.then(run);
      const skip = () => finish();
      (["pointerdown", "keydown", "wheel", "touchstart"] as const).forEach((ev) => window.addEventListener(ev, skip, { once: true, passive: true }));
      cleanups.push(() => { (["pointerdown", "keydown", "wheel", "touchstart"] as const).forEach((ev) => window.removeEventListener(ev, skip)); finish(); });
    }
    return () => cleanups.forEach((c) => c());
  }, []);

  const step = PATH.find((s) => s.id === pathSel)!;
  const period = (s: Step) => `${formatDate(s.from, lang, false)} – ${s.to ? formatDate(s.to, lang, false) : t.today}`;

  return (
    <div ref={rootRef} className="root">
      <div className="lights" ref={lightsRef} aria-hidden="true"><i className="l1" /><i className="l2" /><i className="l3" /><span className="pattern" /><span className="grain" /></div>
      <div className="intro" ref={introRef} aria-hidden="true" hidden>
        <div className="nm" ref={introNameRef}>{[..."Ibrahim Konaté"].map((c, i) => <span key={i}>{c === " " ? " " : c}</span>)}</div>
        <div className="sub" ref={introSubRef}>{t.role.split(",")[0]}</div>
      </div>

      <div className="stage">
        <main className="glass" ref={glassRef} aria-labelledby="nom">
          <header className="top">
            <div>
              <h1 id="nom" ref={nameRef}>Ibrahim Konaté</h1>
              <p>{t.role}</p>
            </div>
            <div className="contact">
              <button className="btn btn-main" type="button" onClick={copyMail} title={EMAIL}>
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="2" y="3.5" width="12" height="9" rx="1.5" /><path d="M2.5 4.5L8 9l5.5-4.5" /></svg>
                {t.copyEmail}
              </button>
              <a className="btn" href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a className="btn" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              {CV_PATH && <a className="btn" href={CV_PATH} download>CV</a>}
              <Link className="btn btn-lang" href={t.otherLang.href} hrefLang={t.otherLang.href.slice(1)} aria-label={t.otherLang.aria}>{t.otherLang.label}</Link>
            </div>
          </header>

          <div className="bar">
            <div className="tabs" role="tablist" aria-label={t.tabsLabel} onKeyDown={onTabsKey}>
              <span className="pill" ref={pillRef} aria-hidden="true" />
              {t.tabs.map((label, i) => (
                <button key={i} ref={(el) => { tabRefs.current[i] = el; }} role="tab" id={`tab-${i}`} aria-controls={`view-${i}`} aria-selected={tab === i} tabIndex={tab === i ? 0 : -1} type="button" onClick={() => setTab(i)}>
                  {label}{i === 0 && <span>{PROJECTS.length}</span>}
                </button>
              ))}
            </div>
            <div className="search">
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="9" cy="9" r="6" /><path d="M13.5 13.5L17 17" /></svg>
              <label className="sr" htmlFor="q">{t.searchLabel}</label>
              <input ref={searchRef} id="q" type="search" placeholder={t.searchPlaceholder} autoComplete="off" spellCheck={false} value={query}
                aria-describedby="keys-help" aria-activedescendant={tab === 0 && current ? `o-${current.id}` : undefined}
                onChange={(e) => { setQuery(e.target.value); setSel(0); }} onKeyDown={onSearchKey} />
              <kbd aria-hidden="true">/</kbd>
            </div>
          </div>

          {/* ---------- projets ---------- */}
          <section className={`view projects${detail ? " detail" : ""}`} id="view-0" role="tabpanel" aria-labelledby="tab-0" hidden={tab !== 0}>
            <div className="list" role="listbox" aria-label={t.projectsLabel}>
              {results.length ? results.map((p, i) => (
                <div key={p.id} className="opt" role="option" id={`o-${p.id}`} aria-selected={current?.id === p.id}
                  onClick={() => { setSel(i); setDetail(true); }}
                  onPointerMove={(e) => { if (e.pointerType === "mouse") setSel(i); }}>
                  <span className="dot" style={{ background: p.palette[0] }} aria-hidden="true" />
                  <span className="lb">{p.label}</span>
                  <span className="k">{p.kind[lang]}</span>
                </div>
              )) : <p className="empty">{t.noResult(query)}</p>}
            </div>
            <div className="preview" aria-live="polite">
              <button className="btn mobile-back" type="button" onClick={() => setDetail(false)}>
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 4l-6 6 6 6" /></svg>{t.allProjects}
              </button>
              {shown && results.length > 0 && (
                <div className={`pv${swapping ? " swap" : ""}`}>
                  <div>
                    <h2>{shown.label}</h2>
                    <p className="kind">{shown.kind[lang]}</p>
                    <p className="desc">{shown.desc[lang]}</p>
                    <ul className="points">{shown.points[lang].map((x) => <li key={x}>{x}</li>)}</ul>
                    <p className="line"><span><b>{shown.stack}</b></span><span>{t.published(formatDate(shown.date, lang))}</span></p>
                    <div className="acts">
                      {shown.links.length ? shown.links.map((l) => (
                        <a key={l.href} className={`btn${l.main ? " btn-main" : ""}`} href={l.href} target="_blank" rel="noopener noreferrer">
                          {l.label[lang]}{l.main && <kbd aria-hidden="true">{t.keys.enter}</kbd>}
                        </a>
                      )) : <span className="note">{t.privateRepo}</span>}
                    </div>
                  </div>
                  {shown.phones ? (
                    <div className="gal"><div className="phones">
                      {shown.shots.map((s, k) => (
                        <button key={s.src} type="button" onClick={() => openViewer(k)} aria-label={`${t.enlarge} : ${s.alt[lang]}`}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={s.src} alt={s.alt[lang]} loading="lazy" decoding="async" />
                        </button>
                      ))}
                    </div></div>
                  ) : (
                    <div className="gal">
                      <button className="main" type="button" onClick={() => openViewer(shot)} aria-label={t.enlargeShot}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={shown.shots[shot]?.src} alt={shown.shots[shot]?.alt[lang]} decoding="async" />
                        <span className="zoom" aria-hidden="true">{t.enlarge}</span>
                      </button>
                      {shown.shots.length > 1 && (
                        <div className="thumbs" role="group" aria-label={t.shotsLabel}>
                          {shown.shots.map((s, k) => (
                            <button key={s.src} type="button" aria-pressed={k === shot} aria-label={s.alt[lang]} onClick={() => setShot(k)} onPointerEnter={(e) => { if (e.pointerType === "mouse") setShot(k); }}>
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img src={s.src} alt="" loading="lazy" decoding="async" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>

          {/* ---------- parcours ---------- */}
          <section className="view path" id="view-1" role="tabpanel" aria-labelledby="tab-1" hidden={tab !== 1}>
            <div className="frise" aria-label={t.pathLabel(PATH_START)}>
              {Array.from({ length: PATH_END - PATH_START + 1 }, (_, i) => (
                <span key={`y${i}`} className="yr" aria-hidden="true" style={{ gridColumn: `${i * 12 + 2} / span 12`, ["--mr" as string]: i * 12 + 2 }}>{PATH_START + i}</span>
              ))}
              {Array.from({ length: PATH_END - PATH_START }, (_, i) => (
                <span key={`g${i}`} className="guide" aria-hidden="true" style={{ gridColumn: (i + 1) * 12 + 2 }} />
              ))}
              <span className="lane" style={{ gridColumn: 1, gridRow: 2, ["--mc" as string]: 2 }}>{t.lanes[0]}</span>
              <span className="lane" style={{ gridColumn: 1, gridRow: "3 / span 2", ["--mc" as string]: 3 }}>{t.lanes[1]}</span>
              {PATH.map((s) => {
                const f = monthIndex(s.from), end = s.to ? monthIndex(s.to) + 1 : MONTHS;
                const len = end - f;
                const short = len < 14;
                const expIndex = PATH.filter((x) => x.lane === 1).indexOf(s);
                const row = s.lane === 0 ? 2 : 3 + (expIndex % 2);
                const span = short ? Math.min(MONTHS - f, len + 13) : len;
                return (
                  <button key={s.id} type="button" className={`step ${short ? "short" : "long"}${s.to ? "" : " now"}`} aria-pressed={s.id === pathSel}
                    aria-label={`${s.label}, ${period(s)}`} onClick={() => setPathSel(s.id)} onFocus={() => setPathSel(s.id)}
                    onPointerEnter={(e) => { if (e.pointerType === "mouse") setPathSel(s.id); }}
                    style={{ gridColumn: `${f + 2} / span ${span}`, gridRow: row, ["--mc" as string]: s.lane + 2, ["--mr0" as string]: f + 2, ["--mr1" as string]: end + 2 }}>
                    <span className="dur" style={short ? { width: `calc(${(len / span) * 100}% )`, minWidth: "1.1rem" } : undefined} />
                    <span className="lbl">{s.label}</span>
                  </button>
                );
              })}
              <span className="today" aria-hidden="true" style={{ gridColumn: MONTHS + 1 }}><span>{t.today}</span></span>
            </div>
            <div className="path-detail" aria-live="polite">
              <div>
                <h2>{step.label}</h2>
                <p className="kind">{step.role[lang]}</p>
                <ul className="points">{step.points[lang].map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
              <div className="when">
                <p>{period(step)}</p>
                <p className="place">{step.place[lang]}</p>
                <p className="tech"><span>{t.techLabel}</span>{step.tech}</p>
              </div>
            </div>
          </section>

          {/* ---------- à propos ---------- */}
          <section className="view about" id="view-2" role="tabpanel" aria-labelledby="tab-2" hidden={tab !== 2}>
            <div>
              <p className="intro-txt">{t.about.intro} <span>{t.about.introMore}</span></p>
              <section>
                <h2>{t.about.interestsTitle}</h2>
                <div className="chips">{t.about.interests.map((x) => <span key={x} className="chip">{x}</span>)}</div>
              </section>
            </div>
            <div>
              <section>
                <h2>{t.about.nowTitle}</h2>
                <a className="now-card" href={`${GITHUB}/kairos/releases/latest`} target="_blank" rel="noopener noreferrer">
                  <span className="badge" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="10" cy="10" r="6.5" /><circle cx="10" cy="10" r="2.2" fill="currentColor" /></svg></span>
                  <span className="nc"><b>Kairos v1.1.3</b><span className="nc-sub">{t.about.nowLine(formatDate("2026-12-05", lang))}</span></span>
                </a>
              </section>
              <section>
                <h2>{t.about.stackTitle}</h2>
                <div className="chips">{STACK.map((s) => <span key={s.name} className="chip"><i style={{ background: s.color }} />{s.name}</span>)}</div>
              </section>
              <section>
                <h2>{t.about.githubTitle}</h2>
                <dl className="facts">
                  <dt>{t.about.contributions}</dt><dd>{t.about.contributionsValue}</dd>
                  <dt>{t.about.profile}</dt><dd><a href={GITHUB} target="_blank" rel="noopener noreferrer">github.com/IbrahimKo95</a></dd>
                </dl>
              </section>
            </div>
          </section>

          <footer className="foot">
            <div className="keys" id="keys-help" style={{ visibility: tab === 0 ? undefined : "hidden" }}>
              <span><kbd>↑</kbd><kbd>↓</kbd> {t.keys.browse}</span>
              <span><kbd>{t.keys.enter}</kbd> {t.keys.open}</span>
              <span><kbd>/</kbd> {t.keys.search}</span>
            </div>
            <span className="status" role="status">{status}</span>
          </footer>
        </main>
      </div>

      <dialog className="viewer" ref={viewerRef} aria-label={t.viewerLabel}
        onClick={(e) => { if (e.target === viewerRef.current) viewerRef.current?.close(); }}
        onKeyDown={(e) => { if (e.key === "ArrowRight") stepViewer(1); if (e.key === "ArrowLeft") stepViewer(-1); }}>
        {shown && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <figure><img src={shown.shots[viewerIndex]?.src} alt={shown.shots[viewerIndex]?.alt[lang]} /></figure>
            <div className="vbar">
              <span>{shown.label}, {shown.shots[viewerIndex]?.alt[lang]} ({t.of(viewerIndex + 1, shown.shots.length)})</span>
              <div>
                <button className="btn" type="button" onClick={() => stepViewer(-1)} aria-label={t.prev}>←</button>
                <button className="btn" type="button" onClick={() => stepViewer(1)} aria-label={t.next}>→</button>
                <button className="btn" type="button" onClick={() => viewerRef.current?.close()}>{t.close} <kbd>{t.keys.esc}</kbd></button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
