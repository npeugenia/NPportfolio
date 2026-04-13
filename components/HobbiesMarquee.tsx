"use client";

import { cn } from "@/lib/utils";
import { HOBBIES } from "@/components/hobbies-data";
import { useLocale } from "@/lib/i18n/locale-context";

type Props = {
  className?: string;
};

/**
 * Bandeau défilant des icônes hobbies (carte principale du FeatureCarousel).
 */
export default function HobbiesMarquee({ className }: Props) {
  const { m } = useLocale();
  const gap = "gap-6 md:gap-7";
  const box = "h-12 w-12 md:h-14 md:w-14 rounded-2xl p-2.5";
  const iconClass = "h-8 w-8 md:h-9 md:w-9";
  const label = "text-[10px] md:text-[11px]";
  const cell = "w-[88px] md:w-[100px]";

  return (
    <div
      className={cn("relative mx-auto w-full max-w-full select-none", className)}
      aria-label={m.hobbiesMarquee.aria}
    >
      <div
        className={cn(
          "pointer-events-none absolute inset-y-0 left-0 z-10 w-10 md:w-14",
          "bg-gradient-to-r from-white to-transparent"
        )}
      />
      <div
        className={cn(
          "pointer-events-none absolute inset-y-0 right-0 z-10 w-10 md:w-14",
          "bg-gradient-to-l from-white to-transparent"
        )}
      />

      <div className="overflow-hidden py-2">
        <div className="flex w-max animate-hobbies-marquee hover:[animation-play-state:paused]">
          {[0, 1].map((dup) => (
            <div key={dup} className={cn("flex shrink-0 items-stretch", gap, "pr-8 md:pr-12")}>
              {HOBBIES.map((h) => {
                const Icon = h.Icon;
                const title = m.hobby[h.id];
                const sub =
                  h.subKey != null ? m.hobby[h.subKey] : undefined;
                return (
                  <div
                    key={`${dup}-${h.id}`}
                    className={cn("flex shrink-0 flex-col items-center gap-1.5 md:gap-2", cell)}
                  >
                    <div
                      className={cn(
                        "flex shrink-0 items-center justify-center border border-zinc-200 bg-zinc-50 shadow-sm",
                        box
                      )}
                    >
                      <Icon
                        className={cn(iconClass, "shrink-0")}
                        style={{ color: h.color }}
                        aria-hidden
                      />
                    </div>
                    <span
                      className={cn(
                        "max-w-full truncate text-center font-medium leading-tight text-zinc-500",
                        label
                      )}
                      title={sub ? `${title} — ${sub}` : title}
                    >
                      {title}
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
