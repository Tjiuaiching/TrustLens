import type { Dispatch } from "react";
import type { AnalysisMode, AnalysisResult } from "../types/analysis";
import type { Example } from "../data/examples";

export interface AnalyzerSession {
  text: string;
  scope: "full" | "excerpt";
  example: string;
  result: AnalysisResult | null;
  view: "editor" | "results";
  revision: number;
  wasReset: boolean;
}
export type SessionEvent = { mode: AnalysisMode } & (
  | { type: "text"; text: string }
  | { type: "scope"; scope: AnalyzerSession["scope"] }
  | { type: "example"; example: Example }
  | { type: "analyzed"; result: AnalysisResult }
  | { type: "edit" }
  | { type: "show-results" }
  | { type: "start" }
  | { type: "fresh" }
);
export interface SessionContext {
  sessions: Record<AnalysisMode, AnalyzerSession>;
  dispatch: Dispatch<SessionEvent>;
}
export function newSession(): AnalyzerSession {
  return {
    text: "",
    scope: "full",
    example: "",
    result: null,
    view: "editor",
    revision: 0,
    wasReset: false,
  };
}
export function initialSessions(): SessionContext["sessions"] {
  return { scam: newSession(), privacy: newSession() };
}
export function isStale(session: AnalyzerSession): boolean {
  return Boolean(
    session.result &&
    (session.text !== session.result.originalText ||
      session.scope !== session.result.scope),
  );
}
export function sessionReducer(
  sessions: SessionContext["sessions"],
  event: SessionEvent,
): SessionContext["sessions"] {
  const current = sessions[event.mode];
  let next: AnalyzerSession;
  switch (event.type) {
    case "text":
      next = { ...current, text: event.text, example: "", wasReset: false };
      break;
    case "scope":
      next = { ...current, scope: event.scope };
      break;
    case "example":
      next = {
        ...current,
        text: event.example.text,
        scope: event.example.scope ?? "full",
        example: event.example.id,
        wasReset: false,
      };
      break;
    case "analyzed":
      next = {
        ...current,
        result: event.result,
        revision: current.revision + 1,
        wasReset: false,
        view: event.result.status === "complete" ? "results" : "editor",
      };
      break;
    case "edit":
      next = { ...current, view: "editor" };
      break;
    case "show-results":
      next =
        current.result?.status === "complete"
          ? { ...current, view: "results" }
          : current;
      break;
    case "start":
    case "fresh":
      next = {
        ...newSession(),
        wasReset: event.type === "fresh",
        revision: current.revision + 1,
      };
      break;
  }
  return { ...sessions, [event.mode]: next };
}
