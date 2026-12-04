import type { MouseEvent } from "react";
import type { AnalysisMode } from "../types/analysis";
import type { SessionContext } from "./analyzerSession";

/** Explicit Home entry; modified clicks keep the current tab's case intact. */
export function startInvestigation(
  event: MouseEvent<HTMLAnchorElement>,
  dispatch: SessionContext["dispatch"],
  mode: AnalysisMode,
) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.altKey ||
    event.ctrlKey ||
    event.shiftKey
  )
    return;
  dispatch({ mode, type: "start" });
}
