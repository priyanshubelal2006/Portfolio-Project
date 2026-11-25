import HeroSection from '@/components/events/HeroSection'
import ShowcaseCarousel from '@/components/events/ShowcaseCarousel'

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

    </div>

  )
}
