import { useLanguage } from "../i18n/context";
import type { Ref } from "react";
import { AlertCircle, PencilLine, RotateCcw } from "lucide-react";
import type { AnalysisResult } from "../types/analysis";
import { mascotState, type MascotState } from "../utils/mascot";
import { SherpawMascot } from "./SherpawMascot";
import { localizeResult } from "../i18n/presentation";

export function AnalysisOverview({
  result: rawResult,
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
  const { t, locale } = useLanguage();
  const result = localizeResult(rawResult, locale);
  const tone = mascotState({ text: rawResult.originalText, result: rawResult });
  const weighted = result.findings.filter((f) => f.weight > 0).length;
  return (
    <section
      className="case-overview"
      data-tone={tone}
      aria-labelledby="analysis-heading"
    >
      <div className="case-overview-header">
        {stale && <p className="eyebrow">{t("overview.previous")}</p>}
        <div className="case-controls">
          <button className="text-button" onClick={onEdit} disabled={busy}>
            <PencilLine size={16} />
            {t("overview.edit")}
          </button>
          <button className="text-button" onClick={onFresh} disabled={busy}>
            <RotateCcw size={16} />
            {t("overview.fresh")}
          </button>
        </div>
      </div>
      {stale && (
        <p className="case-stale" role="status">
          <AlertCircle size={18} />
          <span>{t("overview.stale")}</span>
          <button onClick={onAnalyze} className="text-button" disabled={busy}>
            {t("overview.reanalyze")}
          </button>
        </p>
      )}
      <div className="case-overview-grid">
        <div className="case-score">
          <span>
            {result.mode === "scam" ? t("score.scam") : t("score.privacy")}
          </span>
          <div>
            <strong>{result.score}</strong>
            <span>/ 100</span>
          </div>
          <small>{t("score.points")}</small>
        </div>
        <div className="case-interpretation">
          <h2 id="analysis-heading" ref={headingRef} tabIndex={-1}>
            {result.level}
          </h2>
          <p>{result.summary}</p>
          {result.partialAnalysis && (
            <p className="partial-analysis" role="note">
              {t("limit.partial")}
            </p>
          )}
          <div className="case-metadata">
            <span>
              {t("overview.count", { weighted, total: result.findings.length })}
            </span>
            <span>
              {t(`language.${result.language}`)}
              {result.mode === "privacy"
                ? ` · ${t(result.scope === "excerpt" ? "input.excerpt" : "input.full")}`
                : ""}
            </span>
          </div>
        </div>
        <SherpawMascot state={state} variant="compact" priority />
        {result.actions[0] && (
          <div className="priority-action">
            <h3>{t("overview.first")}</h3>
            <p>{result.actions[0].text}</p>
          </div>
        )}
      </div>
    </section>
  );
}
