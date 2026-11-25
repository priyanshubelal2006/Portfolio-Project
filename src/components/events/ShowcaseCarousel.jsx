
import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router";

const projects = [
  {
    id: 1,
    title: "Butterfly Neck Pillow",
    category: "E-commerce",
    description: "My latest project — a modern e-commerce experience",
    image:
      "https://ik.imagekit.io/16u211libb/smoothui/scenes/amber-violet.webp?tr=w-1000,h-700,f-auto",
    link: "#",
  },
  {
    id: 2,
    title: "Creative Portfolio",
    category: "Web Design",
    description: "A creative digital experience with modern interactions",
    image:
      "https://ik.imagekit.io/16u211libb/smoothui/scenes/cobalt-pink.webp?tr=w-1000,h-700,f-auto",
    link: "#",
  },
  {
    id: 3,
    title: "Megamaster",
    category: "Brand Website",
    description: "A bold website experience for a modern brand",
    image:
      "https://ik.imagekit.io/16u211libb/smoothui/scenes/coral-lavender.webp?tr=w-1000,h-700,f-auto",
    link: "#",
  },
  {
    id: 4,
    title: "AfrIt Trailers",
    category: "Business Website",
    description: "A professional digital presence for a business",
    image:
      "https://ik.imagekit.io/16u211libb/smoothui/scenes/cyan-tangerine.webp?tr=w-1000,h-700,f-auto",
    link: "#",
  },
];

export default function ShowcaseCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [spacing, setSpacing] = useState(540);

  const total = projects.length;
  const activeProject = projects[activeIndex];

  // Responsive card spacing
  useEffect(() => {
    const updateSpacing = () => {
      setSpacing(window.innerWidth < 640 ? 260 : window.innerWidth < 1024 ? 400 : 650);
    };

    updateSpacing();

    window.addEventListener("resize", updateSpacing);

    return () => window.removeEventListener("resize", updateSpacing);
  }, []);

  const goTo = (index) => {
    setActiveIndex((index + total) % total);
  };

  const getOffset = (index) => {
    let offset = index - activeIndex;

    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;

    return offset;
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#F2EFE7] text-[#17151B]">

      {/* Background Pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.055]"
        style={{
          backgroundImage:
            "radial-gradient(#17151B 0.8px, transparent 0.8px)",
          backgroundSize: "6px 6px",
        }}
      />

      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-[20%] h-112.5 w-162.5 -translate-x-1/2 rounded-full bg-[#FF1E56]/6 blur-[150px]" />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[2000px] flex-col justify-center py-8 sm:py-10">

        {/* Top Header */}
        <div className="flex items-center justify-between px-5 sm:px-8 lg:px-12">

          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-semibold tracking-widest text-[#FF1E56]">
              [01]
            </span>

            <span className="text-xs font-medium tracking-[0.22em] text-[#77727F] sm:text-sm">
              SELECTED WORK
            </span>
          </div>

          <Link 
            to="/work"
            className="group flex items-center gap-2 text-sm font-semibold transition-colors hover:text-[#FF1E56] sm:text-base"
          >
            <span className="hidden h-px w-8 bg-[#FF1E56] sm:block" />
            All  projects

            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Carousel */}
        <div className="relative mt-8 flex h-95 w-full items-center justify-center overflow-visible sm:mt-12 sm:h-115 lg:mt-10 lg:h-127.5">

          {projects.map((project, index) => {
            const offset = getOffset(index);

            // Show active, previous and next projects
            if (Math.abs(offset) > 1) return null;

            const isActive = offset === 0;

            return (
              <motion.a
                key={project.id}
                href={isActive ? project.link : undefined}
                onClick={(event) => {
                  if (!isActive) {
                    event.preventDefault();
                    goTo(index);
                  }
                }}
                animate={{
                  x: offset * spacing,
                  scale: isActive ? 1 : 0.78,
                  rotateY: offset * -10,
                  opacity: isActive ? 1 : 0.82,
                  zIndex: isActive ? 20 : 10,
                }}
                transition={{
                  type: "spring",
                  stiffness: 110,
                  damping: 20,
                }}
                className={`
                  absolute left-1/2 top-1/2
                  block
                  -translate-x-1/2 -translate-y-1/2
                  overflow-hidden
                  rounded-[20px]
                  bg-white
                  shadow-[0_20px_50px_rgba(0,0,0,0.12)]
                  ${isActive
                    ? "h-62.5 w-[86vw] sm:h-92.5 sm:w-[min(70vw,700px)] lg:h-110"
                    : "h-52.5 w-[75vw] sm:h-77.5 sm:w-[min(58vw,560px)] lg:h-87.5"
                  }
                `}
                style={{
                  transformStyle: "preserve-3d",
                  cursor: isActive ? "pointer" : "pointer",
                }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  draggable={false}
                  className="object-cover w-full h-full"
                />

                {/* Subtle overlay */}
                <div className="absolute inset-0 pointer-events-none bg-black/3" />
              </motion.a>
            );
          })}
        </div>

        {/* Bottom Project Information */}
        <div className="flex flex-col items-center justify-between w-full gap-8 px-5 mx-auto mt-8 max-w-300 sm:mt-10 sm:px-8 lg:mt-8 lg:flex-row lg:items-end">

          {/* Active Project Title */}
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full text-center lg:text-left"
          >
            <a
              href={activeProject.link}
              className="inline-flex items-start max-w-full gap-2 group"
            >
              <h2 className="text-4xl font-black leading-[1.05] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                {activeProject.title}
              </h2>

              <ArrowUpRight
                size={25}
                className="mt-1 shrink-0 text-[#FF1E56] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 sm:size-8"
              />
            </a>

            {/* Project Category and Description */}
            {(activeProject.category || activeProject.description) && (
              <p className="mt-4 flex flex-wrap items-center justify-center gap-2 font-mono text-xs tracking-wide text-[#77727F] sm:text-sm lg:justify-start">
                {activeProject.category && (
                  <span>{activeProject.category}</span>
                )}

                {activeProject.category && activeProject.description && (
                  <span>·</span>
                )}

                {activeProject.description && (
                  <span>{activeProject.description}</span>
                )}
              </p>
            )}
          </motion.div>

          {/* Navigation */}
          <div className="flex items-center gap-4 shrink-0 sm:gap-5">

            {/* Project Counter */}
            <span className="mr-1 font-mono text-sm tracking-widest text-[#77727F]">
              {String(activeIndex + 1).padStart(2, "0")}
              {" / "}
              {String(total).padStart(2, "0")}
            </span>

            {/* Previous */}
            <button
              onClick={() => goTo(activeIndex - 1)}
              aria-label="Previous project"
              className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#17151B] bg-transparent transition-all duration-300 hover:border-[#FF1E56] hover:bg-[#FF1E56] hover:text-white sm:h-16 sm:w-16"
            >
              <ArrowLeft size={22} />
            </button>

            {/* Next */}
            <button
              onClick={() => goTo(activeIndex + 1)}
              aria-label="Next project"
              className="flex h-14 w-14 items-center justify-center rounded-full bg-[#17151B] text-white transition-all duration-300 hover:bg-[#FF1E56] sm:h-16 sm:w-16"
            >
              <ArrowRight size={22} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
