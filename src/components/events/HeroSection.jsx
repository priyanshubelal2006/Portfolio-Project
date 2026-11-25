import React, { useState, useRef } from "react";
import { TypingAnimation } from "../ui/typing-animation";
import { AuroraText } from "../ui/aurora-text";
import { AnimatedGradientText } from "../ui/animated-gradient-text";
import { Link } from "react-router";
import { ShimmerButton } from "../ui/shimmer-button";
import { Pointer } from "../ui/pointer";

export const HeroSection = ({
    avatarSrc = "/avatarImage.jpg",
}) => {
    const [isFlipped, setIsFlipped] = useState(false);
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;

        const rect = cardRef.current.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;

        cardRef.current.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${
            isFlipped ? rotateY + 180 : rotateY
        }deg)`;
    };

    const handleMouseLeave = () => {
        if (!cardRef.current) return;

        cardRef.current.style.transform = `perspective(1200px) rotateX(0deg) rotateY(${
            isFlipped ? 180 : 0
        }deg)`;
    };

    const toggleFlip = (e) => {
        e.stopPropagation();
        setIsFlipped((prev) => !prev);
    };

    return (
        <section className="relative min-h-screen bg-[#08080a] text-white flex items-center justify-center px-6 sm:px-12 lg:px-20 py-24 overflow-hidden select-none font-sans md:pt-30">

            {/* Background Dot Grid */}
            <div
                className="absolute inset-0 opacity-[0.035] pointer-events-none"
                style={{
                    backgroundImage: `radial-gradient(#ff1e56 1.5px, transparent 1.5px)`,
                    backgroundSize: "32px 32px",
                }}
            />

            {/* Ambient Crimson Glows */}
            <div className="absolute w-137.5 h-87.5 bg-[#ff1e56]/12 rounded-full blur-[140px] pointer-events-none -top-12 left-10" />

            <div className="absolute w-112.5 h-87.5 bg-[#c70039]/10 rounded-full blur-[130px] pointer-events-none -bottom-10 right-10" />

            {/* Main Grid */}
            <div className="relative z-10 grid items-center w-full grid-cols-1 gap-12 mx-auto max-w-7xl lg:grid-cols-12 lg:gap-8">

                {/* LEFT COLUMN */}
                <div className="flex flex-col items-start lg:col-span-7">

                    <AnimatedGradientText>
                        Clearance Level 10 · Full-Stack Engineer
                    </AnimatedGradientText>

                    <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight leading-[0.95] mb-8 text-white">
                        Priyanshu <br />
                        <AuroraText>Belal</AuroraText>
                    </h1>

                    <TypingAnimation
                        className="max-w-xl mb-4 text-xl font-light leading-snug sm:text-2xl md:text-3xl text-neutral-300"
                        showCursor={true}
                        cursorStyle="underscore"
                        typeSpeed="50"
                        delay={1300}
                    >
                        Full-stack developer. I make the internet look good and run fast.
                    </TypingAnimation>

                    <p className="mb-10 text-xl font-black tracking-tight text-white sm:text-2xl">
                        You're
                        <AuroraText className="ml-2">
                            welcome.
                        </AuroraText>
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-wrap items-center gap-4 mb-10">
                        <Link to="/work">
                            <ShimmerButton>
                                Explore Works ↗
                            </ShimmerButton>
                        </Link>

                        <Link to="/contact">
                            <ShimmerButton>
                                Get in Touch
                            </ShimmerButton>
                        </Link>
                    </div>

                    {/* Social Links */}
                    <div className="flex flex-wrap items-center gap-2.5 mb-8">

                        <a
                            href="https://github.com/priyanshubelal2006"
                            target="_blank"
                            rel="noreferrer"
                            className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-neutral-300 hover:text-white hover:border-[#ff1e56]/40 hover:bg-white/10 transition flex items-center gap-1.5"
                        >
                            GitHub <span className="text-[10px]">↗</span>
                        </a>

                        <a
                            href="https://linkedin.com"
                            target="_blank"
                            rel="noreferrer"
                            className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-neutral-300 hover:text-white hover:border-[#ff1e56]/40 hover:bg-white/10 transition flex items-center gap-1.5"
                        >
                            LinkedIn <span className="text-[10px]">↗</span>
                        </a>

                    </div>

                    {/* Availability */}
                    <div className="flex items-center gap-2 font-mono text-xs text-neutral-400">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#ff1e56]" />
                        <span>
                            Click the ID badge or the "Flip" button to see the back.
                        </span>
                    </div>

                </div>

                {/* RIGHT COLUMN: ID CARD */}
                <div className="relative flex flex-col items-center justify-center lg:col-span-5">

                    {/* Magic UI Custom Pointer */}
                    <Pointer className="fill-[#ff1e56]" />

                    {/* Lanyard Strap */}
                    <div className="z-30 flex flex-col items-center -mb-3 pointer-events-none">

                        <div className="w-10 h-28 bg-linear-to-b from-[#c70039] to-[#ff1e56] rounded-b-md shadow-md flex items-center justify-center relative overflow-hidden border-x border-white/20">
                            <span
                                className="text-[10px] font-black tracking-[0.25em] text-white uppercase whitespace-nowrap"
                                style={{
                                    writingMode: "vertical-rl",
                                    transform: "rotate(180deg)",
                                }}
                            >
                                PRIYANSHU • DEV
                            </span>
                        </div>

                        <div className="flex items-center justify-center w-6 h-5 -mt-1 border rounded-sm shadow-inner bg-linear-to-b from-neutral-200 via-neutral-400 to-neutral-600 border-neutral-300">
                            <div className="w-3 h-1.5 bg-neutral-800 rounded-full" />
                        </div>

                    </div>

                    {/* ID Card Mouse Area */}
                    <div
                        className="w-full max-w-85 sm:max-w-92.5 h-130 "
                        style={{ perspective: "1200px" }}
                        onClick={() => setIsFlipped((prev) => !prev)}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                    >

                        <div
                            ref={cardRef}
                            className="relative w-full h-full transition-transform duration-700 ease-out"
                            style={{
                                transformStyle: "preserve-3d",
                                transform: isFlipped
                                    ? "rotateY(180deg)"
                                    : "rotateY(0deg)",
                            }}
                        >

                            {/* FRONT SIDE */}
                            <div
                                className="absolute inset-0 w-full h-full bg-[#f8f9fa] text-[#111114] rounded-3xl p-5 border-2 border-white/60 shadow-[0_20px_50px_rgba(0,0,0,0.6),0_0_30px_rgba(255,30,86,0.2)] flex flex-col justify-between overflow-hidden"
                                style={{ backfaceVisibility: "hidden" }}
                            >

                                <div className="w-16 h-2.5 bg-neutral-300 rounded-full mx-auto -mt-1 border border-neutral-400/40 shadow-inner" />

                                <div className="flex items-center justify-between mt-2">
                                    <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-400">
                                        ID // 2026-PB
                                    </span>

                                    <span className="px-3 py-1 rounded-md bg-[#ff1e56] text-white font-mono font-extrabold text-[10px] tracking-wider uppercase shadow-[0_2px_8px_rgba(255,30,86,0.4)]">
                                        ALL ACCESS
                                    </span>
                                </div>

                                {/* Avatar */}
                                <div className="relative w-full h-64 mt-2 overflow-hidden border shadow-sm rounded-2xl border-neutral-200 bg-linear-to-b from-neutral-100 to-neutral-200">

                                    <img
                                        src={avatarSrc}
                                        alt="Priyanshu Belal Cartoon Avatar"
                                        className="w-full h-full object-cover object-center filter contrast-[1.03]"
                                        onError={(e) => {
                                            e.currentTarget.src = "/avatarImage.jpg";
                                        }}
                                    />

                                    <div className="absolute inset-0 pointer-events-none rounded-2xl ring-1 ring-inset ring-black/10" />

                                </div>

                                {/* Name */}
                                <div className="mt-3">
                                    <h3 className="text-2xl font-black tracking-tight text-[#111114]">
                                        Priyanshu Belal
                                    </h3>

                                    <p className="text-xs font-mono text-neutral-500 font-semibold tracking-wide mt-0.5">
                                        Full-Stack Developer
                                    </p>
                                </div>

                                {/* Footer */}
                                <div className="flex items-center justify-between pt-3 mt-1 border-t border-neutral-200/80">

                                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 text-[10px] font-mono font-bold tracking-wider uppercase">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                        AVAILABLE FOR WORK
                                    </div>

                                    <div className="flex items-center gap-2">

                                        <svg
                                            className="h-6 w-14 text-neutral-800"
                                            viewBox="0 0 100 40"
                                            fill="currentColor"
                                        >
                                            <rect x="0" y="0" width="3" height="40" />
                                            <rect x="6" y="0" width="6" height="40" />
                                            <rect x="15" y="0" width="2" height="40" />
                                            <rect x="20" y="0" width="4" height="40" />
                                            <rect x="27" y="0" width="8" height="40" />
                                            <rect x="38" y="0" width="2" height="40" />
                                            <rect x="43" y="0" width="5" height="40" />
                                            <rect x="51" y="0" width="3" height="40" />
                                            <rect x="57" y="0" width="7" height="40" />
                                            <rect x="67" y="0" width="2" height="40" />
                                            <rect x="72" y="0" width="6" height="40" />
                                            <rect x="81" y="0" width="4" height="40" />
                                            <rect x="88" y="0" width="8" height="40" />
                                            <rect x="98" y="0" width="2" height="40" />
                                        </svg>

                                        <button
                                            onClick={toggleFlip}
                                            className="px-2.5 py-1 rounded-lg bg-neutral-100 hover:bg-[#ff1e56] hover:text-white text-neutral-700 border border-neutral-300 text-[10px] font-mono font-bold transition-colors flex items-center gap-1 shadow-sm"
                                            title="Flip card"
                                        >
                                            Flip ↻
                                        </button>

                                    </div>
                                </div>

                            </div>

                            {/* BACK SIDE */}
                            <div
                                className="absolute inset-0 w-full h-full bg-[#111114] text-white rounded-3xl p-5 border-2 border-[#ff1e56]/40 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(255,30,86,0.3)] flex flex-col justify-between overflow-hidden"
                                style={{
                                    backfaceVisibility: "hidden",
                                    transform: "rotateY(180deg)",
                                }}
                            >

                                <div className="relative flex items-center w-full h-8 px-4 -mx-5 -mt-5 overflow-hidden bg-black border-b rounded-lg border-neutral-800">
                                    <div className="w-full h-2 bg-linear-to-r from-neutral-800 via-neutral-600 to-neutral-800 opacity-60" />
                                </div>

                                <div className="flex items-center justify-between mt-3">

                                    <div className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-[#ff1e56]" />

                                        <span className="text-[11px] font-mono font-bold tracking-widest text-[#ff1e56] uppercase">
                                            ABOUT THE DEVELOPER
                                        </span>
                                    </div>

                                    <span className="text-[10px] font-mono text-neutral-400">
                                        CLEARANCE: LVL 10
                                    </span>

                                </div>

                                <div className="my-2">
                                    <p className="font-sans text-xs font-normal leading-relaxed sm:text-sm text-neutral-300">
                                        Hi, I'm <strong className="font-bold text-white">Priyanshu Belal</strong>. A creative full-stack engineer passionate about building Responsive user-friendly websites, resilient backend architecture, and high-fashion editorial UI.
                                    </p>
                                </div>

                                {/* Developer Details */}
                                <div className="py-2 space-y-2 font-mono text-xs border-y border-white/10">

                                    <div className="flex justify-between">
                                        <span className="text-neutral-500">ROLE:</span>
                                        <span className="font-semibold text-white">Full-Stack Engineer</span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span className="text-neutral-500">EXPERIENCE:</span>
                                        <span className="font-semibold text-white">React, Node.js</span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span className="text-neutral-500">DESIGN:</span>
                                        <span className="font-semibold text-white">GSAP, Tailwind</span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span className="text-neutral-500">LOCATION:</span>
                                        <span className="font-semibold text-white">India · Global Remote</span>
                                    </div>

                                </div>

                                {/* Core Arsenal */}
                                <div>

                                    <div className="text-[10px] font-mono text-neutral-400 mb-1.5 uppercase tracking-wider">
                                        Core Arsenal:
                                    </div>

                                    <div className="flex flex-wrap gap-1.5">
                                        {["MongoDb", "React", "Node.js", "GSAP", "Tailwind"].map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-neutral-300"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                </div>

                                {/* Back Footer */}
                                <div className="flex items-center justify-between pt-3 border-t border-white/10">

                                    <div className="flex items-center gap-2">

                                        <div className="w-7 h-5 rounded bg-linear-to-br from-amber-300 via-amber-500 to-amber-700 p-0.5 border border-amber-200/50 shadow-inner flex flex-col justify-between">
                                            <div className="h-0.5 w-full bg-amber-900/40" />
                                            <div className="h-0.5 w-full bg-amber-900/40" />
                                        </div>

                                        <span className="text-[9px] font-mono text-neutral-400">
                                            SECURE ID // VERIFIED
                                        </span>

                                    </div>

                                    <button
                                        onClick={toggleFlip}
                                        className="px-3 py-1.5 rounded-lg bg-[#ff1e56] text-white text-[10px] font-mono font-bold hover:bg-[#c70039] transition-colors flex items-center gap-1 shadow-[0_2px_10px_rgba(255,30,86,0.4)]"
                                    >
                                        Flip Back ↻
                                    </button>

                                </div>

                            </div>

                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default HeroSection;
