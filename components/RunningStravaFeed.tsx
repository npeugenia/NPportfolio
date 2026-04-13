"use client";

import { FaRunning } from "react-icons/fa";
import { useLocale } from "@/lib/i18n/locale-context";

const STRAVA_ORANGE = "#FC4C02";

function parseRunTimeToSeconds(time: string): number {
  const parts = time.split(":").map((n) => Number(n));
  if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  if (parts.length === 2 && parts.every((n) => !Number.isNaN(n))) {
    return parts[0] * 60 + parts[1];
  }
  return 0;
}

function formatPace(secPerKm: number): string {
  if (!Number.isFinite(secPerKm) || secPerKm <= 0) return "—";
  const m = Math.floor(secPerKm / 60);
  const s = Math.round(secPerKm % 60);
  return `${m}:${s.toString().padStart(2, "0")}/km`;
}

function formatDistanceKm(km: number): string {
  if (Number.isInteger(km)) return `${km}`;
  return km.toFixed(1);
}

export default function RunningStravaFeed() {
  const { m } = useLocale();
  const h = m.hobby;

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
      <header className="flex items-center gap-3 border-b border-zinc-800 bg-zinc-900 px-4 py-3.5">
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
          style={{ backgroundColor: STRAVA_ORANGE }}
        >
          <FaRunning className="h-4 w-4 text-white" aria-hidden />
        </div>
        <div className="min-w-0">
          <p className="text-[13px] font-semibold tracking-tight text-white">{h.runningFeedTitle}</p>
          <p className="text-[10px] text-zinc-500">{h.runningFeedKicker}</p>
        </div>
      </header>

      <ul className="divide-y divide-zinc-100">
        {h.runningTimes.map((row, index) => {
          const totalSec = parseRunTimeToSeconds(row.time);
          const paceSecPerKm = totalSec > 0 ? totalSec / row.distanceKm : 0;

          return (
            <li key={index} className="bg-white p-4 sm:p-5">
              <div className="mb-3 flex items-start justify-between gap-3">
                <div className="flex min-w-0 gap-3">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: `${STRAVA_ORANGE}18` }}
                  >
                    <FaRunning className="h-5 w-5" style={{ color: STRAVA_ORANGE }} aria-hidden />
                  </div>
                  <div className="min-w-0 pt-0.5">
                    <p
                      className="text-[10px] font-bold uppercase tracking-wider"
                      style={{ color: STRAVA_ORANGE }}
                    >
                      {h.runningRunType}
                    </p>
                    <h3 className="text-[15px] font-semibold leading-snug text-zinc-900">{row.label}</h3>
                  </div>
                </div>
                <span
                  className="shrink-0 rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide"
                  style={{ color: STRAVA_ORANGE, backgroundColor: `${STRAVA_ORANGE}14` }}
                >
                  {h.runningPrBadge}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 rounded-xl bg-zinc-50 px-2 py-3 sm:gap-4 sm:px-3">
                <div className="text-center">
                  <p className="text-[9px] font-semibold uppercase tracking-wider text-zinc-400">
                    {h.runningStatDistance}
                  </p>
                  <p className="mt-1 text-base font-semibold tabular-nums text-zinc-900 sm:text-lg">
                    {formatDistanceKm(row.distanceKm)}{" "}
                    <span className="text-xs font-medium text-zinc-500">km</span>
                  </p>
                </div>
                <div className="text-center border-x border-zinc-200/80">
                  <p className="text-[9px] font-semibold uppercase tracking-wider text-zinc-400">
                    {h.runningStatTime}
                  </p>
                  <p className="mt-1 text-base font-semibold tabular-nums text-zinc-900 sm:text-lg">{row.time}</p>
                </div>
                <div className="text-center">
                  <p className="text-[9px] font-semibold uppercase tracking-wider text-zinc-400">
                    {h.runningStatPace}
                  </p>
                  <p className="mt-1 text-sm font-semibold tabular-nums text-zinc-900 sm:text-base">
                    {formatPace(paceSecPerKm)}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
