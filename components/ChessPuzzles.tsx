"use client";

import ChessPuzzleBoard from "./ChessPuzzleBoard";
import { useLocale } from "@/lib/i18n/locale-context";

export type ChessPuzzle = {
  id: string;
  fen: string;
};

export const CHESS_PUZZLES: ChessPuzzle[] = [
  {
    id: "mat-en-1-ex1",
    fen: "1r3b2/2nR4/2pPn1kp/1p2PN2/6P1/7P/r7/2B1R1K1 w - - 0 1",
  },
];

export default function ChessPuzzles() {
  const { m } = useLocale();

  return (
    <div className="flex flex-col gap-4">
      {CHESS_PUZZLES.map((p) => {
        const turn = p.fen.split(" ")[1];
        const sideLabel =
          turn === "w" ? m.chess.puzzle1.sideWhite : m.chess.puzzle1.sideBlack;

        return (
          <article
            key={p.id}
            className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50/80 shadow-sm"
          >
            <div className="border-b border-zinc-200 bg-white px-4 py-3 sm:px-5 sm:py-4">
              <h3 className="text-sm font-semibold text-zinc-900">{m.chess.puzzle1.title}</h3>
              <p className="mt-1 text-xs text-zinc-500">{m.chess.puzzle1.objective}</p>
              <p className="mt-0.5 text-[11px] text-zinc-400">
                {m.chess.puzzle1.sideLabel}{" "}
                <span className="font-medium text-zinc-600">{sideLabel}</span>
              </p>
            </div>

            <div className="px-3 py-4 sm:px-5 sm:py-5">
              <ChessPuzzleBoard puzzle={p} />
            </div>
          </article>
        );
      })}
    </div>
  );
}
