"use client";

import { useLocale } from "@/lib/i18n/locale-context";
import type { Locale } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";

export default function LanguageToggle({ className }: { className?: string }) {
  const { locale, setLocale } = useLocale();

  const btn = (l: Locale, label: string) => (
    <button
      type="button"
      onClick={() => setLocale(l)}
      className={cn(
        "rounded-md px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide transition-colors",
        locale === l
          ? "bg-zinc-900 text-white"
          : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800"
      )}
      aria-pressed={locale === l}
      aria-label={l === "en" ? "English" : "Français"}
    >
      {label}
    </button>
  );

  return (
    <div
      className={cn(
        "inline-flex items-center gap-0.5 rounded-lg border border-zinc-200 bg-white/90 p-0.5 shadow-sm backdrop-blur-sm",
        className
      )}
      role="group"
      aria-label="Language"
    >
      {btn("en", "EN")}
      {btn("fr", "FR")}
    </div>
  );
}
