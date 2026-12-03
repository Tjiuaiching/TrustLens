import type { Ref } from "react";
import { Link } from "react-router-dom";
import { AlertCircle, PencilLine, RotateCcw } from "lucide-react";
import type { AnalysisResult } from "../types/analysis";
import { mascotState, type MascotState } from "../utils/mascot";
import { SherpawMascot } from "./SherpawMascot";

export function AnalysisOverview({
  result,
  state,
  stale,
  busy,
  onEdit,
  onFresh,
  onAnalyze,
  headingRef,
}: {
  result: AnalysisResult;
  state: MascotState;
  stale: boolean;
  busy: boolean;
  onEdit: () => void;
  onFresh: () => void;
  onAnalyze: () => void;
  headingRef: Ref<HTMLHeadingElement>;
}) {
  const tone = mascotState({ text: result.originalText, result });
  const weighted = result.findings.filter((f) => f.weight > 0).length;
  return (
    <section
      className="case-overview"
      data-tone={tone}
      aria-labelledby="analysis-heading"
    >
      <div className="case-overview-header">
        <p className="eyebrow">
          {stale ? "Previous analysis · out of date" : "Analysis overview"}
        </p>
        <div className="case-controls">
          <button className="text-button" onClick={onEdit} disabled={busy}>
            <PencilLine size={16} /> Edit input
          </button>
          <button className="text-button" onClick={onFresh} disabled={busy}>
            <RotateCcw size={16} /> Start fresh
          </button>
        </div>
      </div>
      {stale && (
        <p className="case-stale" role="status">
          <AlertCircle size={18} />
          <span>
            Input or scope changed. This score and its evidence describe the
            previous version.
          </span>
          <button onClick={onAnalyze} className="text-button" disabled={busy}>
            Analyze edited text
          </button>
        </p>
      )}
      <div className="case-overview-grid">
        <div className="case-score">
          <span>
            {result.mode === "scam" ? "Risk indicator score" : "Concern score"}
          </span>
          <div>
            <strong>{result.score}</strong>
            <span>/ 100</span>
          </div>
          <small>Indicator points, not a probability.</small>
        </div>
        <div className="case-interpretation">
          <h2 id="analysis-heading" ref={headingRef} tabIndex={-1}>
            {result.level}
          </h2>
          <p>{result.summary}</p>
          <div className="case-metadata">
            <span>
              {weighted} weighted findings · {result.findings.length}{" "}
              observations
            </span>
            <span>
              {result.language === "mixed"
                ? "EN + ID"
                : result.language === "id"
                  ? "Indonesian"
                  : "English"}
              {result.mode === "privacy"
                ? ` · ${result.scope === "excerpt" ? "Partial excerpt" : "Full policy"}`
                : ""}
            </span>
          </div>
        </div>
        <SherpawMascot state={state} variant="compact" priority />
        {result.actions[0] && (
          <div className="priority-action">
            <span>Start here</span>
            <p>{result.actions[0].text}</p>
          </div>
        )}
      </div>
      <div className="overview-boundary">
        <span>
          {result.mode === "scam"
            ? "Sender identity and link destinations are not verified."
            : "Disclosure coverage is separate. Policy wording does not verify actual practices."}
        </span>
        <Link to="/methodology">Methodology · v{result.engineVersion}</Link>
      </div>
    </section>
  );
}
