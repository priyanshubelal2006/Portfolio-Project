"use client";

import React, { useState } from "react";

export default function ContactFooter({
  email = "priyanshubelal8@gmail.com",
  theme = "sage", // "sage" | "cream" | "dark-crimson"
}) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const themeStyles = {
    sage: {
      bg: "bg-[#E3ECE6]",
      textPrimary: "text-[#1C2622]",
      textSecondary: "text-[#5C6E66]",
      magicAccent: "text-rose-600 hover:text-red-700",
      arrowAccent: "text-rose-600",
      border: "border-[#1C2622]/10",
      ringColor: "border-rose-400/50",
      buttonBg: "hover:bg-black/5 active:bg-black/10",
    },
    cream: {
      bg: "bg-[#F7EFEB]",
      textPrimary: "text-[#1A1315]",
      textSecondary: "text-[#6E5C62]",
      magicAccent: "text-rose-600 hover:text-red-700",
      arrowAccent: "text-rose-600",
      border: "border-[#1A1315]/10",
      ringColor: "border-rose-400/50",
      buttonBg: "hover:bg-black/5 active:bg-black/10",
    },
    "dark-crimson": {
      bg: "bg-[#0B0608]",
      textPrimary: "text-[#F5E8EC]",
      textSecondary: "text-[#9E828B]",
      magicAccent: "text-rose-500 hover:text-rose-400",
      arrowAccent: "text-rose-500",
      border: "border-white/10",
      ringColor: "border-rose-500/60",
      buttonBg: "hover:bg-white/5 active:bg-white/10",
    },
  };

  const current = themeStyles[theme] || themeStyles.sage;

  return (
    <footer
      id="contact"
      className={`relative w-full ${current.bg} ${current.textPrimary} py-12 sm:py-16 md:py-20 px-6 sm:px-12 md:px-16 transition-colors duration-500 overflow-hidden select-none`}
    >
      <div className="flex flex-col justify-between mx-auto max-w-7xl min-h-145 sm:min-h-155">
        
        {/* Top Metadata Bar */}
        <div className={`flex items-center justify-between border-b ${current.border} pb-6 text-xs sm:text-sm tracking-[0.2em] uppercase font-mono ${current.textSecondary}`}>
          <span>HAVE SOMETHING IN MIND?</span>
          <span className="hidden sm:inline">GOOD THINGS START WITH A CONVERSATION</span>
          <span className="sm:hidden">LET'S TALK</span>
        </div>

        {/* Main Headline & 3D Star Graphic */}
        <div className="relative flex flex-col items-start justify-between gap-12 py-12 my-auto lg:flex-row lg:items-center">
          
          {/* Big Editorial Headline */}
          <div className="max-w-4xl cursor-pointer group">
            <h2 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-[7.25rem] font-medium leading-[1.05] tracking-tight">
              <span className="block transition-transform duration-300 group-hover:translate-x-1">
                Let's Build
              </span>
             
                
                <span className={`italic font-normal ${current.magicAccent} transition-all duration-300 inline-flex items-center gap-3 ml-15 md:ml-30`}>
                  Something.
                  <span className={`inline-block not-italic text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light ${current.arrowAccent} transform group-hover:translate-x-3 group-hover:-translate-y-3 transition-transform duration-300`}>
                    ↗
                  </span>
             
              </span>
            </h2>
          </div>

          {/* 3D Star Graphic with Orbiting Ring */}
          <div className="relative flex items-center self-center justify-center shrink-0 w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:self-auto">
            <div className="absolute w-32 h-32 rounded-full pointer-events-none bg-rose-500/20 blur-2xl animate-pulse" />

            {/* Orbiting Elliptical Ring */}
            <div
              className={`absolute w-36 sm:w-48 h-14 sm:h-18 rounded-[100%] border-2 ${current.ringColor} shadow-[0_0_15px_rgba(225,29,72,0.3)] pointer-events-none`}
              style={{
                transform: "rotate(-28deg) scaleY(0.7)",
                animation: "spinSlow 18s linear infinite",
              }}
            />

            {/* 3D 4-Point Star */}
            <div
              className="relative z-10 w-24 h-24 sm:w-32 sm:h-32 filter drop-shadow-[0_15px_25px_rgba(0,0,0,0.15)] hover:scale-110 transition-transform duration-500 cursor-pointer"
              style={{ animation: "floatStar 4s ease-in-out infinite" }}
            >
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <defs>
                  <linearGradient id="starGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFF0F5" />
                    <stop offset="40%" stopColor="#FBCFE8" />
                    <stop offset="80%" stopColor="#FDA4AF" />
                    <stop offset="100%" stopColor="#F43F5E" />
                  </linearGradient>
                  <radialGradient id="starHighlight" cx="35%" cy="35%" r="45%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
                    <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="facetShadow" x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop offset="0%" stopColor="#BE123C" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#881337" stopOpacity="0.6" />
                  </linearGradient>
                </defs>

                <path
                  d="M 50 2 C 50 34 34 50 2 50 C 34 50 50 66 50 98 C 50 66 66 50 98 50 C 66 50 50 34 50 2 Z"
                  fill="url(#starGradient)"
                  stroke="rgba(255,255,255,0.7)"
                  strokeWidth="1.5"
                />
                <path d="M 50 50 L 50 98 C 50 66 66 50 98 50 Z" fill="url(#facetShadow)" />
                <path d="M 50 50 L 2 50 C 34 50 50 66 50 98 Z" fill="rgba(0,0,0,0.08)" />
                <circle cx="45" cy="45" r="30" fill="url(#starHighlight)" pointerEvents="none" />
              </svg>
            </div>

            {/* Orbiting Multi-colored Micro Sparkles */}
            <div className="absolute w-3 h-3 -top-1 right-8 text-emerald-400 animate-pulse">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10Z"/></svg>
            </div>
            <div className="absolute w-3 h-3 top-1/4 -left-3 text-rose-400 animate-pulse">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10Z"/></svg>
            </div>
            <div className="absolute bottom-4 right-10 w-2.5 h-2.5 text-amber-400 animate-pulse">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10Z"/></svg>
            </div>
            <div className="absolute w-2 h-2 text-indigo-400 top-1/2 -right-4 animate-pulse">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10Z"/></svg>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyable Email & Social Links */}
        <div className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-t ${current.border} pt-6 text-sm font-sans`}>
          
          {/* Email with 1-click copy */}
          <div className="flex items-center gap-3">
            <a href={`mailto:${email}`} className="font-medium tracking-wide hover:underline">
              {email}
            </a>
            <button
              onClick={handleCopyEmail}
              title="Copy email to clipboard"
              className={`p-1.5 rounded-lg border ${current.border} ${current.buttonBg} transition-all relative group`}
            >
              {copied ? (
                <svg className="w-4 h-4 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="w-4 h-4 opacity-75" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" strokeWidth={2} />
                  <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" strokeWidth={2} />
                </svg>
              )}
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 text-[11px] rounded bg-black text-white font-mono opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                {copied ? "Copied!" : "Copy Email"}
              </span>
            </button>
          </div>

          {/* Social Links with ↗ arrows */}
          <div className="flex flex-wrap items-center gap-6 font-medium sm:gap-8">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 transition-colors group hover:text-rose-600">
              LinkedIn <span className="text-xs transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 transition-colors group hover:text-rose-600">
              GitHub <span className="text-xs transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 transition-colors group hover:text-rose-600">
              Instagram <span className="text-xs transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </a>
            <a href="#journal" className="inline-flex items-center gap-1 transition-colors group hover:text-rose-600">
              Journal <span className="text-xs transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </a>
          </div>

        </div>

      </div>

      <style>{`
        @keyframes floatStar {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(4deg); }
        }
        @keyframes spinSlow {
          from { transform: rotate(-28deg) scaleY(0.7); }
          to { transform: rotate(332deg) scaleY(0.7); }
        }
      `}</style>
    </footer>
  );
}