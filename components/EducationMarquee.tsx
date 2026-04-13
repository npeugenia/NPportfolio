"use client";

import { cn } from "@/lib/utils";

const DEGREES = [
  {
    degree: "MSc AI & Business",
    school: "Eugenia School — Paris",
    period: "2024 — 2026",
  },
  {
    degree: "Bachelor in Business",
    school: "PPA Business School — Paris",
    period: "2021 — 2024",
  },
];

export default function EducationMarquee({ className }: { className?: string }) {
  return (
    <div className={cn("absolute inset-0 flex flex-col items-center justify-center gap-4 overflow-hidden bg-white px-6", className)}>
      {DEGREES.map((d) => (
        <div key={d.degree} className="flex flex-col items-center gap-1">
          <span className="chrome-text text-base font-bold tracking-tight leading-none text-center">
            {d.degree}
          </span>
          <span className="text-[11px] text-zinc-500 font-medium text-center">
            {d.school}
          </span>
          <span className="text-[10px] text-zinc-400 tracking-wider">
            {d.period}
          </span>
        </div>
      ))}
    </div>
  );
}
