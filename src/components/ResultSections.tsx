import { useLanguage } from "../i18n/context";
import { Link } from "react-router-dom";
import { ChevronDown, CircleHelp } from "lucide-react";
import type { AnalysisResult } from "../types/analysis";
import { scoringTotals } from "../utils/investigation";

export function ScoreBreakdown({
  result,
  onEvidence,
}: {
  result: AnalysisResult;
  onEvidence: (id: string) => void;
}) {
  const { t } = useLanguage();
  const totals = scoringTotals(result);
  const categories = result.categories.filter((c) => c.count > 0);
  const compounds = result.findings.filter((f) => f.kind === "compound");
  return (
    <section className="score-explanation" aria-labelledby="breakdown-heading">
      <h3 id="breakdown-heading">{t("breakdown.title")}</h3>
      <p className="section-description">{t("breakdown.description")}</p>
      {categories.length ? (
        <div className="score-category-list">
          {categories.map((c) => (
            <div
              key={c.id}
              className={`score-category ${c.id === "compound" ? "combined-category" : ""}`}
            >
              <div>
                <strong>{c.label}</strong>
                <span>
                  {c.score} <small>{t("breakdown.cap", { cap: c.cap })}</small>
                </span>
              </div>
              <div
                className="points-track"
                role="img"
                aria-label={t("breakdown.bar", {
                  category: c.label,
                  score: c.score,
                  cap: c.cap,
                })}
              >
                <span style={{ width: `${(c.score / c.cap) * 100}%` }} />
              </div>
              {c.rawScore > c.score && (
                <small>{t("breakdown.raw", { count: c.rawScore })}</small>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="case-empty-message">{t("breakdown.empty")}</p>
      )}
      {compounds.length > 0 && (
        <div className="combined-explanation">
          <h4>{t("breakdown.combined")}</h4>
          <p>{t("breakdown.combinedBody")}</p>
          {compounds.map((f) => (
            <button
              className="compound-evidence"
              key={f.id}
              onClick={() => onEvidence(f.id)}
            >
              <span>{f.title}</span>
              <strong>{t("finding.points", { count: f.appliedWeight })}</strong>
            </button>
          ))}
        </div>
      )}
      <dl className="scoring-math">
        <div>
          <dt>{t("math.raw")}</dt>
          <dd>{totals.rawTotal}</dd>
        </div>
        <div>
          <dt>{t("math.categoryReduction")}</dt>
          <dd>−{totals.categoryReduction}</dd>
        </div>
        <div className="subtotal">
          <dt>{t("math.total")}</dt>
          <dd>{totals.totalBeforeCap}</dd>
        </div>
        <div>
          <dt>{t("math.max")}</dt>
          <dd>{totals.maximum}</dd>
        </div>
        {totals.overallReduction > 0 && (
          <div>
            <dt>{t("math.overallReduction")}</dt>
            <dd>−{totals.overallReduction}</dd>
          </div>
        )}
        <div className="final-total">
          <dt>{t(`math.final.${result.mode}`)}</dt>
          <dd>{totals.finalScore}</dd>
        </div>
      </dl>
      <p className="score-formula">{t("math.formula")}</p>
      <p className="section-description">{t("breakdown.prototype")}</p>
      <Link to="/methodology" className="inline-methodology">
        {t("breakdown.review")}
      </Link>
    </section>
  );
}
export function RecommendedActions({ result }: { result: AnalysisResult }) {
  const { t } = useLanguage();
  return (
    <section className="action-section">
      <h3>{t("actions.title")}</h3>
      <p className="section-description">{t("actions.description")}</p>
      <ol className="recommended-actions">
        {result.actions.map((action) => (
          <li key={action.id}>
            <p>{action.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
export function DisclosureCoverage({ result }: { result: AnalysisResult }) {
  const { t } = useLanguage();
  const detected = result.coverage.filter(
    (c) => c.status === "detected",
  ).length;
  return (
    <section className="disclosure-section">
      <h3>{t("coverage.title")}</h3>
      <p className="section-description">
        {result.scope === "excerpt"
          ? t("coverage.excerpt")
          : t("coverage.full")}{" "}
      </p>
      <p className="coverage-summary">
        {t("coverage.summary", {
          count: detected,
          total: result.coverage.length,
        })}
      </p>
      <div className="disclosure-list">
        {result.coverage.map((c) => (
          <details key={c.id} className="disclosure-item">
            <summary>
              <span>{c.label}</span>
              <span className={`disclosure-status ${c.status}`}>
                {c.status === "detected"
                  ? t("coverage.detected")
                  : c.status === "unclear"
                    ? t("coverage.unclear")
                    : t("coverage.not-detected")}
              </span>
              <ChevronDown size={16} />
            </summary>
            <div>
              <p>{c.detail}</p>
              {c.evidence.map((e) => (
                <blockquote key={`${e.start}-${e.end}`}>
                  <p>“{e.text}”</p>
                  <cite>
                    {t("coverage.characters", { start: e.start, end: e.end })}
                  </cite>
                </blockquote>
              ))}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
export function AnalysisLimitations({ result }: { result: AnalysisResult }) {
  const { t } = useLanguage();
  return (
    <details className="case-limitations">
      <summary>
        <CircleHelp size={17} />
        <span>{t("limitations.title")}</span>
        <ChevronDown size={16} />
      </summary>
      <ul>
        {result.limitations.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
      <Link to="/methodology">{t("limitations.read")}</Link>
    </details>
  );
}
