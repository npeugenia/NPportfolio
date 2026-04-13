import type { IconType } from "react-icons";
import { GiPianoKeys, GiRaceCar, GiSoccerBall, GiChessKnight, GiBoxingGlove } from "react-icons/gi";
import { FaRunning } from "react-icons/fa";

export type HobbyId =
  | "motorsports"
  | "chess"
  | "running"
  | "piano"
  | "soccer"
  | "boxing";

export type HobbyItem = {
  id: HobbyId;
  Icon: IconType;
  color: string;
  /** Sous-titre optionnel (Elo, semi-marathon) — clés i18n via hobby.* */
  subKey?: "chessElo" | "runningSub";
};

export const HOBBIES: HobbyItem[] = [
  { id: "motorsports", Icon: GiRaceCar, color: "#dc2626" },
  { id: "chess", Icon: GiChessKnight, color: "#78716c", subKey: "chessElo" },
  { id: "running", Icon: FaRunning, color: "#2563eb", subKey: "runningSub" },
  { id: "piano", Icon: GiPianoKeys, color: "#1a1a1a" },
  { id: "soccer", Icon: GiSoccerBall, color: "#16a34a" },
  { id: "boxing", Icon: GiBoxingGlove, color: "#b91c1c" },
];
