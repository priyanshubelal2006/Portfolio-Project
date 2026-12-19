import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

// Swap these with your real projects (add `image: "/shots/project.webp"` for screenshots)
const PROJECTS = [
  {
    id: "01",
    title: "Obsidian Audio",
    category: "interactive",
    year: "2026",
    role: "Design & Frontend",
    impact: "+64% dwell time",
    tags: ["React", "GSAP", "Web Audio"],
    summary:
      "Spatial audio product launch site with reactive waveform shaders and scroll-linked hardware breakdowns.",
    gradient:
      "radial-gradient(circle at 30% 30%, #ff1e4d, #6b061d 52%, #0c070a 100%)",
    live: "https://example.com",
    code: "https://github.com",
    image: "",
  },
  {
    id: "02",
    title: "Vanguard Pay",
    category: "web",
    year: "2026",
    role: "Full-Stack UI",
    impact: "99 Lighthouse",
    tags: ["Next.js", "TypeScript", "Motion"],
    summary:
      "High-speed fintech dashboard engineered for real-time transaction feeds with tactile micro-interactions.",
    gradient:
      "linear-gradient(135deg, #1b050b 0%, #b31234 55%, #2b0912 100%)",
    live: "https://example.com",
    code: "https://github.com",
    image: "",
  },
  {
    id: "03",
    title: "Kinetix Reel",
    category: "motion",
    year: "2025",
    role: "Creative Direction",
    impact: "Awwwards Nominee",
    tags: ["Three.js", "GLSL", "Canvas"],
    summary:
      "Kinetic showreel experience blending masked typography, frame-scrubbed sequences, and crimson lighting.",
    gradient:
      "radial-gradient(circle at 75% 25%, #ff335c, #4d0415 60%, #090609 100%)",
    live: "https://example.com",
    code: "https://github.com",
    image: "",
  },
  {
    id: "04",
    title: "Noir Commerce",
    category: "web",
    year: "2025",
    role: "Frontend Engineer",
    impact: "+38% conversion",
    tags: ["Next.js", "Tailwind", "Stripe"],
    summary:
      "Editorial streetwear storefront featuring instant route transitions, magnetic cart actions, and crisp lookbooks.",
    gradient:
      "linear-gradient(145deg, #2d0610 0%, #dc143c 48%, #0d090b 100%)",
    live: "https://example.com",
    code: "https://github.com",
    image: "",
  },
  {
    id: "05",
    title: "Pulse Synth",
    category: "interactive",
    year: "2024",
    role: "UI & Shader Dev",
    impact: "18K visits / wk",
    tags: ["WebGL", "Canvas", "DSP"],
    summary:
      "Browser-based analog synthesizer with glowing crimson dials, live oscilloscope, and preset sharing.",
    gradient:
      "radial-gradient(circle at 50% 80%, #ff214d, #7a0822 48%, #090609 100%)",
    live: "https://example.com",
    code: "https://github.com",
    image: "",
  },
  {
    id: "06",
    title: "MonoType Studio",
    category: "motion",
    year: "2024",
    role: "Motion System",
    impact: "12 reusable kits",
    tags: ["CSS", "SVG", "Framer"],
    summary:
      "Variable-font playground celebrating kinetic poster design, custom easing curves, and dark-mode contrast.",
    gradient:
      "linear-gradient(160deg, #0b0709 0%, #8f0e2a 55%, #ff214d 100%)",
    live: "https://example.com",
    code: "https://github.com",
    image: "",
  },
];

const FILTERS = ["all", "web", "interactive", "motion"];

const GRAIN_SVG =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

const getVisualBg = (project) =>
  project.image
    ? `linear-gradient(rgba(7,6,8,0.22), rgba(7,6,8,0.55)), url('${project.image}')`
    : project.gradient;

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeView, setActiveView] = useState("index");
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [hoveredProject, setHoveredProject] = useState(null);
  const [scrollScale, setScrollScale] = useState(0);
  const [visibleIds, setVisibleIds] = useState(() => new Set());

  const filterBarRef = useRef(null);
  const pillRef = useRef(null);
  const btnRefs = useRef({});
  const previewRef = useRef(null);
  const itemRefs = useRef([]);
  const magneticRef = useRef(null);

  // Refs for 60fps cursor tracking without triggering React re-renders
  const mousePos = useRef({ x: -500, y: -500 });
  const curPos = useRef({ x: -500, y: -500 });
  const prevX = useRef(-500);

  const [heroReady, setHeroReady] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setHeroReady(true));
    return () => cancelAnimationFrame(raf);
  }, []);
  const filteredProjects = useMemo(
    () =>
      activeFilter === "all"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === activeFilter),
    [activeFilter]
  );

  const activeProject = selectedIndex !== null ? PROJECTS[selectedIndex] : null;

  /* 1. Sliding crimson filter pill */
  const updatePill = () => {
    const pill = pillRef.current;
    const activeBtn = btnRefs.current[activeFilter];
    if (!pill || !activeBtn) return;
    pill.style.width = `${activeBtn.offsetWidth}px`;
    pill.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
  };

  useLayoutEffect(() => {
    updatePill();
    const raf = requestAnimationFrame(updatePill);
    window.addEventListener("resize", updatePill);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", updatePill);
    };
  }, [activeFilter]);

  /* 2. Top scroll-progress hairline */
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setScrollScale(h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* 3. Scroll-reveal observer (replays on filter / view switch) */
  useEffect(() => {
    setVisibleIds(new Set());

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.dataset.id;
            if (id) {
              setVisibleIds((prev) => {
                if (prev.has(id)) return prev;
                const next = new Set(prev);
                next.add(id);
                return next;
              });
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    const raf = requestAnimationFrame(() => {
      itemRefs.current.forEach((el) => {
        if (el) observer.observe(el);
      });
    });

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [activeFilter, activeView]);

  /* 4. Spring-smoothed floating cursor preview (Index view) */
  useEffect(() => {
    let rafId;
    const onMouseMove = (e) => {
      mousePos.current = { x: e.clientX + 26, y: e.clientY - 110 };
    };

    const animate = () => {
      curPos.current.x += (mousePos.current.x - curPos.current.x) * 0.14;
      curPos.current.y += (mousePos.current.y - curPos.current.y) * 0.14;
      const vx = Math.max(-10, Math.min(10, (curPos.current.x - prevX.current) * 0.45));
      prevX.current = curPos.current.x;

      if (previewRef.current) {
        previewRef.current.style.transform = `translate3d(${curPos.current.x}px, ${curPos.current.y}px, 0) rotate(${vx}deg)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMouseMove);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  /* 5. Drawer keyboard shortcuts & body scroll lock */
  useEffect(() => {
    if (selectedIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowLeft") {
        setSelectedIndex((idx) => (idx - 1 + PROJECTS.length) % PROJECTS.length);
      }
      if (e.key === "ArrowRight") {
        setSelectedIndex((idx) => (idx + 1) % PROJECTS.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex]);

  /* 3D card tilt + cursor spotlight (Grid view) */
  const handleCardMove = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y - rect.height / 2) / rect.height) * -7;
    const ry = ((x - rect.width / 2) / rect.width) * 7;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  };

  const handleCardLeave = (e) => {
    e.currentTarget.style.transform = "";
  };

  /* Magnetic CTA button */
  const handleMagneticMove = (e) => {
    const el = magneticRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
    const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
    el.style.transform = `translate(${dx}px, ${dy}px)`;
  };

  const handleMagneticLeave = () => {
    if (magneticRef.current) magneticRef.current.style.transform = "";
  };

  const openProjectById = (id) => {
    const idx = PROJECTS.findIndex((p) => p.id === id);
    if (idx !== -1) setSelectedIndex(idx);
  };

  itemRefs.current = [];

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#070608] font-['Space_Grotesk',system-ui,sans-serif] text-[#f4eff0] antialiased">
      {/* Top Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 z-120 h-0.5 w-full origin-left bg-linear-to-r from-[#dc143c] to-[#ff214d] shadow-[0_0_12px_rgba(255,33,77,0.75)]"
        style={{ transform: `scaleX(${scrollScale})` }}
      />

      {/* Ambient Crimson Glow */}
      <div
        className="pointer-events-none fixed inset-[-20vmax] z-0 blur-xl"
        style={{
          background:
            "radial-gradient(circle at 82% 14%, rgba(220,20,60,0.18), transparent 36%), radial-gradient(circle at 12% 86%, rgba(160,12,42,0.14), transparent 40%)",
        }}
      />

      {/* Subtle Film Grain */}
      <div
        className="pointer-events-none fixed inset-0 z-50 opacity-[0.045]"
        style={{ backgroundImage: GRAIN_SVG }}
      />

      <main className="relative z-2 mx-auto max-w-360 px-[clamp(1.25rem,4vw,3.5rem)] pt-[clamp(3rem,7vw,6.5rem)] pb-16">
        {/* Hero */}
        {/* Hero */}
        <section className="border-b border-[#f4eff0]/11 pb-[clamp(2.5rem,5vw,4.5rem)]">
          <p
            className={`mb-6 flex items-center gap-3 font-['JetBrains_Mono',monospace] text-xs uppercase tracking-[0.16em] text-[#ff214d] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${heroReady ? "translate-y-0 opacity-100" : "translate-y-3.5 opacity-0"
              }`}
          >
            <span className="h-px w-7 bg-[#ff214d]" />
            Archive &nbsp;/&nbsp; 2023 – 2026
          </p>

          <h1 className="font-['Syne',sans-serif] text-[clamp(3.2rem,11vw,9.6rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.04em]">
            <span className="block overflow-hidden">
              <span
                className={`block transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${heroReady ? "translate-y-0" : "translate-y-[112%]"
                  }`}
              >
                Selected
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                className={`block text-transparent transition-transform delay-150 duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${heroReady ? "translate-y-0" : "translate-y-[112%]"
                  }`}
                style={{ WebkitTextStroke: "1.5px rgba(244,239,240,0.85)" }}
              >
                Work
                <span className="text-[#ff214d]" style={{ WebkitTextStroke: 0 }}>
                  .
                </span>
              </span>
            </span>
          </h1>

          <div
            className={`mt-[clamp(2rem,4vw,3.25rem)] flex flex-wrap items-end justify-between gap-8 transition-all delay-300 duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${heroReady ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
          >
            <p className="max-w-[48ch] text-[clamp(0.98rem,1.35vw,1.12rem)] leading-[1.65] text-[#8c8286]">
              Interactive web experiences, motion-driven interfaces, and high-contrast
              digital products built with obsession for timing, craft, and performance.
            </p>

            <div className="flex gap-[clamp(1.5rem,3.5vw,3rem)] font-['JetBrains_Mono',monospace]">
              <div>
                <strong className="block font-['Syne',sans-serif] text-[clamp(1.5rem,2.5vw,2.1rem)] tracking-[-0.02em] text-[#f4eff0]">
                  {String(filteredProjects.length).padStart(2, "0")}
                </strong>
                <span className="text-[0.7rem] uppercase tracking-[0.12em] text-[#8c8286]">
                  Projects
                </span>
              </div>
              <div>
                <strong className="block font-['Syne',sans-serif] text-[clamp(1.5rem,2.5vw,2.1rem)] tracking-[-0.02em] text-[#f4eff0]">
                  60fps
                </strong>
                <span className="text-[0.7rem] uppercase tracking-[0.12em] text-[#8c8286]">
                  Motion
                </span>
              </div>
              <div>
                <strong className="block font-['Syne',sans-serif] text-[clamp(1.5rem,2.5vw,2.1rem)] tracking-[-0.02em] text-[#f4eff0]">
                  04
                </strong>
                <span className="text-[0.7rem] uppercase tracking-[0.12em] text-[#8c8286]">
                  Disciplines
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Controls */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#f4eff0]/11 bg-linear-to-b from-[#070608]/95 to-[#070608]/80 py-4 backdrop-blur-md md:sticky md:top-0 md:z-40">
          <div
            ref={filterBarRef}
            className="relative inline-flex flex-wrap gap-1 rounded-full border border-[#f4eff0]/11 bg-white/3 p-1"
          >
            <div
              ref={pillRef}
              className="pointer-events-none absolute top-1 bottom-1 left-0 z-0 rounded-full bg-[#dc143c] shadow-[0_0_22px_rgba(220,20,60,0.5)] transition-[transform,width] duration-450 ease-[cubic-bezier(0.16,1,0.3,1)]"
            />
            {FILTERS.map((filter) => (
              <button
                key={filter}
                ref={(el) => (btnRefs.current[filter] = el)}
                type="button"
                onClick={() => {
                  setHoveredProject(null);
                  setActiveFilter(filter);
                }}
                className={`relative z-10 cursor-pointer rounded-full px-4 py-2 font-['JetBrains_Mono',monospace] text-[0.72rem] uppercase tracking-widest transition-colors duration-300 ${activeFilter === filter
                    ? "text-[#f4eff0]"
                    : "text-[#8c8286] hover:text-[#f4eff0]"
                  }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="inline-flex items-center gap-1 rounded-full border border-[#f4eff0]/11 bg-white/3 p-1">
            {["index", "grid"].map((view) => (
              <button
                key={view}
                type="button"
                onClick={() => {
                  setHoveredProject(null);
                  setActiveView(view);
                }}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 font-['JetBrains_Mono',monospace] text-[0.7rem] uppercase tracking-widest transition-colors duration-300 ${activeView === view
                    ? "bg-[#f4eff0]/12 text-[#f4eff0]"
                    : "text-[#8c8286] hover:text-[#f4eff0]"
                  }`}
              >
                {view}
              </button>
            ))}
          </div>
        </div>

        {/* Projects */}
        <section>
          {activeView === "index" ? (
            <div className="flex flex-col">
              {filteredProjects.map((p, i) => {
                const isVisible = visibleIds.has(p.id);
                return (
                  <article
                    key={`${activeFilter}-idx-${p.id}`}
                    data-id={p.id}
                    ref={(el) => (itemRefs.current[i] = el)}
                    style={{ transitionDelay: isVisible ? "0ms" : `${i * 55}ms` }}
                    onClick={() => openProjectById(p.id)}
                    onMouseEnter={() => setHoveredProject(p)}
                    onMouseLeave={() => setHoveredProject(null)}
                    className={`group relative grid cursor-pointer grid-cols-[44px_1fr_auto] items-center gap-6 overflow-hidden border-b border-[#f4eff0]/11 px-4 py-[clamp(1.5rem,3vw,2.35rem)] transition-[opacity,transform,border-color] duration-650 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#dc143c]/55 lg:grid-cols-[70px_1.6fr_1fr_auto] ${isVisible
                        ? "translate-y-0 opacity-100"
                        : "translate-y-6 opacity-0"
                      }`}
                  >
                    {/* Sliding crimson curtain */}
                    <div className="pointer-events-none absolute inset-0 z-0 origin-left scale-x-0 bg-linear-to-r from-[#dc143c]/18 via-[#dc143c]/4 to-transparent transition-transform duration-550 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />

                    <span className="relative z-10 font-['JetBrains_Mono',monospace] text-[0.8rem] text-[#8c8286] transition-colors duration-300 group-hover:text-[#ff214d]">
                      {p.id}
                    </span>

                    <h2 className="relative z-10 font-['Syne',sans-serif] text-[clamp(1.45rem,3vw,2.6rem)] font-bold tracking-tight transition-[transform,color] duration-450 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3 group-hover:text-white">
                      {p.title}
                    </h2>

                    <div className="relative z-10 flex-wrap hidden gap-2 lg:flex">
                      {p.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#f4eff0]/11 px-2.5 py-1 font-['JetBrains_Mono',monospace] text-[0.68rem] uppercase tracking-[0.08em] text-[#8c8286] transition-colors duration-300 group-hover:border-[#dc143c]/45 group-hover:text-[#f4eff0]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="relative z-10 flex items-center gap-6 font-['JetBrains_Mono',monospace] text-[0.78rem] text-[#8c8286]">
                      <span>{p.year}</span>
                      <span className="grid h-10.5 w-10.5 place-items-center rounded-full border border-[#f4eff0]/11 text-[1.1rem] transition-[transform,background-color,border-color,color] duration-450 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-45 group-hover:scale-[1.06] group-hover:border-[#dc143c] group-hover:bg-[#dc143c] group-hover:text-white">
                        →
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-[clamp(1.25rem,2.5vw,2rem)] md:grid-cols-2">
              {filteredProjects.map((p, i) => {
                const isVisible = visibleIds.has(p.id);
                return (
                  <article
                    key={`${activeFilter}-grd-${p.id}`}
                    data-id={p.id}
                    ref={(el) => (itemRefs.current[i] = el)}
                    style={{
                      transitionDelay: isVisible ? "0ms" : `${i * 65}ms`,
                      transformStyle: "preserve-3d",
                    }}
                    onClick={() => openProjectById(p.id)}
                    onMouseMove={handleCardMove}
                    onMouseLeave={handleCardLeave}
                    className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-[18px] border border-[#f4eff0]/11 bg-[#120f14] p-5 transition-[opacity,transform,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#dc143c]/55 ${isVisible
                        ? "translate-y-0 opacity-100"
                        : "translate-y-7 opacity-0"
                      }`}
                  >
                    {/* Cursor-tracking crimson spotlight */}
                    <div
                      className="absolute inset-0 z-0 transition-opacity duration-300 opacity-0 pointer-events-none group-hover:opacity-100"
                      style={{
                        background:
                          "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(220,20,60,0.22), transparent 60%)",
                      }}
                    />

                    <div className="relative z-10 mb-5 overflow-hidden border aspect-16/10 rounded-xl border-white/6">
                      <div
                        className="grid h-full w-full place-items-center bg-cover bg-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                        style={{ backgroundImage: getVisualBg(p) }}
                      >
                        {!p.image && (
                          <span className="font-['Syne',sans-serif] text-[clamp(2rem,3.8vw,3.2rem)] font-extrabold tracking-[-0.04em] text-white/90 drop-shadow-[0_12px_40px_rgba(0,0,0,0.5)]">
                            {p.id}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="relative z-10 mb-2 flex items-center justify-between font-['JetBrains_Mono',monospace] text-[0.72rem] text-[#8c8286]">
                      <span>
                        {p.category.toUpperCase()} — {p.id}
                      </span>
                      <span>{p.year}</span>
                    </div>

                    <h2 className="relative z-10 mb-2 font-['Syne',sans-serif] text-[clamp(1.3rem,2vw,1.75rem)] font-bold">
                      {p.title}
                    </h2>

                    <p className="relative z-10 mb-4 text-[0.92rem] leading-[1.55] text-[#8c8286]">
                      {p.summary}
                    </p>

                    <div className="relative z-10 flex flex-wrap gap-2 mt-auto">
                      {p.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#f4eff0]/11 px-2.5 py-1 font-['JetBrains_Mono',monospace] text-[0.68rem] uppercase tracking-[0.08em] text-[#8c8286]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Infinite Marquee */}
        <div
          aria-hidden="true"
          className="my-[clamp(4rem,8vw,6.5rem)] flex select-none overflow-hidden border-y border-[#f4eff0]/11 py-4"
        >
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className="flex shrink-0 items-center gap-10 pr-10 font-['Syne',sans-serif] text-[clamp(1.1rem,2vw,1.65rem)] font-bold uppercase tracking-[0.06em] text-[#8c8286] animate-[wpMarquee_24s_linear_infinite]"
            >
              <span>Creative Engineering</span>
              <span className="text-[#ff214d]">✦</span>
              <span>Crimson Aesthetics</span>
              <span className="text-[#ff214d]">✦</span>
              <span>Micro-Interactions</span>
              <span className="text-[#ff214d]">✦</span>
              <span>WebGL &amp; Motion</span>
              <span className="text-[#ff214d]">✦</span>
            </div>
          ))}
        </div>

        {/* Closing CTA */}
        <section
          id="contact"
          className="flex flex-wrap items-center justify-between gap-8 rounded-3xl border border-[#dc143c]/35 bg-[#0f0d11] p-[clamp(2.5rem,5vw,4rem)]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 85% 50%, rgba(220,20,60,0.25), transparent 55%)",
          }}
        >
          <h2 className="font-['Syne',sans-serif] text-[clamp(1.8rem,4vw,3.2rem)] leading-[1.05] tracking-[-0.03em]">
            Have an ambitious idea?
            <br />
            Let&apos;s make it unforgettable.
          </h2>
          <a
            ref={magneticRef}
            href="mailto:hello@yourdomain.com"
            onMouseMove={handleMagneticMove}
            onMouseLeave={handleMagneticLeave}
            className="inline-flex items-center gap-3 rounded-full bg-[#dc143c] px-8 py-4 font-['JetBrains_Mono',monospace] text-[0.8rem] uppercase tracking-[0.12em] text-white shadow-[0_12px_36px_rgba(220,20,60,0.45)] transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#ff214d]"
          >
            <span>Start a Project</span>
            <span>→</span>
          </a>
        </section>
      </main>

      {/* Floating Cursor Preview (Desktop Index View) */}
      <div
        ref={previewRef}
        className={`pointer-events-none fixed top-0 left-0 z-60 hidden h-55 w-85 overflow-hidden rounded-[14px] border border-[#ff214d]/45 shadow-[0_28px_70px_rgba(0,0,0,0.75),0_0_40px_rgba(220,20,60,0.25)] transition-opacity duration-300 lg:block ${activeView === "index" && hoveredProject ? "opacity-100" : "opacity-0"
          }`}
      >
        {hoveredProject && (
          <div
            className="flex flex-col justify-between w-full h-full p-5 bg-center bg-cover"
            style={{ backgroundImage: getVisualBg(hoveredProject) }}
          >
            <span className="w-fit rounded-full bg-[#070608]/45 px-2.5 py-1 font-['JetBrains_Mono',monospace] text-[0.65rem] uppercase tracking-[0.14em] text-white/85 backdrop-blur-md">
              {hoveredProject.category} · {hoveredProject.year}
            </span>
            <span className="font-['Syne',sans-serif] text-[1.45rem] font-extrabold tracking-[-0.02em] drop-shadow-[0_6px_24px_rgba(0,0,0,0.7)]">
              {hoveredProject.title}
            </span>
          </div>
        )}
      </div>

      {/* Case-Study Drawer Backdrop */}
      <div
        onClick={() => setSelectedIndex(null)}
        className={`fixed inset-0 z-100 bg-[#040305]/75 backdrop-blur-sm transition-opacity duration-300 ${activeProject
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
          }`}
      />

      {/* Case-Study Drawer */}
      <aside
        aria-hidden={!activeProject}
        className={`fixed top-0 right-0 bottom-0 z-110 flex w-full max-w-180 flex-col gap-7 overflow-y-auto border-l border-[#dc143c]/40 bg-[#0c0a0e] p-[clamp(1.5rem,4vw,3rem)] transition-transform duration-550 ease-[cubic-bezier(0.16,1,0.3,1)] ${activeProject ? "translate-x-0" : "translate-x-[102%]"
          }`}
      >
        {activeProject && (
          <>
            <div className="flex items-center justify-between font-['JetBrains_Mono',monospace] text-xs uppercase tracking-[0.14em] text-[#ff214d]">
              <span>CASE STUDY — {activeProject.id}</span>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setSelectedIndex(null)}
                className="h-10 w-10 cursor-pointer rounded-full border border-[#f4eff0]/11 text-xl text-[#f4eff0] transition-[transform,background-color,border-color] duration-300 hover:rotate-90 hover:border-[#dc143c] hover:bg-[#dc143c]"
              >
                ×
              </button>
            </div>

            <div
              className="grid aspect-video place-items-center rounded-2xl border border-[#f4eff0]/11 bg-cover bg-center"
              style={{ backgroundImage: getVisualBg(activeProject) }}
            >
              {!activeProject.image && (
                <span className="font-['Syne',sans-serif] text-[clamp(2rem,3.8vw,3.2rem)] font-extrabold tracking-[-0.04em] text-white/90 drop-shadow-[0_12px_40px_rgba(0,0,0,0.5)]">
                  {activeProject.id}
                </span>
              )}
            </div>

            <h2 className="font-['Syne',sans-serif] text-[clamp(2rem,4vw,3rem)] leading-none tracking-[-0.03em]">
              {activeProject.title}
            </h2>

            <p className="text-base leading-[1.7] text-[#c8bfc2]">
              {activeProject.summary}
            </p>

            <div className="grid grid-cols-2 gap-4 border-y border-[#f4eff0]/11 py-5 sm:grid-cols-3">
              <div>
                <span className="mb-1 block font-['JetBrains_Mono',monospace] text-[0.65rem] uppercase tracking-[0.12em] text-[#8c8286]">
                  Role
                </span>
                <strong className="text-[0.95rem]">{activeProject.role}</strong>
              </div>
              <div>
                <span className="mb-1 block font-['JetBrains_Mono',monospace] text-[0.65rem] uppercase tracking-[0.12em] text-[#8c8286]">
                  Year
                </span>
                <strong className="text-[0.95rem]">{activeProject.year}</strong>
              </div>
              <div>
                <span className="mb-1 block font-['JetBrains_Mono',monospace] text-[0.65rem] uppercase tracking-[0.12em] text-[#8c8286]">
                  Impact
                </span>
                <strong className="text-[0.95rem]">{activeProject.impact}</strong>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {activeProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#f4eff0]/11 px-2.5 py-1 font-['JetBrains_Mono',monospace] text-[0.68rem] uppercase tracking-[0.08em] text-[#8c8286]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={activeProject.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#dc143c] px-7 py-3.5 font-['JetBrains_Mono',monospace] text-xs uppercase tracking-[0.12em] text-white shadow-[0_12px_36px_rgba(220,20,60,0.45)] transition-colors hover:bg-[#ff214d]"
              >
                Live Site ↗
              </a>
              <a
                href={activeProject.code}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#f4eff0]/11 px-6 py-3.5 font-['JetBrains_Mono',monospace] text-xs uppercase tracking-widest transition-colors hover:border-[#ff214d] hover:bg-[#dc143c]/16"
              >
                Source Code
              </a>
            </div>

            <div className="mt-auto flex justify-between border-t border-[#f4eff0]/11 pt-5 font-['JetBrains_Mono',monospace] text-xs uppercase tracking-widest">
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex(
                    (idx) => (idx - 1 + PROJECTS.length) % PROJECTS.length
                  )
                }
                className="cursor-pointer text-[#8c8286] transition-colors hover:text-[#ff214d]"
              >
                ← Previous
              </button>
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((idx) => (idx + 1) % PROJECTS.length)
                }
                className="cursor-pointer text-[#8c8286] transition-colors hover:text-[#ff214d]"
              >
                Next →
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}