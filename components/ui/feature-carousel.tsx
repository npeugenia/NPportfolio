"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChartLineData01Icon,
  UserAccountIcon,
  MortarboardIcon,
  HeartCheckIcon,
  Settings01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "@/lib/utils";
import ToolsLogoCarousel from "@/components/ToolsLogoCarousel";
import StatsMarquee from "@/components/StatsMarquee";
import ExperienceMarquee from "@/components/ExperienceMarquee";
import EducationMarquee from "@/components/EducationMarquee";
import HobbiesMarquee from "@/components/HobbiesMarquee";
import { useLocale } from "@/lib/i18n/locale-context";

function CategoryTitle({ text }: { text: string }) {
  return (
    <motion.h2
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.1 } }}
      transition={{ duration: 0.2 }}
      className="text-2xl md:text-3xl font-bold tracking-tight text-center shrink-0"
    >
      <span className="chrome-text">{text}</span>
    </motion.h2>
  );
}

const FEATURE_META = [
  { id: "stats" as const, icon: ChartLineData01Icon },
  { id: "experience" as const, icon: UserAccountIcon },
  { id: "studies" as const, icon: MortarboardIcon },
  { id: "hobbies" as const, icon: HeartCheckIcon },
  { id: "tools" as const, icon: Settings01Icon },
];

const AUTO_PLAY_INTERVAL = 3000;
const ITEM_HEIGHT = 58;

const wrap = (min: number, max: number, v: number) => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

export function FeatureCarousel({
  onSelect,
}: {
  onSelect?: (id: string) => void;
}) {
  const { m } = useLocale();
  const features = useMemo(
    () =>
      FEATURE_META.map((f) => ({
        ...f,
        label: m.carousel[f.id].label,
        description: m.carousel[f.id].description,
      })),
    [m]
  );

  const [step, setStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const len = features.length;
  const currentIndex = ((step % len) + len) % len;

  const nextStep = useCallback(() => {
    setStep((prev) => prev + 1);
  }, []);

  const handleChipClick = (index: number) => {
    const diff = (index - currentIndex + len) % len;
    if (diff > 0) setStep((s) => s + diff);
  };

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextStep, AUTO_PLAY_INTERVAL);
    return () => clearInterval(interval);
  }, [nextStep, isPaused]);

  const getCardStatus = (index: number) => {
    const diff = index - currentIndex;
    let normalizedDiff = diff;
    if (diff > len / 2) normalizedDiff -= len;
    if (diff < -len / 2) normalizedDiff += len;
    if (normalizedDiff === 0) return "active";
    if (normalizedDiff === -1) return "prev";
    if (normalizedDiff === 1) return "next";
    return "hidden";
  };

  return (
    <div className="w-full h-full flex flex-row overflow-hidden rounded-xl">
      {/* Left — sidebar */}
      <div className="w-[42%] h-full flex flex-col bg-zinc-50 border-r border-zinc-200">

        {/* Sidebar items */}
        <div className="flex flex-col flex-1 overflow-hidden px-3 py-3 relative">
          <div className="absolute inset-x-0 top-3 h-8 bg-gradient-to-b from-zinc-50 to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-x-0 bottom-3 h-8 bg-gradient-to-t from-zinc-50 to-transparent z-10 pointer-events-none" />

          <div className="relative flex items-center justify-center h-full">
            {features.map((feature, index) => {
              const isActive = index === currentIndex;
              const distance = index - currentIndex;
              const wrappedDistance = wrap(-(len / 2), len / 2, distance);

              return (
                <motion.div
                  key={feature.id}
                  style={{ height: ITEM_HEIGHT, width: "100%" }}
                  animate={{
                    y: wrappedDistance * ITEM_HEIGHT,
                    opacity: 1 - Math.abs(wrappedDistance) * 0.35,
                  }}
                  transition={{ type: "spring", stiffness: 90, damping: 22, mass: 1 }}
                  className="absolute w-full"
                >
                  <button
                    onClick={() => {
                      handleChipClick(index);
                      if (isActive && onSelect) onSelect(feature.id);
                    }}
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-300 text-left cursor-pointer group",
                      isActive
                        ? "bg-zinc-200/70 text-zinc-900"
                        : "text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600"
                    )}
                  >
                    <div className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300",
                      isActive ? "bg-blue-500/15 text-blue-500" : "bg-zinc-200/60 text-zinc-400"
                    )}>
                      <HugeiconsIcon icon={feature.icon} size={15} strokeWidth={1.8} />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className={cn(
                        "text-sm font-medium tracking-tight truncate transition-colors duration-300",
                        isActive ? "text-zinc-900" : "text-zinc-400"
                      )}>
                        {feature.label}
                      </span>
                      {isActive && (
                        <span className="text-zinc-400 text-xs truncate">{feature.description}</span>
                      )}
                    </div>
                    {isActive && (
                      <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                    )}
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right — image cards */}
      <div className="flex-1 h-full relative bg-white flex flex-col items-center justify-center overflow-hidden border-l border-zinc-200 gap-4 py-6">

        {/* Active category name */}
        <AnimatePresence mode="wait">
          <CategoryTitle key={features[currentIndex].id} text={features[currentIndex].label.toUpperCase()} />
        </AnimatePresence>

        <div className="relative w-[55%] aspect-[3/4] flex items-center justify-center">
          {features.map((feature, index) => {
            const status = getCardStatus(index);
            const isActive = status === "active";
            const isPrev = status === "prev";
            const isNext = status === "next";

            return (
              <motion.div
                key={feature.id}
                initial={false}
                animate={{
                  x: isActive ? 0 : isPrev ? -60 : isNext ? 60 : 0,
                  scale: isActive ? 1 : isPrev || isNext ? 0.85 : 0.7,
                  opacity: isActive ? 1 : isPrev || isNext ? 0.35 : 0,
                  rotate: isPrev ? -4 : isNext ? 4 : 0,
                  zIndex: isActive ? 20 : isPrev || isNext ? 10 : 0,
                  pointerEvents: isActive ? "auto" : "none",
                }}
                transition={{ type: "spring", stiffness: 260, damping: 25, mass: 0.8 }}
                className="absolute inset-0 rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-50 origin-center cursor-pointer shadow-sm"
                onClick={() => isActive && onSelect && onSelect(feature.id)}
              >
                {feature.id === "tools" ? (
                  <div className="absolute inset-0 flex items-center justify-center bg-white px-3 py-4">
                    <ToolsLogoCarousel variant="compact" className="w-full max-w-md" />
                  </div>
                ) : feature.id === "hobbies" ? (
                  <div className="absolute inset-0 flex items-center justify-center bg-white px-2 py-4">
                    <HobbiesMarquee className="w-full max-w-md" />
                  </div>
                ) : feature.id === "stats" ? (
                  <StatsMarquee />
                ) : feature.id === "experience" ? (
                  <ExperienceMarquee />
                ) : feature.id === "studies" ? (
                  <EducationMarquee />
                ) : null}

                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="absolute inset-x-0 bottom-0 p-5 pt-16 bg-gradient-to-t from-white/95 via-white/50 to-transparent flex flex-col justify-end pointer-events-none"
                    >
                      <p className="text-zinc-700 font-medium text-sm leading-snug">
                        {feature.description}
                      </p>
                      {onSelect && (
                        <span className="text-zinc-400 text-xs mt-1">{m.carousel.clickExplore}</span>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
