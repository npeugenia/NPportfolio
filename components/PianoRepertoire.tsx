"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale } from "@/lib/i18n/locale-context";

export type PianoPiece = {
  title: string;
  artist: string;
  /** Requête de recherche iTunes (sinon titre + artiste, nettoyés) */
  itunesSearch?: string;
};

const PIECES: PianoPiece[] = [
  { title: "When I Was Your Man", artist: "Bruno Mars" },
  { title: "Starboy", artist: "The Weeknd ft. Daft Punk", itunesSearch: "Starboy The Weeknd Daft Punk" },
  {
    title: "Snow in Summer",
    artist: "NieR: Automata — Keiichi Okabe / MONACA",
    itunesSearch: "Snow in Summer NieR Automata",
  },
  {
    title: "Vogel im Käfig (piano)",
    artist: "Attack on Titan OST — Hiroyuki Sawano",
    itunesSearch: "Vogel im Käfig Hiroyuki Sawano",
  },
  { title: "Runaway", artist: "Kanye West", itunesSearch: "Runaway Kanye West My Beautiful Dark Twisted Fantasy" },
];

function pieceKey(p: PianoPiece) {
  return `${p.title}::${p.artist}`;
}

async function fetchItunesPreviewUrl(search: string): Promise<string | null> {
  const term = encodeURIComponent(search.trim());
  const url = `https://itunes.apple.com/search?term=${term}&media=music&entity=song&limit=10&country=FR`;
  const res = await fetch(url);
  if (!res.ok) return null;
  const data = (await res.json()) as { results?: { previewUrl?: string }[] };
  const first = data.results?.find((r) => r.previewUrl);
  return first?.previewUrl ?? null;
}

export default function PianoRepertoire() {
  const { m } = useLocale();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const urlCache = useRef<Record<string, string>>({});

  const [playingKey, setPlayingKey] = useState<string | null>(null);
  const [loadingKey, setLoadingKey] = useState<string | null>(null);
  const [errorKey, setErrorKey] = useState<string | null>(null);

  const stop = useCallback(() => {
    const a = audioRef.current;
    if (a) {
      a.pause();
      a.currentTime = 0;
    }
    setPlayingKey(null);
  }, []);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const togglePlay = useCallback(
    async (piece: PianoPiece) => {
      const key = pieceKey(piece);
      setErrorKey(null);

      if (playingKey === key) {
        stop();
        return;
      }

      stop();

      let previewUrl = urlCache.current[key];
      if (!previewUrl) {
        setLoadingKey(key);
        const q =
          piece.itunesSearch ??
          `${piece.title} ${piece.artist}`.replace(/—/g, " ").replace(/\s+/g, " ").trim();
        try {
          previewUrl = (await fetchItunesPreviewUrl(q)) ?? "";
        } catch {
          previewUrl = "";
        }
        setLoadingKey(null);
        if (!previewUrl) {
          setErrorKey(key);
          return;
        }
        urlCache.current[key] = previewUrl;
      }

      const audio = new Audio(previewUrl);
      audioRef.current = audio;
      audio.addEventListener("ended", () => {
        setPlayingKey(null);
        audioRef.current = null;
      });
      audio.addEventListener("error", () => {
        setPlayingKey(null);
        setErrorKey(key);
        audioRef.current = null;
      });

      try {
        await audio.play();
        setPlayingKey(key);
      } catch {
        setErrorKey(key);
        audioRef.current = null;
      }
    },
    [playingKey, stop],
  );

  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="text-[11px] text-zinc-400 uppercase tracking-widest font-semibold">
          {m.piano.title}
        </p>
        <p className="text-[10px] text-zinc-400 mt-1 leading-relaxed">
          {m.piano.subtitle}
        </p>
      </div>
      <ul className="flex flex-col gap-0 rounded-2xl border border-zinc-200 bg-zinc-50 px-3 py-2">
        {PIECES.map((piece) => {
          const key = pieceKey(piece);
          const isPlaying = playingKey === key;
          const isLoading = loadingKey === key;
          const hasError = errorKey === key;

          return (
            <li
              key={key}
              className="flex items-start gap-3 border-b border-zinc-200/80 py-3 last:border-0"
            >
              <button
                type="button"
                onClick={() => togglePlay(piece)}
                disabled={isLoading}
                aria-label={
                  isPlaying
                    ? `${m.piano.pause} ${piece.title}`
                    : `${m.piano.playPreview} ${piece.title}`
                }
                className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-sm transition hover:border-zinc-300 hover:bg-zinc-50 disabled:opacity-50 cursor-pointer"
              >
                {isLoading ? (
                  <span className="h-3.5 w-3.5 animate-pulse rounded-full bg-zinc-300" />
                ) : isPlaying ? (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden>
                    <rect x="2" y="1" width="3" height="10" rx="0.5" />
                    <rect x="7" y="1" width="3" height="10" rx="0.5" />
                  </svg>
                ) : (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden>
                    <polygon points="1,0 12,6 1,12" />
                  </svg>
                )}
              </button>
              <div className="min-w-0 flex-1 pt-0.5">
                <span className="text-sm font-medium text-zinc-800">{piece.title}</span>
                <span className="mt-0.5 block text-xs text-zinc-500">{piece.artist}</span>
                {hasError && (
                  <span className="mt-1 block text-[10px] text-amber-600">
                    {m.piano.previewUnavailable}
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
