import { useRef, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { AlertCircle, FileText, LockKeyhole, ScanText } from "lucide-react";
import type { AnalysisMode } from "../types/analysis";
import { EXAMPLES } from "../data/examples";
import { analyze } from "../engines/analyze";
import { isStale, type SessionContext } from "../utils/analyzerSession";
import { mascotState } from "../utils/mascot";
import { AnalysisOverview } from "../components/AnalysisOverview";
import { AnalyzerInput } from "../components/AnalyzerInput";
import { Results } from "../components/Results";
import { SherpawMascot } from "../components/SherpawMascot";

export function Analyzer({ mode }: { mode: AnalysisMode }) {
  const { sessions, dispatch } = useOutletContext<SessionContext>();
  const session = sessions[mode];
  const { text, scope, result, view } = session;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const input = useRef<HTMLTextAreaElement>(null);
  const overviewHeading = useRef<HTMLHeadingElement>(null);
  const feedbackHeading = useRef<HTMLHeadingElement>(null);
  const stale = isStale(session);
  const complete = result?.status === "complete";
  const state = mascotState({
    text,
    result,
    stale,
    busy,
    wasReset: session.wasReset,
  });
  const Icon = mode === "scam" ? ScanText : FileText;
  const focusEditor = () => requestAnimationFrame(() => input.current?.focus());
  const fresh = () => {
    dispatch({ mode, type: "fresh" });
    setError("");
    focusEditor();
  };
  const edit = () => {
    dispatch({ mode, type: "edit" });
    focusEditor();
  };
  const run = async () => {
    if (busy) return;
    setError("");
    if (!text.trim()) {
      setError("Paste text or load a fictional example first.");
      focusEditor();
      return;
    }
    setBusy(true);
    // Preserve the existing one-frame yield. There is no artificial delay or remote processing.
    await new Promise<void>((resolve) =>
      requestAnimationFrame(() => resolve()),
    );
    try {
      const next = analyze({ text, mode, scope });
      dispatch({ mode, type: "analyzed", result: next });
      requestAnimationFrame(() =>
        (next.status === "complete"
          ? overviewHeading.current
          : feedbackHeading.current
        )?.focus(),
      );
    } catch {
      setError(
        "The analysis could not finish. Try a shorter excerpt. Your text has not been uploaded.",
      );
      dispatch({ mode, type: "edit" });
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="page-width case-page">
      <header className="case-page-heading">
        <div>
          <p className="eyebrow">
            <Icon size={16} />
            {mode === "scam" ? "Scam analyzer" : "Privacy analyzer"}
          </p>
          <h1>
            {complete && view === "results"
              ? "Investigation workspace"
              : mode === "scam"
                ? "Check a message."
                : "Review a privacy policy."}
          </h1>
        </div>
        <span className="case-local">
          <LockKeyhole size={15} /> Local analysis · no account required
        </span>
      </header>
      <div className="sr-only" role="status" aria-live="polite">
        {busy
          ? "Analysis in progress"
          : stale
            ? "Input changed. The previous analysis is out of date."
            : result
              ? `Analysis finished. ${result.level}. ${result.score === null ? "No score assigned." : `Score ${result.score} out of 100.`}`
              : ""}
      </div>
      {(!complete || view === "editor") && (
        <div className="case-editor">
          {complete && (
            <div className={`editing-notice ${stale ? "is-stale" : ""}`}>
              <AlertCircle size={18} />
              <p>
                {stale
                  ? "Input or scope changed. Analyze again to update the score and evidence."
                  : "Your previous analysis is kept while you edit."}
              </p>
              <button
                className="text-button"
                onClick={() => dispatch({ mode, type: "show-results" })}
              >
                {stale ? "View previous analysis" : "Return to analysis"}
              </button>
            </div>
          )}
          <div className="case-editor-grid">
            <AnalyzerInput
              mode={mode}
              session={session}
              busy={busy}
              error={error}
              inputRef={input}
              onText={(value) => {
                dispatch({ mode, type: "text", text: value });
                setError("");
              }}
              onScope={(value) =>
                dispatch({ mode, type: "scope", scope: value })
              }
              onExample={(id) => {
                const example = EXAMPLES.find(
                  (e) => e.id === id && e.mode === mode,
                );
                if (example) {
                  dispatch({ mode, type: "example", example });
                  setError("");
                }
              }}
              onClear={fresh}
              onRun={() => void run()}
            />
            <section
              className="case-companion"
              aria-label="Analysis guidance"
              aria-busy={busy}
            >
              <SherpawMascot state={state} priority />
              {result && result.status !== "complete" && !stale ? (
                <div className="context-feedback">
                  <h2 ref={feedbackHeading} tabIndex={-1}>
                    More context needed
                  </h2>
                  <p>{result.summary}</p>
                  <strong>No score has been assigned.</strong>
                </div>
              ) : (
                <p className="companion-help">
                  {stale
                    ? "When you’re ready, analyze again. The previous result remains linked to its original text."
                    : "Paste a complete message or policy, or try a fictional example. Every observation will point to the words behind it."}
                </p>
              )}
              <Link to="/methodology" className="inline-methodology">
                How the rules work
              </Link>
            </section>
          </div>
        </div>
      )}
      {complete && (
        <div
          hidden={view !== "results"}
          className="completed-case"
          aria-busy={busy}
        >
          {view === "results" && (
            <AnalysisOverview
              result={result}
              state={state}
              stale={stale}
              busy={busy}
              onEdit={edit}
              onFresh={fresh}
              onAnalyze={() => void run()}
              headingRef={overviewHeading}
            />
          )}
          <Results key={session.revision} result={result} stale={stale} />
        </div>
      )}
      <p className="case-page-boundary">
        {mode === "scam"
          ? "Pattern detection does not verify identity or link safety."
          : "Concern scoring does not determine legal compliance."}{" "}
        <Link to="/about">About & privacy</Link>
      </p>
    </div>
  );
}
