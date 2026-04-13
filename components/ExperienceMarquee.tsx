"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";

const JOBS = [
  {
    company: "EGERIE Software",
    role: "Account Manager",
    period: "Jan 2025 — Now",
    kpis: [
      { value: "375K €", label: "Pipeline" },
      { value: "170K €", label: "Revenue" },
      { value: "50K €", label: "Upsell" },
      { value: "25+", label: "Meetings/mo" },
    ],
  },
  {
    company: "Cryptominers France",
    role: "Account Manager",
    period: "Sep 2023 — Nov 2024",
    kpis: [
      { value: "200K €+", label: "Revenue" },
      { value: "Full-Cycle", label: "Sales" },
      { value: "CRM", label: "Automation" },
      { value: "B2B · B2C", label: "Segments" },
    ],
  },
  {
    company: "Kyze Consulting",
    role: "Wealth Manager",
    period: "Aug 2022 — Sep 2023",
    kpis: [
      { value: "600K €", label: "Transactions" },
      { value: "19", label: "Clients" },
      { value: "5 Deals", label: "Real Estate" },
      { value: "SCPI · LMNP", label: "Strategies" },
    ],
  },
];

export default function ExperienceMarquee({ className }: { className?: string }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % JOBS.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const job = JOBS[index];

  return (
    <div className={cn("absolute inset-0 flex flex-col items-center justify-center overflow-hidden bg-white", className)}>
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, rotateY: 90, scale: 0.85 }}
          animate={{ opacity: 1, rotateY: 0, scale: 1 }}
          exit={{ opacity: 0, rotateY: -90, scale: 0.85 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="flex flex-col items-center gap-3 px-6"
          style={{ perspective: 800 }}
        >
          <span className="chrome-text text-xl font-bold tracking-tight leading-none text-center">
            {job.company}
          </span>
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-zinc-500 font-medium">{job.role}</span>
            <span className="text-zinc-300">·</span>
            <span className="text-[11px] text-zinc-400">{job.period}</span>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-1">
            {job.kpis.map((kpi) => (
              <div
                key={kpi.label}
                className="flex flex-col items-center rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 min-w-[80px]"
              >
                <span className="chrome-text text-base font-bold leading-none tracking-tight">
                  {kpi.value}
                </span>
                <span className="text-[9px] text-zinc-400 uppercase tracking-wider font-medium mt-1">
                  {kpi.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Dots */}
      <div className="absolute bottom-4 flex gap-1.5">
        {JOBS.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              i === index ? "w-5 bg-zinc-400" : "w-1.5 bg-zinc-200"
            )}
          />
        ))}
      </div>
    </div>
  );
}
