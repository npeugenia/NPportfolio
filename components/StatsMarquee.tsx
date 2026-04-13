"use client";

import { cn } from "@/lib/utils";

const STATS = [
  { label: "Revenue influence", value: "170K €" },
  { label: "Pipeline", value: "375K €" },
  { label: "Upsell closed", value: "50K €" },
  { label: "Deal size", value: "6 500 €" },
  { label: "Client growth", value: "+35%" },
  { label: "ARR managed", value: "350K €" },
  { label: "Expansion", value: "+80K €" },
  { label: "Max churn", value: "< 8%" },
  { label: "Accounts", value: "48" },
  { label: "NRR", value: "≈ 123%" },
  { label: "Meetings/mo", value: "25+" },
  { label: "Secured ARR", value: "323K €" },
];

type Props = { className?: string };

export default function StatsMarquee({ className }: Props) {
  return (
    <div className={cn("absolute inset-0 flex flex-col justify-center overflow-hidden bg-white", className)}>
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-white to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-white to-transparent" />

      {/* Row 1 — left */}
      <div className="overflow-hidden mb-2">
        <div className="flex w-max animate-stats-row-left">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 gap-3 pr-3">
              {STATS.slice(0, 6).map((s) => (
                <div
                  key={`${dup}-${s.label}`}
                  className="flex shrink-0 items-center gap-2.5 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5"
                >
                  <span className="chrome-text text-xl font-bold leading-none tracking-tight">{s.value}</span>
                  <span className="text-[10px] text-zinc-400 uppercase tracking-wider font-medium leading-tight whitespace-nowrap">{s.label}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 — right */}
      <div className="overflow-hidden mb-2">
        <div className="flex w-max animate-stats-row-right">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 gap-3 pr-3">
              {STATS.slice(6).map((s) => (
                <div
                  key={`${dup}-${s.label}`}
                  className="flex shrink-0 items-center gap-2.5 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5"
                >
                  <span className="chrome-text text-xl font-bold leading-none tracking-tight">{s.value}</span>
                  <span className="text-[10px] text-zinc-400 uppercase tracking-wider font-medium leading-tight whitespace-nowrap">{s.label}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Row 3 — left (repeat shuffled) */}
      <div className="overflow-hidden">
        <div className="flex w-max animate-stats-row-left" style={{ animationDuration: "30s" }}>
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 gap-3 pr-3">
              {[...STATS].reverse().slice(0, 6).map((s) => (
                <div
                  key={`${dup}-r-${s.label}`}
                  className="flex shrink-0 items-center gap-2.5 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5"
                >
                  <span className="chrome-text text-xl font-bold leading-none tracking-tight">{s.value}</span>
                  <span className="text-[10px] text-zinc-400 uppercase tracking-wider font-medium leading-tight whitespace-nowrap">{s.label}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
