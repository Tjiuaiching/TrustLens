import { LEVELS } from "../rules/categories";
import type { AnalysisResult } from "../types/analysis";
export type MascotState =
  | "empty"
  | "ready"
  | "pending"
  | "insufficient"
  | "few"
  | "zero"
  | "some"
  | "elevated"
  | "high"
  | "reset"
  | "stale";
export type MascotPose =
  | "sleepy"
  | "investigating"
  | "confused"
  | "confident"
  | "suspicious"
  | "alert";
export const MASCOT: Record<
  MascotState,
  { pose: MascotPose; dialogue: string }
> = {
  empty: { pose: "sleepy", dialogue: "Wake me up when there's a mystery!" },
  ready: { pose: "investigating", dialogue: "Ooh, we've got a case!" },
  pending: { pose: "investigating", dialogue: "Let's look for clues..." },
  insufficient: {
    pose: "confused",
    dialogue: "Hmm... I might need a little more context.",
  },
  few: {
    pose: "confident",
    dialogue: "Not many clues this time. Stay alert, though!",
  },
  zero: {
    pose: "investigating",
    dialogue: "Not many clues this time. Stay alert, though!",
  },
  some: { pose: "suspicious", dialogue: "Something feels a little off..." },
  elevated: {
    pose: "suspicious",
    dialogue: "Hmm, these clues deserve a closer look.",
  },
  high: { pose: "alert", dialogue: "Wait! Let's double-check before you act." },
  reset: { pose: "sleepy", dialogue: "Ready for our next case?" },
  stale: {
    pose: "investigating",
    dialogue: "New clues! Let's take another look.",
  },
};
const CONCERN_STATES: MascotState[] = ["few", "some", "elevated", "high"];
export function mascotState({
  text,
  result,
  stale = false,
  busy = false,
  wasReset = false,
}: {
  text: string;
  result: AnalysisResult | null;
  stale?: boolean;
  busy?: boolean;
  wasReset?: boolean;
}): MascotState {
  if (busy) return "pending";
  if (!text.trim()) return wasReset ? "reset" : "empty";
  if (stale) return "stale";
  if (!result) return "ready";
  if (result.status !== "complete") return "insufficient";
  if (result.score === 0) return "zero";
  // Use the engine's classifications, not a second set of score thresholds.
  return (
    CONCERN_STATES[LEVELS.findIndex((level) => level.label === result.level)] ??
    "insufficient"
  );
}
export const MASCOT_DIMENSIONS: Record<MascotPose, [number, number]> = {
  sleepy: [1536, 1024],
  confused: [1312, 1199],
  confident: [1334, 1179],
  alert: [1312, 1199],
  investigating: [1357, 1159],
  suspicious: [1312, 1199],
};
