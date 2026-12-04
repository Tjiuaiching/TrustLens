import { useLanguage } from "../i18n/context";
import { useRef, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { AlertCircle, FileText, ScanText } from "lucide-react";
import type { AnalysisMode } from "../types/analysis";
import { EXAMPLES } from "../data/examples";
import { analyze } from "../engines/analyze";
import { isStale, type SessionContext } from "../utils/analyzerSession";
import { mascotState } from "../utils/mascot";
import { AnalysisOverview } from "../components/AnalysisOverview";
import { AnalyzerInput } from "../components/AnalyzerInput";
import { Results } from "../components/Results";
import { SherpawMascot } from "../components/SherpawMascot";
import { localizeResult } from "../i18n/presentation";

export function Analyzer({ mode }: { mode: AnalysisMode }) {
  const { t, locale } = useLanguage();
  const { sessions, dispatch } = useOutletContext<SessionContext>();
  const session = sessions[mode];
  const { text, scope, result, view } = session;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<
    "" | "analyzer.emptyError" | "analyzer.runError"
  >("");
  const displayedResult = result ? localizeResult(result, locale) : null;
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
      setError("analyzer.emptyError");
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
      setError("analyzer.runError");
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
            {mode === "scam" ? t("nav.scam") : t("nav.privacy")}
          </p>
          <h1>
            {complete && view === "results"
              ? t("analyzer.workspace")
              : mode === "scam"
                ? t("analyzer.message")
                : t("analyzer.policy")}
          </h1>
        </div>
      </header>
      <div className="sr-only" role="status" aria-live="polite">
        {busy
          ? t("input.pending")
          : stale
            ? t("analyzer.changed")
            : result
              ? result.score === null
                ? t("analyzer.completedNoScore")
                : t("analyzer.completed", {
                    level: displayedResult?.level ?? "",
                    score: result.score,
                  })
              : ""}
      </div>
      {(!complete || view === "editor") && (
        <div className="case-editor">
          {complete && (
            <div className={`editing-notice ${stale ? "is-stale" : ""}`}>
              <AlertCircle size={18} />
              <p>
                {stale ? t("analyzer.editDirty") : t("analyzer.editCurrent")}
              </p>
              <button
                className="text-button"
                onClick={() => dispatch({ mode, type: "show-results" })}
              >
                {stale ? t("analyzer.previous") : t("analyzer.return")}
              </button>
            </div>
          )}
          <div className="case-editor-grid">
            <AnalyzerInput
              mode={mode}
              session={session}
              busy={busy}
              error={error ? t(error) : ""}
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
              aria-label={t("actions.title")}
              aria-busy={busy}
            >
              <SherpawMascot state={state} priority />
              {result && result.status !== "complete" && !stale ? (
                <div className="context-feedback">
                  <h2 ref={feedbackHeading} tabIndex={-1}>
                    {t("analyzer.context")}
                  </h2>
                  <p>{displayedResult?.summary}</p>
                  <strong>{t("analyzer.noScore")}</strong>
                </div>
              ) : (
                <p className="companion-help">
                  {stale
                    ? t("analyzer.editDirty")
                    : t(`analyzer.instructions.${mode}`)}
                </p>
              )}
              <Link to="/methodology" className="inline-methodology">
                {t("method.how")}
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
    </div>
  );
}
