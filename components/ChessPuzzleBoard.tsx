"use client";

import dynamic from "next/dynamic";
import { useCallback, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { Chess, type Square } from "chess.js";
import type { SquareHandlerArgs } from "react-chessboard";
import type { ChessPuzzle } from "./ChessPuzzles";
import { useLocale } from "@/lib/i18n/locale-context";

function ChessboardLoading() {
  const { m } = useLocale();
  return (
    <div className="flex aspect-square w-full max-w-md items-center justify-center rounded-xl border border-zinc-200 bg-zinc-100 text-xs text-zinc-500">
      {m.chess.loading}
    </div>
  );
}

const Chessboard = dynamic(
  () => import("react-chessboard").then((mod) => mod.Chessboard),
  {
    ssr: false,
    loading: ChessboardLoading,
  }
);

/** Pastilles type Chess.com : cercle plein + glyphes blancs en gras */
const EVAL_BADGE_STYLE = {
  brilliant: { bg: "#2ebdb8", glyph: "!!" },
  blunder: { bg: "#c94c40", glyph: "??" },
} as const;

function MoveEvalBadge({ kind }: { kind: "brilliant" | "blunder" }) {
  const { m } = useLocale();
  const s = EVAL_BADGE_STYLE[kind];
  const aria = kind === "brilliant" ? m.chess.badgeBrilliant : m.chess.badgeBlunder;
  return (
    <span
      className="pointer-events-none absolute top-0.5 right-0.5 z-20 flex h-[21px] w-[21px] shrink-0 select-none items-center justify-center rounded-full sm:top-1 sm:right-1 sm:h-[24px] sm:w-[24px]"
      style={{
        backgroundColor: s.bg,
        boxShadow:
          "0 1px 2px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.22)",
        outline: "1px solid rgba(0,0,0,0.08)",
      }}
      aria-label={aria}
    >
      <span
        className="text-[12px] font-black leading-none text-white sm:text-[14px]"
        style={{
          fontFamily:
            'ui-rounded, system-ui, "Segoe UI", Roboto, "Helvetica Neue", sans-serif',
          letterSpacing: "-0.08em",
          textShadow: "0 1px 1px rgba(0,0,0,0.42)",
        }}
      >
        {s.glyph}
      </span>
    </span>
  );
}

type PlayResult =
  | { kind: "illegal" }
  | { kind: "mate"; next: Chess; from: Square; to: Square }
  | { kind: "wrong"; next: Chess; from: Square; to: Square };

function playPuzzleMove(game: Chess, from: Square, to: Square): PlayResult {
  const candidates = game
    .moves({ verbose: true, square: from })
    .filter((m) => m.to === to);

  if (candidates.length === 0) return { kind: "illegal" };

  for (const cand of candidates) {
    const next = new Chess(game.fen());
    try {
      next.move({
        from: cand.from,
        to: cand.to,
        ...(cand.promotion ? { promotion: cand.promotion } : {}),
      });
    } catch {
      continue;
    }
    if (next.isCheckmate()) {
      return { kind: "mate", next, from, to };
    }
  }

  const cand = candidates[0];
  const next = new Chess(game.fen());
  try {
    next.move({
      from: cand.from,
      to: cand.to,
      ...(cand.promotion ? { promotion: cand.promotion } : {}),
    });
  } catch {
    return { kind: "illegal" };
  }
  return { kind: "wrong", next, from, to };
}

type MoveMark = { kind: "brilliant" | "blunder"; to: Square };

type Props = {
  puzzle: ChessPuzzle;
};

export default function ChessPuzzleBoard({ puzzle }: Props) {
  const { m } = useLocale();
  const [game, setGame] = useState(() => new Chess(puzzle.fen));
  const [solved, setSolved] = useState(false);
  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null);
  const [moveMark, setMoveMark] = useState<MoveMark | null>(null);

  const reset = useCallback(() => {
    setGame(new Chess(puzzle.fen));
    setSolved(false);
    setSelectedSquare(null);
    setMoveMark(null);
  }, [puzzle.fen]);

  const squareStyles = useMemo(() => {
    const styles: Record<string, CSSProperties> = {};
    if (solved || game.turn() !== "w" || !selectedSquare) return styles;

    const onSquare = game.get(selectedSquare);
    if (!onSquare || onSquare.color !== "w") return styles;

    styles[selectedSquare] = {
      backgroundColor: "rgba(250, 204, 21, 0.42)",
      boxShadow: "inset 0 0 0 2px rgba(202, 138, 4, 0.75)",
    };

    const legal = game.moves({ verbose: true, square: selectedSquare });
    for (const m of legal) {
      const target = m.to as Square;
      const capture = !!game.get(target);
      styles[target] = {
        ...(styles[target] ?? {}),
        background: capture
          ? "radial-gradient(circle, rgba(220, 38, 38, 0.5) 72%, transparent 73%)"
          : "radial-gradient(circle, rgba(15, 23, 42, 0.28) 16%, transparent 18%)",
      };
    }

    return styles;
  }, [game, selectedSquare, solved]);

  const squareRenderer = useCallback(
    ({ square, children }: SquareHandlerArgs & { children?: ReactNode }) => (
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          ...(squareStyles[square] ?? {}),
        }}
      >
        {children}
        {moveMark?.to === square ? (
          <MoveEvalBadge kind={moveMark.kind === "blunder" ? "blunder" : "brilliant"} />
        ) : null}
      </div>
    ),
    [squareStyles, moveMark]
  );

  const whiteToMove = game.turn() === "w";

  const onPieceDrop = useCallback(
    ({
      sourceSquare,
      targetSquare,
    }: {
      sourceSquare: string;
      targetSquare: string | null;
    }) => {
      if (solved || !targetSquare || !whiteToMove) return false;

      const from = sourceSquare as Square;
      const to = targetSquare as Square;
      const result = playPuzzleMove(game, from, to);

      if (result.kind === "illegal") return false;

      if (result.kind === "mate") {
        setGame(result.next);
        setSolved(true);
        setMoveMark({ kind: "brilliant", to: result.to });
        setSelectedSquare(null);
        return true;
      }

      setGame(result.next);
      setMoveMark({ kind: "blunder", to: result.to });
      setSelectedSquare(null);
      return true;
    },
    [game, solved, whiteToMove]
  );

  const onSquareClick = useCallback(
    ({ square, piece }: { square: string; piece: { pieceType: string } | null }) => {
      if (solved || !whiteToMove) return;

      const sq = square as Square;

      if (!selectedSquare) {
        if (piece?.pieceType.startsWith("w")) {
          setSelectedSquare(sq);
        }
        return;
      }

      if (selectedSquare === sq) {
        setSelectedSquare(null);
        return;
      }

      if (piece?.pieceType.startsWith("w")) {
        setSelectedSquare(sq);
        return;
      }

      const result = playPuzzleMove(game, selectedSquare, sq);

      if (result.kind === "mate") {
        setGame(result.next);
        setSolved(true);
        setMoveMark({ kind: "brilliant", to: result.to });
        setSelectedSquare(null);
        return;
      }

      if (result.kind === "wrong") {
        setGame(result.next);
        setMoveMark({ kind: "blunder", to: result.to });
        setSelectedSquare(null);
        return;
      }

      setSelectedSquare(null);
    },
    [game, selectedSquare, solved, whiteToMove]
  );

  return (
    <div className="flex flex-col gap-3">
      {solved && (
        <p
          className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-center text-[11px] font-medium text-emerald-900"
          role="status"
        >
          {m.chess.solved}
        </p>
      )}

      <div className="mx-auto w-full max-w-lg overflow-hidden rounded-xl border border-zinc-200 shadow-sm">
        <div className="aspect-square w-full">
          <Chessboard
            options={{
              id: `puzzle-${puzzle.id}`,
              position: game.fen(),
              boardOrientation: "white",
              squareStyles,
              squareRenderer,
              allowDragging: !solved && whiteToMove,
              canDragPiece: ({ piece }) =>
                !solved && whiteToMove && piece.pieceType.startsWith("w"),
              onPieceDrag: () => {
                setSelectedSquare(null);
              },
              onPieceDrop: onPieceDrop,
              onSquareClick: onSquareClick,
            }}
          />
        </div>
      </div>

      <div className="flex flex-col items-center justify-center gap-2 sm:flex-row sm:flex-wrap">
        <button
          type="button"
          onClick={reset}
          className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-[11px] font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
        >
          {m.chess.reset}
        </button>
        <p className="max-w-md text-center text-[10px] leading-relaxed text-zinc-400">
          {m.chess.hint}
        </p>
      </div>
    </div>
  );
}
