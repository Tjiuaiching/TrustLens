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
  const totals = scoringTotals(result);
  const categories = result.categories.filter((c) => c.count > 0);
  const compounds = result.findings.filter((f) => f.kind === "compound");
  return (
    <section className="score-explanation" aria-labelledby="breakdown-heading">
      <h3 id="breakdown-heading">How the points add up</h3>
      <p className="section-description">
        Each bar shows applied points relative to that category’s cap. Repeated
        wording does not multiply a rule’s weight.
      </p>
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
                  {c.score} <small>/ {c.cap} cap</small>
                </span>
              </div>
              <div
                className="points-track"
                role="img"
                aria-label={`${c.label}: ${c.score} of ${c.cap} category points`}
              >
                <span style={{ width: `${(c.score / c.cap) * 100}%` }} />
              </div>
              {c.rawScore > c.score && (
                <small>
                  {c.rawScore} matched points before this category’s cap.
                </small>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="case-empty-message">
          No weighted categories matched the provided text.
        </p>
      )}
      {compounds.length > 0 && (
        <div className="combined-explanation">
          <h4>Why combined signals add points</h4>
          <p>
            Nearby indicators can reinforce one another. These contributions
            share the combined-signals cap and are included once in the total.
          </p>
          {compounds.map((f) => (
            <button
              className="compound-evidence"
              key={f.id}
              onClick={() => onEvidence(f.id)}
            >
              <span>{f.title}</span>
              <strong>+{f.appliedWeight} pts</strong>
            </button>
          ))}
        </div>
      )}
      <dl className="scoring-math">
        <div>
          <dt>Rule weights before category caps</dt>
          <dd>{totals.rawTotal}</dd>
        </div>
        <div>
          <dt>Category cap reduction</dt>
          <dd>−{totals.categoryReduction}</dd>
        </div>
        <div className="subtotal">
          <dt>Total before overall cap</dt>
          <dd>{totals.totalBeforeCap}</dd>
        </div>
        <div>
          <dt>Maximum overall score</dt>
          <dd>{totals.maximum}</dd>
        </div>
        {totals.overallReduction > 0 && (
          <div>
            <dt>Overall cap reduction</dt>
            <dd>−{totals.overallReduction}</dd>
          </div>
        )}
        <div className="final-total">
          <dt>
            Final {result.mode === "scam" ? "risk indicator" : "concern"} score
          </dt>
          <dd>{totals.finalScore}</dd>
        </div>
      </dl>
      <p className="score-formula">
        Final score = min(100, total before overall cap)
      </p>
      <p className="section-description">
        These are prototype heuristic weights, not scientifically validated
        probabilities. Informational and protective observations carry no points
        and never cancel a concern.
      </p>
      <Link to="/methodology" className="inline-methodology">
        Review all rules and caps
      </Link>
    </section>
  );
}
export function RecommendedActions({ result }: { result: AnalysisResult }) {
  return (
    <section className="action-section">
      <h3>What you can do next</h3>
      <p className="section-description">
        Guidance from this analysis, ordered by priority. Keep the final
        decision in your hands.
      </p>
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
  const detected = result.coverage.filter(
    (c) => c.status === "detected",
  ).length;
  return (
    <section className="disclosure-section">
      <h3>What the provided text discloses</h3>
      <p className="section-description">
        {result.scope === "excerpt"
          ? "This is a partial excerpt. Topics not detected here may appear elsewhere in the full policy."
          : "A detected topic means related wording exists, not that the disclosure is complete or legally sufficient."}{" "}
        Missing topics add no concern points.
      </p>
      <p className="coverage-summary">
        {detected} of {result.coverage.length} topics have related wording
        detected; review the remaining statuses below.
      </p>
      <div className="disclosure-list">
        {result.coverage.map((c) => (
          <details key={c.id} className="disclosure-item">
            <summary>
              <span>{c.label}</span>
              <span className={`disclosure-status ${c.status}`}>
                {c.status === "detected"
                  ? "Detected"
                  : c.status === "unclear"
                    ? "Unclear / needs review"
                    : "Not detected in provided text"}
              </span>
              <ChevronDown size={16} />
            </summary>
            <div>
              <p>{c.detail}</p>
              {c.evidence.map((e) => (
                <blockquote key={`${e.start}-${e.end}`}>
                  <p>“{e.text}”</p>
                  <cite>
                    Characters {e.start}–{e.end}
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
  return (
    <details className="case-limitations">
      <summary>
        <CircleHelp size={17} />
        <span>What this analysis can’t tell you</span>
        <ChevronDown size={16} />
      </summary>
      <ul>
        {result.limitations.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
      <Link to="/methodology">Read the full methodology</Link>
    </details>
  );
}
