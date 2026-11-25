import React, { useState } from "react";
import { Link } from "react-router";

export default function NotFoundPage() {
  const maxHp = 100;
  const totalSegments = 20;

  const [hp, setHp] = useState(maxHp);
  const [isShaking, setIsShaking] = useState(false);
  const [floatingDamage, setFloatingDamage] = useState([]);
  const [isDefeated, setIsDefeated] = useState(false);
  const [totalHits, setTotalHits] = useState(0);

  const activeSegments = Math.ceil((hp / maxHp) * totalSegments);

  // Attack the 404 Boss
  const handleAttack = (e) => {
    if (isDefeated || hp <= 0) return;

    // 25% chance of critical hit
    const isCrit = Math.random() < 0.25;
    const damage = isCrit
      ? Math.floor(Math.random() * 12) + 24 // 24 - 35 DMG
      : Math.floor(Math.random() * 10) + 12; // 12 - 21 DMG

    const newHp = Math.max(0, hp - damage);
    setHp(newHp);
    setTotalHits((prev) => prev + 1);

    // Shake animation
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 300);

    // Spawn floating damage popup
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX ? e.clientX - rect.left : rect.width / 2;
    const y = e.clientY ? e.clientY - rect.top : rect.height / 2;

    const hitId = Date.now() + Math.random();
    setFloatingDamage((prev) => [...prev, { id: hitId, x, y, damage, isCrit }]);

    setTimeout(() => {
      setFloatingDamage((prev) => prev.filter((item) => item.id !== hitId));
    }, 900);

    if (newHp === 0) {
      setTimeout(() => setIsDefeated(true), 350);
    }
  };

  const handleRespawn = () => {
    setHp(maxHp);
    setIsDefeated(false);
    setTotalHits(0);
  };

  return (
    <div className="min-h-screen bg-[#08080a] text-white flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden select-none font-mono ">
      {/* Background Retro Grid */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#ff1e56 1.5px, transparent 1.5px)`,
          backgroundSize: "28px 28px",
        }}
      />

      {/* Ambient Crimson Glow */}
      <div className="absolute w-125 h-87.5 bg-[#ff1e56]/15 rounded-full blur-[140px] pointer-events-none -top-10" />

      {/* ================= RETRO BOSS BATTLE CONSOLE ================= */}
      <div
        className={`relative z-10 w-full max-w-2xl bg-[#f5e1e6] text-[#111114] border-2 border-[#111114] rounded-3xl p-5 sm:p-8 shadow-[8px_8px_0px_#ff1e56] sm:shadow-[14px_14px_0px_#ff1e56] transition-transform duration-150 ${isShaking ? "animate-shake" : ""
          }`}
      >
        {/* Top Info Bar */}
        <div className="flex items-center justify-between mb-3 text-xs font-bold tracking-wider uppercase sm:text-sm">
          <div className="flex items-center gap-2">
            <span className="text-[#ff1e56] animate-pulse">◆</span>
            <span className="text-[#111114]/80">BOSS · THE MISSING PAGE</span>
          </div>
          <div className="font-mono text-xs sm:text-sm text-[#111114]">
            HP <span className="font-extrabold text-[#ff1e56]">{hp}</span>/{maxHp}
          </div>
        </div>

        {/* 20-Segment Health Bar */}
        <div className="w-full bg-[#111114] p-1 rounded-xl border-2 border-[#111114] mb-6">
          <div className="grid h-5 gap-1 grid-cols-20 sm:h-6">
            {Array.from({ length: totalSegments }).map((_, idx) => (
              <div
                key={idx}
                className={`rounded-sm transition-all duration-200 ${idx < activeSegments
                    ? "bg-linear-to-t from-[#c70039] to-[#ff1e56] shadow-[inset_0_1px_1px_rgba(255,255,255,0.6)]"
                    : "bg-[#25252b] opacity-40"
                  }`}
              />
            ))}
          </div>
        </div>

        {/* Battle Arena (White Inner Screen) */}
        <div
          onClick={handleAttack}
          className="relative w-full h-64 sm:h-80 bg-white rounded-2xl border-2 border-[#111114] flex items-center justify-center overflow-hidden cursor-crosshair group active:scale-[0.99] transition-transform"
        >
          {/* Decorative Pastel Bubbles */}
          <div className="absolute w-44 sm:w-56 h-44 sm:h-56 bg-[#fde047]/40 rounded-full blur-sm -left-8 bottom-0 pointer-events-none" />
          <div className="absolute w-48 sm:w-64 h-48 sm:h-64 bg-[#c7d2fe]/60 rounded-full blur-sm -right-6 top-2 pointer-events-none" />

          {/* Floating Damage Numbers */}
          {floatingDamage.map((hit) => (
            <div
              key={hit.id}
              style={{ left: hit.x, top: hit.y }}
              className={`absolute pointer-events-none font-black text-lg sm:text-2xl animate-float-damage z-30 ${hit.isCrit
                  ? "text-[#ff1e56] scale-125 drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]"
                  : "text-[#111114]"
                }`}
            >
              {hit.isCrit ? `CRIT! -${hit.damage}` : `-${hit.damage}`}
            </div>
          ))}

          {/* 404 Boss with Chromatic Layers */}
          {!isDefeated ? (
            <div className="relative z-10 flex items-center justify-center transition-transform duration-100 group-hover:scale-105">
              <span
                className="absolute text-7xl sm:text-9xl md:text-[10rem] font-black tracking-tight text-[#06b6d4] translate-x-1.5 translate-y-0.5 select-none opacity-85"
                style={{ fontFamily: "Impact, sans-serif" }}
              >
                404
              </span>
              <span
                className="absolute text-7xl sm:text-9xl md:text-[10rem] font-black tracking-tight text-[#ff1e56] -translate-x-1.5 -translate-y-0.5 select-none opacity-90"
                style={{ fontFamily: "Impact, sans-serif" }}
              >
                404
              </span>
              <span
                className={`relative text-7xl sm:text-9xl md:text-[10rem] font-black tracking-tight text-[#111114] select-none transition-transform ${isShaking ? "rotate-2 scale-95" : ""
                  }`}
                style={{ fontFamily: "Impact, sans-serif" }}
              >
                404
              </span>
            </div>
          ) : (
            /* Boss Defeated State */
            <div className="relative z-20 flex flex-col items-center justify-center p-6 text-center animate-bounce-in">
              <span className="mb-2 text-4xl sm:text-5xl">🏆</span>
              <h3 className="text-xl sm:text-3xl font-black text-[#111114] uppercase tracking-wider mb-2">
                Boss Defeated!
              </h3>
              <p className="text-xs sm:text-sm text-[#4b5563] max-w-xs font-sans mb-4">
                You vanquished the Missing Page anomaly in {totalHits} hits!
              </p>
              <div className="flex items-center gap-3">
                <Link
                  to="/"
                  className="px-5 py-2.5 rounded-xl bg-[#ff1e56] text-white font-bold text-xs uppercase tracking-wider shadow-[3px_3px_0px_#111114] hover:shadow-[1px_1px_0px_#111114] hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
                >
                  Return Home ↗
                </Link>
                <button
                  onClick={handleRespawn}
                  className="px-4 py-2.5 rounded-xl bg-white border-2 border-[#111114] text-[#111114] font-bold text-xs uppercase tracking-wider hover:bg-neutral-100 transition-all"
                >
                  Fight Again ↺
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer Instruction */}
        <div className="mt-5 text-center">
          <p className="text-xs sm:text-sm font-mono text-[#111114]/75 tracking-wider uppercase">
            {isDefeated ? (
              <span className="text-[#ff1e56] font-bold">★ VICTORY ACHIEVED ★</span>
            ) : (
              <span>Tap the 404 to fight it</span>
            )}
          </p>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="relative z-10 flex items-center gap-6 mt-8 font-mono text-xs tracking-wider text-neutral-400">
        <Link to="/" className="hover:text-[#ff1e56] transition-colors">← Back to Portfolio</Link>
        <span>·</span>
        <Link to="/work" className="hover:text-[#ff1e56] transition-colors">Explore Projects</Link>
        <span>·</span>
        <Link to="/contact" className="hover:text-[#ff1e56] transition-colors">Contact Priyanshu</Link>
      </div>

      {/* Keyframe Styles */}
      <style>{`
        @keyframes floatDamage {
          0% { opacity: 1; transform: translateY(0) scale(1); }
          50% { opacity: 1; transform: translateY(-24px) scale(1.15); }
          100% { opacity: 0; transform: translateY(-44px) scale(0.9); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-6px) rotate(-1deg); }
          40% { transform: translateX(6px) rotate(1deg); }
          60% { transform: translateX(-4px) rotate(-0.5deg); }
          80% { transform: translateX(4px) rotate(0.5deg); }
        }
        @keyframes bounceIn {
          0% { opacity: 0; transform: scale(0.7); }
          60% { opacity: 1; transform: scale(1.05); }
          100% { opacity: 1; transform: scale(1); }
        }
        .animate-float-damage { animation: floatDamage 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
        .animate-shake { animation: shake 0.3s ease-in-out; }
        .animate-bounce-in { animation: bounceIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }
        .grid-cols-20 { grid-template-columns: repeat(20, minmax(0, 1fr)); }
      `}</style>
    </div>
  );
}