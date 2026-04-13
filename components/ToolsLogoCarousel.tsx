"use client";

import { cn } from "@/lib/utils";
import { TOOL_LOGOS } from "@/components/tools-logos";

type Props = {
  /** Pleine largeur (vue Tools) ou compact (carte du carousel). */
  variant?: "full" | "compact";
  className?: string;
};

export default function ToolsLogoCarousel({ variant = "full", className }: Props) {
  const isCompact = variant === "compact";
  const fadeFrom = "from-white";
  const gap = isCompact ? "gap-7 md:gap-8" : "gap-10 md:gap-12";
  const box = isCompact
    ? "h-14 w-14 md:h-16 md:w-16 rounded-2xl p-2.5"
    : "h-[4.5rem] w-[4.5rem] md:h-24 md:w-24 rounded-2xl md:rounded-3xl p-3 md:p-4";
  const iconClass = isCompact
    ? "h-9 w-9 md:h-10 md:w-10"
    : "h-12 w-12 md:h-14 md:w-14";
  const label = isCompact ? "text-[10px] md:text-xs" : "text-xs md:text-sm";
  const cell = isCompact ? "w-[92px] md:w-[104px]" : "w-[108px] md:w-[132px]";

  return (
    <div
      className={cn("relative mx-auto w-full max-w-full select-none", className)}
      aria-label="Outils et logiciels utilisés"
    >
      <div
        className={cn(
          "pointer-events-none absolute inset-y-0 left-0 z-10 w-12 md:w-20",
          "bg-gradient-to-r to-transparent",
          fadeFrom
        )}
      />
      <div
        className={cn(
          "pointer-events-none absolute inset-y-0 right-0 z-10 w-12 md:w-20",
          "bg-gradient-to-l to-transparent",
          fadeFrom
        )}
      />

      <div className="overflow-hidden py-1">
        <div className="flex w-max animate-tools-marquee hover:[animation-play-state:paused]">
          {[0, 1].map((dup) => (
            <div key={dup} className={cn("flex shrink-0 items-stretch", gap, "pr-10 md:pr-14")}>
              {TOOL_LOGOS.map((tool) => {
                const Icon = tool.Icon;
                return (
                  <div
                    key={`${dup}-${tool.name}`}
                    className={cn("flex shrink-0 flex-col items-center gap-2 md:gap-2.5", cell)}
                  >
                    <div
                      className={cn(
                        "flex shrink-0 items-center justify-center border border-zinc-200 bg-zinc-50 shadow-sm",
                        box
                      )}
                    >
                      <Icon
                        className={cn(iconClass, "shrink-0")}
                        style={{ color: tool.color }}
                        aria-hidden
                      />
                    </div>
                    <span
                      className={cn(
                        "max-w-full truncate text-center font-medium leading-tight text-zinc-400",
                        label
                      )}
                      title={tool.name}
                    >
                      {tool.name}
                    </span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
