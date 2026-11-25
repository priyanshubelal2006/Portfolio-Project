
"use client";

import SmoothButton from "@/components/smoothui/smooth-button";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

const DEFAULT_DEPTH = 180;
const DEFAULT_ROTATION = 45;
const DEFAULT_SPACING = 220;
const DEFAULT_SCALE_STEP = 0.15;
const DEFAULT_AUTOPLAY_DELAY = 4000;

const SWIPE_VELOCITY_THRESHOLD = 500;
const SWIPE_DISTANCE_THRESHOLD = 80;
const MAX_VISIBLE_OFFSET = 3;
const MIN_SCALE = 0.4;

export default function CoverflowCarousel({
  items = [],
  index: indexProp,
  onIndexChange,
  inverted = false,
  depth = DEFAULT_DEPTH,
  rotation = DEFAULT_ROTATION,
  spacing = DEFAULT_SPACING,
  scaleStep = DEFAULT_SCALE_STEP,
  loop = false,
  autoplay = false,
  autoplayDelay = DEFAULT_AUTOPLAY_DELAY,
  className,
}) {
  const shouldReduceMotion = useReducedMotion();

  const total = items.length;

  const [internalIndex, setInternalIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeIndex = indexProp ?? internalIndex;

  const dragEndRef = useRef(null);

  // Navigate between slides
  const goTo = useCallback(
    (nextIndex) => {
      if (total === 0) return;

      let newIndex = nextIndex;

      if (loop) {
        newIndex = ((nextIndex % total) + total) % total;
      } else {
        newIndex = Math.max(0, Math.min(nextIndex, total - 1));
      }

      if (indexProp === undefined) {
        setInternalIndex(newIndex);
      }

      onIndexChange?.(newIndex);
    },
    [total, loop, indexProp, onIndexChange]
  );

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goTo(activeIndex - 1);
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        goTo(activeIndex + 1);
      }
    },
    [activeIndex, goTo]
  );

  // Autoplay
  useEffect(() => {
    if (!autoplay || isPaused || total <= 1) return;

    const interval = setInterval(() => {
      goTo(activeIndex + 1);
    }, autoplayDelay);

    return () => clearInterval(interval);
  }, [autoplay, autoplayDelay, isPaused, activeIndex, goTo, total]);

  // Drag navigation
  const handleDragEnd = useCallback(
    (event, info) => {
      const distance = info.offset.x;
      const velocity = info.velocity.x;

      if (
        Math.abs(distance) > SWIPE_DISTANCE_THRESHOLD ||
        Math.abs(velocity) > SWIPE_VELOCITY_THRESHOLD
      ) {
        goTo(activeIndex + (distance < 0 || velocity < 0 ? 1 : -1));
      }
    },
    [activeIndex, goTo]
  );

  dragEndRef.current = handleDragEnd;

  if (total === 0) return null;

  return (
    <div
      aria-label="Coverflow carousel"
      aria-roledescription="carousel"
      className={cn("relative w-full select-none outline-none", className)}
      onBlur={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      role="region"
      style={{ perspective: shouldReduceMotion ? undefined : 1600 }}
      tabIndex={0}
    >
      {/* Main Coverflow */}
      <motion.div
        className="relative mx-auto flex h-[380px] w-full items-center justify-center sm:h-[480px] lg:h-[580px]"
        drag={total > 1 && !shouldReduceMotion ? "x" : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.12}
        onDragEnd={(event, info) => dragEndRef.current?.(event, info)}
        style={{ transformStyle: "preserve-3d" }}
      >
        {items.map((item, i) => {
          let offset = i - activeIndex;

          // Shortest distance for infinite looping
          if (loop && total > 1) {
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;
          }

          const isVisible = Math.abs(offset) <= MAX_VISIBLE_OFFSET;
          const isActive = offset === 0;

          if (!isVisible) return null;

          const direction = inverted ? -1 : 1;

          const rotateY = shouldReduceMotion
            ? 0
            : direction * -offset * rotation;

          const translateX = offset * spacing;

          const translateZ = shouldReduceMotion
            ? 0
            : -Math.abs(offset) * depth;

          const scale = Math.max(
            1 - Math.abs(offset) * scaleStep,
            MIN_SCALE
          );

          return (
            <motion.div
              key={item.id ?? i}
              animate={
                shouldReduceMotion
                  ? {
                      opacity: isActive ? 1 : 0,
                      x: translateX,
                    }
                  : {
                      opacity: 1,
                      rotateY,
                      scale,
                      x: translateX,
                      z: translateZ,
                    }
              }
              aria-hidden={!isActive}
              className="absolute h-[280px] w-[min(78vw,360px)] overflow-hidden rounded-2xl bg-[#111114] shadow-[0_20px_70px_rgba(0,0,0,0.6)] sm:h-[380px] sm:w-[min(72vw,500px)] lg:h-[460px] lg:w-[560px]"
              style={{
                transformStyle: "preserve-3d",
                zIndex: total - Math.abs(offset),
              }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      bounce: 0.1,
                      duration: 0.45,
                      type: "spring",
                    }
              }
            >
              {item.image ? (
                <img
                  alt={item.alt ?? ""}
                  className="object-cover w-full h-full"
                  draggable={false}
                  src={item.image}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-4 text-sm text-[#F5F0E8]">
                  {item.content}
                </div>
              )}
            </motion.div>
          );
        })}
      </motion.div>

      {/* Navigation - Bottom Right */}
      <div className="absolute bottom-3 right-3 z-[100] flex items-center gap-3 sm:bottom-4 sm:right-5">
        <SmoothButton
          aria-label="Previous slide"
          disabled={!loop && activeIndex === 0}
          onClick={() => goTo(activeIndex - 1)}
          shape="pill"
          size="icon-lg"
          variant="outline"
          className="border border-[#FF1E56]/50 bg-[#111114] text-[#F5F0E8] shadow-lg hover:bg-[#FF1E56] hover:text-white"
        >
          <ChevronLeft size={22} />
        </SmoothButton>

        <SmoothButton
          aria-label="Next slide"
          disabled={!loop && activeIndex === total - 1}
          onClick={() => goTo(activeIndex + 1)}
          shape="pill"
          size="icon-lg"
          variant="outline"
          className="border border-[#FF1E56]/50 bg-[#111114] text-[#F5F0E8] shadow-lg hover:bg-[#FF1E56] hover:text-white"
        >
          <ChevronRight size={22} />
        </SmoothButton>
      </div>

      {/* Screen Reader Status */}
      <div aria-live="polite" className="sr-only">
        {`Slide ${activeIndex + 1} of ${total}`}
      </div>
    </div>
  );
}
