import { ChevronDown, LocateFixed } from "lucide-react";
import type { AnalysisResult, RiskIndicator } from "../types/analysis";
import { observationLabel } from "../utils/investigation";

export function FindingAccordion({
  finding,
  result,
  open,
  selected,
  onToggle,
  onReveal,
}: {
  finding: RiskIndicator;
  result: AnalysisResult;
  open: boolean;
  selected: boolean;
  onToggle: () => void;
  onReveal: () => void;
}) {
  const category = result.categories.find((c) => c.id === finding.category);
  return (
    <article
      className={`case-finding ${finding.weight ? `severity-${finding.severity}` : `kind-${finding.kind}`} ${selected ? "is-selected" : ""}`}
    >
      <h3>
        <button
          id={`finding-summary-${finding.id}`}
          className="finding-toggle"
          aria-expanded={open}
          aria-controls={`finding-content-${finding.id}`}
          onClick={onToggle}
        >
          <span className="finding-heading">
            <strong>{finding.title}</strong>
            <span className="finding-classification">
              <span>{observationLabel(finding)}</span>
              <span>{category?.label}</span>
            </span>
          </span>
          {finding.weight > 0 && (
            <span className="finding-points">
              +{finding.appliedWeight}
              <small>pts</small>
            </span>
          )}
          <ChevronDown size={18} />
        </button>
      </h3>
      <div
        id={`finding-content-${finding.id}`}
        hidden={!open}
        className="finding-explanation"
        role="region"
        aria-labelledby={`finding-summary-${finding.id}`}
      >
        {finding.evidence.map((e) => (
          <blockquote key={`${e.start}-${e.end}`}>
            <p>“{e.text}”</p>
          </blockquote>
        ))}
        <p>{finding.explanation}</p>
        <div className="finding-guidance">
          <span>What you can do</span>
          <p>{finding.action.text}</p>
        </div>
        <button className="text-button reveal-evidence" onClick={onReveal}>
          <LocateFixed size={17} /> View in original text
        </button>
        <details className="technical-details">
          <summary>
            Rule details <ChevronDown size={15} />
          </summary>
          <dl>
            <div>
              <dt>Rule</dt>
              <dd>{finding.ruleId}</dd>
            </div>
            <div>
              <dt>Base weight</dt>
              <dd>{finding.weight}</dd>
            </div>
            <div>
              <dt>Applied weight</dt>
              <dd>
                {finding.appliedWeight}
                {finding.appliedWeight < finding.weight
                  ? " (category cap applied)"
                  : ""}
              </dd>
            </div>
            <div>
              <dt>Category contribution</dt>
              <dd>
                {category?.score} / {category?.cap} cap
              </dd>
            </div>
            <div>
              <dt>Original character offsets</dt>
              <dd>
                {finding.evidence.map((e) => `${e.start}–${e.end}`).join(", ")}{" "}
                (exclusive end)
              </dd>
            </div>
          </dl>
        </details>
      </div>
    </article>
  );
}
