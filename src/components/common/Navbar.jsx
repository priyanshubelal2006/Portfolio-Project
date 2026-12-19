
import React, { useState, useEffect } from "react";
import { Link } from "react-router";
import { Menu, X } from "lucide-react";
import Plogo from "../events/Plogo";
import IconTrailButton from "../tweenui/icon-trail-button";

export default function PortfolioNavbar({
  brand = "Priyanshu Belal",
}) {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu when navigating
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${scrolled
          ? "bg-[#070709]/85 backdrop-blur-md border-b border-rose-500/15 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
          : "bg-transparent py-5"
        }`}
    >
      <div className="relative flex items-center justify-between px-6 mx-auto max-w-7xl sm:px-10">

        {/* Brand */}
      
        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center gap-2.5 font-bold text-lg text-white group"
        >
          <div className="flex items-center justify-center">
            <Plogo />
          </div>

          <span className="transition-colors group-hover:text-rose-400">
            {brand}
          </span>

          <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 rounded-full px-4 py-1.5 bg-white/3 border border-white/10 text-sm text-neutral-300 backdrop-blur-md">
          <Link to="/" className="px-4 py-1.5 rounded-full hover:text-white hover:bg-white/5 transition">
            Home
          </Link>
          <Link to="/about" className="px-4 py-1.5 rounded-full hover:text-white hover:bg-white/5 transition">
            About
          </Link>

          <Link to="/work" className="px-4 py-1.5 rounded-full hover:text-white hover:bg-white/5 transition">
            Work
          </Link>

          <Link to="/skills" className="px-4 py-1.5 rounded-full hover:text-white hover:bg-white/5 transition">
            Skills
          </Link>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Link to="/contact">
            <IconTrailButton>Let's Talk</IconTrailButton>
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="flex items-center justify-center w-10 h-10 text-white transition border rounded-full md:hidden border-white/15 bg-white/5 hover:bg-rose-500/15"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Mobile Dropdown */}
        <div
          className={`absolute top-full left-6 right-6 mt-3 md:hidden overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d10]/95 backdrop-blur-xl shadow-[0_15px_40px_rgba(0,0,0,0.5)] transition-all duration-300 origin-top ${isMenuOpen
              ? "visible opacity-100 translate-y-0 scale-100"
              : "invisible opacity-0 -translate-y-2 scale-95 pointer-events-none"
            }`}
        >
          <nav className="flex flex-col gap-2 p-4">

            <Link
              to="/about"
              onClick={closeMenu}
              className="px-4 py-3 text-sm transition rounded-xl text-neutral-300 hover:bg-white/5 hover:text-rose-400"
            >
              About
            </Link>

            <Link
              to="/work"
              onClick={closeMenu}
              className="px-4 py-3 text-sm transition rounded-xl text-neutral-300 hover:bg-white/5 hover:text-rose-400"
            >
              Work
            </Link>

            <Link
              to="/skills"
              onClick={closeMenu}
              className="px-4 py-3 text-sm transition rounded-xl text-neutral-300 hover:bg-white/5 hover:text-rose-400"
            >
              Skills
            </Link>

            <div className="pt-3 border-t border-white/10">
              <Link
                to="/contact"
                onClick={closeMenu}
                className="block"
              >
                <IconTrailButton>Let's Talk</IconTrailButton>
              </Link>
            </div>

          </nav>
        </div>

      </div>
    </header>
  );
}
