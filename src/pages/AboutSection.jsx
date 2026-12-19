"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const DEFAULT_PILLARS = [
  {
    id: "architecture",
    index: "01",
    label: "Architecture",
    headline: "Resilient Full-Stack Foundations",
    description:
      "Designing clean, type-safe APIs, scalable data models, and modular React/Next.js systems built to grow without friction.",
    highlights: ["Next.js App Router", "Type-Safe APIs", "Edge & Cloud Ready"],
  },
  {
    id: "motion",
    index: "02",
    label: "Motion & Craft",
    headline: "Editorial Interfaces That Breathe",
    description:
      "Choreographing purposeful GSAP timelines, tactile 3D micro-interactions, and high-contrast typography that make every scroll memorable.",
    highlights: ["GSAP ScrollTrigger", "3D Perspective UI", "60fps Micro-Motion"],
  },
  {
    id: "performance",
    index: "03",
    label: "Performance",
    headline: "Obsessive Speed & Polish",
    description:
      "Trimming layout shifts, optimizing render pipelines, and sweating every pixel so beauty never comes at the cost of latency.",
    highlights: ["Core Web Vitals", "Accessible Semantics", "Zero-Jank Renders"],
  },
];

const DEFAULT_STATS = [
  { value: 25, suffix: "+", label: "Projects Shipped" },
  { value: 3, suffix: "+", label: "Years Building" },
  { value: 99, suffix: "%", label: "Perf Obsession" },
];

const DEFAULT_STACK = [
  "Next.js",
  "React",
  "Node.js",
  "GSAP",
  "Tailwind CSS",
  "SQL",
  "MongoDB",
];

const DEFAULT_TIMELINE = [
  {
    period: "NOW",
    role: "Full-Stack & Motion Engineer",
    place: "India · Global Remote",
    summary:
      "Crafting high-impact web products that pair editorial design sensibility with production-grade engineering.",
  },
  {
    period: "FOCUS",
    role: "Interactive Web & Design Systems",
    place: "Code × Aesthetics",
    summary:
      "Building component architectures, GSAP-driven storytelling experiences, and responsive design systems.",
  },
  {
    period: "ETHOS",
    role: "Ship Fast, Polish Deeply",
    place: "End-to-End Ownership",
    summary:
      "From database schema and API latency to the final cubic-bezier easing curve on a button hover.",
  },
];

/**
 * AboutSection Component
 * Cream (#F7EFEB) & Obsidian Black (#08080a) split editorial section
 * with Crimson (#FF1E56) accents and GSAP ScrollTrigger animations.
 *
 * @param {Object} props
 * @param {string} [props.name="Priyanshu Belal"] - Developer display name
 * @param {string} [props.photoSrc="/priyanshu-photo.jpg"] - Portrait image source
 * @param {string} [props.fallbackPhotoSrc="/priyanshu-avatar.jpg"] - Fallback image source
 * @param {string} [props.resumeUrl="#contact"] - Resume download or contact link
 * @param {Array} [props.pillars] - Interactive craft/philosophy tabs
 * @param {Array} [props.stats] - Animated counter stats
 * @param {Array<string>} [props.stack] - Core technology pills
 * @param {Array} [props.timeline] - Journey/focus highlight cards
 */
export default function AboutSection({
  name = "Priyanshu Belal",
  photoSrc = "/priyanshu-photo.jpg",
  fallbackPhotoSrc = "/priyanshu-avatar.jpg",
  resumeUrl = "#contact",
  pillars = DEFAULT_PILLARS,
  stats = DEFAULT_STATS,
  stack = DEFAULT_STACK,
  timeline = DEFAULT_TIMELINE,
}) {
  const sectionRef = useRef(null);
  const portraitCardRef = useRef(null);
  const curtainRef = useRef(null);
  const counterRefs = useRef([]);
  const [activePillarId, setActivePillarId] = useState(pillars[0]?.id || "architecture");

  const activePillar =
    pillars.find((item) => item.id === activePillarId) || pillars[0];

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      stats.forEach((stat, idx) => {
        const el = counterRefs.current[idx];
        if (el) el.textContent = `${stat.value}${stat.suffix || ""}`;
      });
      return;
    }

    const ctx = gsap.context(() => {
      // 1. Staggered editorial reveal on the Cream panel
      gsap.from(".about-reveal-left", {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      // 2. Crimson curtain wipe unveiling the portrait
      if (curtainRef.current) {
        gsap.fromTo(
          curtainRef.current,
          { scaleY: 1 },
          {
            scaleY: 0,
            transformOrigin: "top center",
            duration: 1.05,
            ease: "power4.inOut",
            scrollTrigger: {
              trigger: portraitCardRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      }

      // 3. Obsidian panel cards & tech stack pop-in
      gsap.from(".about-reveal-right", {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: {
          trigger: portraitCardRef.current,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".about-stack-chip", {
        scale: 0.85,
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.045,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: ".about-stack-grid",
          start: "top 88%",
          once: true,
        },
      });

      // 4. Timeline milestone cards
      gsap.from(".about-timeline-card", {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-timeline-grid",
          start: "top 86%",
          once: true,
        },
      });

      // 5. Animated count-up stats
      stats.forEach((stat, idx) => {
        const el = counterRefs.current[idx];
        if (!el) return;
        const counter = { val: 0 };
        gsap.to(counter, {
          val: stat.value,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.val)}${stat.suffix || ""}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [stats]);

  const handlePortraitMove = (e) => {
    if (!portraitCardRef.current) return;
    const rect = portraitCardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -7;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 7;

    portraitCardRef.current.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handlePortraitLeave = () => {
    if (!portraitCardRef.current) return;
    portraitCardRef.current.style.transform =
      "perspective(1100px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full bg-[#08080a] text-white overflow-hidden select-none border-t border-white/10 pt-20"
    >
      {/* ================= TOP EDITORIAL METADATA STRIP ================= */}
      <div className="bg-[#08080a] border-b border-white/10 px-6 sm:px-12 lg:px-20 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-neutral-400">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#ff1e56] animate-pulse" />
            01 // ABOUT ME
          </span>
          <span className="hidden sm:inline text-neutral-500">
            CREAM · OBSIDIAN · CRIMSON EDITION
          </span>
          <span className="text-[#ff1e56] font-semibold">INDIA · REMOTE</span>
        </div>
      </div>

      {/* ================= SPLIT CONTRAST: CREAM LEFT + OBSIDIAN RIGHT ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* ---------- LEFT PANEL: WARM CREAM (#F7EFEB) EDITORIAL BIO ---------- */}
        <div className="lg:col-span-7 bg-[#F7EFEB] text-[#1A1315] px-6 sm:px-12 lg:px-16 xl:px-20 py-16 sm:py-20 lg:py-24 relative flex flex-col justify-between">
          {/* Subtle Crimson editorial corner accent */}
          <div className="absolute top-0 left-0 w-24 h-1.5 bg-linear-to-r from-[#ff1e56] to-[#c70039]" />

          <div>
            {/* Eyebrow Tag */}
            <div className="about-reveal-left inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#1A1315]/5 border border-[#1A1315]/12 text-[#1A1315] text-xs font-mono uppercase tracking-widest mb-8">
              <span className="w-2 h-2 rounded-full bg-[#ff1e56]" />
              About {name}
            </div>

            {/* Editorial Serif + Bold Sans Headline */}
            <h2 className="about-reveal-left text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.03] text-[#141013] mb-7">
              Engineering interfaces <br />
              that feel{" "}
              <span className="font-serif italic font-medium text-[#ff1e56] relative inline-block">
                alive.
                <span className="absolute -bottom-1 left-0 w-full h-0.75 bg-[#ff1e56]/40 rounded-full" />
              </span>
            </h2>

            {/* Bio Narrative */}
            <div className="about-reveal-left space-y-4 text-base sm:text-lg text-[#4A3B40] leading-relaxed max-w-2xl mb-10">
              <p>
                I&apos;m <strong className="text-[#141013] font-bold">{name}</strong>, a
                full-stack developer obsessed with the sweet spot where{" "}
                <span className="text-[#c70039] font-semibold">
                  clean systems engineering
                </span>{" "}
                meets{" "}
                <span className="text-[#141013] font-semibold">
                  cinematic web motion
                </span>
                .
              </p>
              <p>
                Whether architecting responsive React &amp; Next.js applications,
                sculpting GSAP scroll choreography, or wiring reliable backend APIs, I
                build digital products that load fast, feel tactile, and leave a lasting
                impression.
              </p>
            </div>

            {/* Interactive Craft Pillars (Cream Cards with Crimson Active State) */}
            <div className="mb-10 about-reveal-left">
              <div className="flex flex-wrap gap-2 mb-4" role="tablist" aria-label="Engineering pillars">
                {pillars.map((pillar) => {
                  const isActive = pillar.id === activePillar?.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActivePillarId(pillar.id)}
                      className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 border ${
                        isActive
                          ? "bg-[#141013] text-[#F7EFEB] border-[#141013] shadow-[0_6px_18px_rgba(20,16,19,0.2)]"
                          : "bg-white/60 text-[#5E4D53] border-[#1A1315]/12 hover:border-[#ff1e56]/50 hover:text-[#141013]"
                      }`}
                    >
                      <span className={isActive ? "text-[#ff1e56] mr-1.5" : "mr-1.5 opacity-60"}>
                        {pillar.index}
                      </span>
                      {pillar.label}
                    </button>
                  );
                })}
              </div>

              {activePillar && (
                <div className="rounded-2xl bg-white/75 backdrop-blur-sm border border-[#1A1315]/10 p-6 shadow-[0_14px_34px_rgba(26,19,21,0.06)] transition-all duration-300">
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <h3 className="text-lg sm:text-xl font-extrabold text-[#141013] tracking-tight">
                      {activePillar.headline}
                    </h3>
                    <span className="text-xs font-mono font-bold text-[#ff1e56]">
                      //{activePillar.index}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-[#5E4D53] leading-relaxed mb-4">
                    {activePillar.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activePillar.highlights.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1 rounded-full bg-[#F7EFEB] border border-[#ff1e56]/25 text-[#c70039] text-xs font-mono font-semibold"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* CTAs Row */}
          <div className="flex flex-wrap items-center gap-4 pt-2 about-reveal-left">
            <a
              href={resumeUrl}
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-linear-to-r from-[#ff1e56] via-[#e01449] to-[#c70039] text-white font-bold text-sm tracking-wide shadow-[0_10px_24px_-6px_rgba(255,30,86,0.55)] hover:shadow-[0_14px_30px_-4px_rgba(255,30,86,0.75)] hover:scale-[1.03] active:scale-95 transition-all"
            >
              <span>Download Resume</span>
              <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#1A1315]/25 text-[#141013] font-semibold text-sm hover:bg-[#141013] hover:text-[#F7EFEB] transition-all"
            >
              <span>Start a Conversation</span>
              <span>→</span>
            </a>
          </div>
        </div>

        {/* ---------- RIGHT PANEL: OBSIDIAN (#08080a) PORTRAIT & ARSENAL ---------- */}
        <div className="lg:col-span-5 bg-[#08080a] text-white px-6 sm:px-10 lg:px-12 py-16 sm:py-20 lg:py-24 relative flex flex-col justify-between gap-8 border-t lg:border-t-0 lg:border-l border-white/10">
          {/* Ambient Crimson Glow */}
          <div className="absolute -top-10 -right-10 w-72 h-72 rounded-full bg-[#ff1e56]/15 blur-[110px] pointer-events-none" />
          <div className="absolute bottom-10 left-0 w-56 h-56 rounded-full bg-[#c70039]/12 blur-[100px] pointer-events-none" />

          {/* Portrait Frame with 3D Tilt & Crimson Curtain Wipe */}
          <div
            ref={portraitCardRef}
            onMouseMove={handlePortraitMove}
            onMouseLeave={handlePortraitLeave}
            className="relative mx-auto w-full max-w-95 rounded-3xl p-3 bg-linear-to-b from-white/10 to-white/2 border border-white/15 shadow-[0_25px_60px_rgba(0,0,0,0.75)] transition-transform duration-300 ease-out"
          >
            {/* Corner Crimson Marks */}
            <span className="absolute -top-1.5 -left-1.5 w-5 h-5 border-t-2 border-l-2 border-[#ff1e56] rounded-tl-md pointer-events-none" />
            <span className="absolute -bottom-1.5 -right-1.5 w-5 h-5 border-b-2 border-r-2 border-[#ff1e56] rounded-br-md pointer-events-none" />

            <div className="relative aspect-[4/4.6] w-full rounded-2xl overflow-hidden bg-[#121216]">
              {/* Crimson GSAP Curtain Reveal */}
              <div
                ref={curtainRef}
                className="absolute inset-0 z-20 bg-linear-to-b from-[#ff1e56] to-[#9b002c] pointer-events-none"
              />

              <img
                src="/avatarImage.jpg"
                alt={`${name} portrait`}
                className="w-full h-full object-cover object-top scale-[1.01] hover:scale-105 transition-transform duration-700"
                onError={(e) => {
                  if (e.currentTarget.src.endsWith(fallbackPhotoSrc)) return;
                  e.currentTarget.src = fallbackPhotoSrc;
                }}
              />

              {/* Subtle Obsidian Vignette */}
              <div className="absolute inset-0 bg-linear-to-t from-[#08080a] via-transparent to-transparent opacity-80 pointer-events-none" />

              {/* Floating Identity Pill on Portrait */}
              <div className="absolute bottom-4 inset-x-4 z-10 flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-[#08080a]/80 backdrop-blur-md border border-white/15">
                <div>
                  <div className="text-xs font-bold tracking-tight text-white">
                    {name}
                  </div>
                  <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider">
                    Full-Stack · Motion UI
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  OPEN
                </span>
              </div>
            </div>
          </div>

          {/* Animated Count-Up Metrics */}
          <div className="relative z-10 grid grid-cols-3 gap-3 about-reveal-right">
            {stats.map((stat, idx) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-white/4 border border-white/10 hover:border-[#ff1e56]/45 p-4 text-center transition-colors"
              >
                <div
                  ref={(el) => {
                    counterRefs.current[idx] = el;
                  }}
                  className="text-2xl sm:text-3xl font-black tracking-tight text-[#F7EFEB]"
                >
                  0{stat.suffix || ""}
                </div>
                <div className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-neutral-400 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Core Arsenal Tech Stack */}
          <div className="relative z-10 about-reveal-right">
            <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-neutral-400 mb-3">
              <span>Core Tech Arsenal</span>
              <span className="text-[#ff1e56]">● Stack</span>
            </div>
            <div className="flex flex-wrap gap-2 about-stack-grid">
              {stack.map((tech) => (
                <span
                  key={tech}
                  className="about-stack-chip px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-neutral-200 hover:border-[#ff1e56] hover:bg-[#ff1e56]/15 hover:text-white transition-all cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ================= BOTTOM OBSIDIAN JOURNEY STRIP ================= */}
      <div className="bg-[#08080a] border-t border-white/10 px-6 sm:px-12 lg:px-20 py-14 relative z-10">
        <div className="grid grid-cols-1 gap-5 mx-auto max-w-7xl about-timeline-grid md:grid-cols-3">
          {timeline.map((item) => (
            <div
              key={item.period}
              className="about-timeline-card group rounded-2xl bg-[#0e0e12] border border-white/10 hover:border-[#ff1e56]/50 p-6 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-0 group-hover:w-full h-0.5 bg-linear-to-r from-[#ff1e56] to-[#F7EFEB] transition-all duration-500" />
              <div className="flex items-center justify-between mb-3">
                <span className="px-2.5 py-0.5 rounded bg-[#ff1e56]/15 border border-[#ff1e56]/30 text-[#ff1e56] text-[10px] font-mono font-bold tracking-widest uppercase">
                  {item.period}
                </span>
                <span className="text-[11px] font-mono text-neutral-500">
                  {item.place}
                </span>
              </div>
              <h3 className="text-lg font-bold text-[#F7EFEB] mb-2">
                {item.role}
              </h3>
              <p className="text-sm leading-relaxed text-neutral-400">
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ================= CRIMSON & CREAM INFINITE MARQUEE ================= */}
      <div className="bg-[#F7EFEB] text-[#141013] border-y border-[#1A1315]/15 py-3.5 overflow-hidden">
        <div className="about-marquee-track flex items-center gap-8 whitespace-nowrap font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.22em]">
          {Array.from({ length: 2 }).map((_, loopIdx) => (
            <div key={loopIdx} className="flex items-center gap-8 shrink-0">
              <span>Full-Stack Architecture</span>
              <span className="text-[#ff1e56]">✦</span>
              <span>AI Agents</span>
              <span className="text-[#ff1e56]">✦</span>
              <span>High-Craft Digital Products</span>
              <span className="text-[#ff1e56]">✦</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes aboutMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .about-marquee-track {
          width: max-content;
          animation: aboutMarquee 24s linear infinite;
        }
        .about-marquee-track:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .about-marquee-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
