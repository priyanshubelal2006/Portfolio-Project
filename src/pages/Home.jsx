import HeroSection from '@/components/events/HeroSection'
import ShowcaseCarousel from '@/components/events/ShowcaseCarousel'
import techIcons from '@/components/events/TechIcons'
import TechStack from '@/components/events/TechStack'
import { IconCloud } from '@/components/ui/icon-cloud'

import React from 'react'


export default function Home() {
  return (
    <div>
      <HeroSection />
      <ShowcaseCarousel />


      <div className="w-full min-h-screen bg-[#e1ddd3] text-[#17141c] flex flex-col items-center justify-center gap-10 px-5 py-20">

        <h1 className="text-5xl font-extrabold text-center md:text-6xl">
          HOW I WORK
        </h1>

        <div className="max-w-5xl text-center">
          <p className="text-3xl md:text-5xl leading-[1.3] font-normal bg-linear-to-b from-[#17141c] via-[#17141c] to-[#a9a5a6] bg-clip-text text-transparent">
            I believe great digital experiences are built through creativity, consistency, and attention to detail.
            My process starts with understanding the problem, planning the right approach, and turning ideas into clean, functional, and visually engaging experiences.
          </p>
        </div>

        <h2 className="mt-5 text-2xl font-bold text-center md:text-5xl">
          <span className="relative inline-block pb-3">
            Boring process. Great website.
            <span className="crimson-line"></span>
          </span>
        </h2>

      </div>

      <TechStack />

      {/* Smaller Icon Cloud */}


      <section
        className="relative py-12 overflow-hidden isolate md:py-16"
        style={{
          backgroundColor: "#F7F5EF",
          backgroundImage: `
      radial-gradient(circle, rgba(23, 20, 28, 0.07) 1px, transparent 1.5px),
      linear-gradient(180deg, #F7F5EF 0%, #F1EDE4 100%)
    `,
          backgroundSize: "9px 9px, 100% 100%",
        }}
      >

        <div className="relative z-10 px-6 mx-auto max-w-7xl">

          {/* Heading */}
          <div className="mb-6 text-center">

            <p className="text-[#FF1E56] text-xs md:text-sm tracking-[4px] font-semibold uppercase">
              02 — My Ecosystem
            </p>

            <h2 className="mt-3 text-4xl md:text-5xl font-serif text-[#17141C]">
              Tools I build <span className="text-[#FF1E56]">with.</span>
            </h2>

            <p className="mt-3 text-[#77716A] max-w-xl mx-auto text-sm md:text-base">
              A collection of technologies, frameworks and tools
              that power my digital creations.
            </p>

          </div>

          {/* Icon Cloud */}
          <div className="relative flex items-center justify-center w-full max-w-4xl mx-auto h-120">
            <IconCloud
              images={techIcons}
              showControl={false}
            />

          </div>

        </div>

      </section>


    </div>

  )
}
