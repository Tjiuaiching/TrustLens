import { useLanguage } from "../i18n/context";
import { Check, ChevronDown, LocateFixed } from "lucide-react";
import type { AnalysisResult, RiskIndicator } from "../types/analysis";
import { findingLabel } from "../i18n/presentation";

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
  const { t, locale } = useLanguage();
  const category = result.categories.find((c) => c.id === finding.category);
  return (
    <article
      className={`case-finding ${finding.weight ? `severity-${finding.severity}` : `kind-${finding.kind}`} ${selected ? "is-selected" : ""}`}
      data-kind={finding.weight > 0 ? "concern" : "informational"}
    >
      <h3>
        <button
          id={`finding-summary-${finding.id}`}
          className="finding-toggle"
          aria-expanded={open}
          aria-current={selected ? "true" : undefined}
          aria-controls={`finding-content-${finding.id}`}
          onClick={onToggle}
        >
          <span className="finding-heading">
            <strong>
              {selected && <Check size={14} aria-hidden="true" />}{" "}
              {finding.title}
            </strong>
            <span className="finding-classification">
              <span>{findingLabel(finding, locale)}</span>
              <span>{category?.label}</span>
            </span>
          </span>
          {finding.weight > 0 && (
            <span className="finding-points">
              {t("finding.points", { count: finding.appliedWeight })}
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
          <span>{t("finding.action")}</span>
          <p>{finding.action.text}</p>
        </div>
        <button className="text-button reveal-evidence" onClick={onReveal}>
          <LocateFixed size={17} />
          {t("finding.view")}
        </button>
        <details className="technical-details">
          <summary>
            {t("finding.details")}
            <ChevronDown size={15} />
          </summary>
          <dl>
            <div>
              <dt>{t("finding.rule")}</dt>
              <dd>{finding.ruleId}</dd>
            </div>
            <div>
              <dt>{t("finding.base")}</dt>
              <dd>{finding.sourceWeight ?? finding.weight}</dd>
            </div>
            <div>
              <dt>{t("finding.applied")}</dt>
              <dd>
                {finding.appliedWeight}
                {finding.context === "reported"
                  ? ` ${t("finding.reported")}`
                  : finding.appliedWeight < finding.weight
                    ? ` ${t("finding.cap")}`
                    : ""}
              </dd>
            </div>
            <div>
              <dt>{t("finding.contribution")}</dt>
              <dd>
                {category?.score}{" "}
                {t("breakdown.cap", { cap: category?.cap ?? 0 })}
              </dd>
            </div>
            <div>
              <dt>{t("finding.offsets")}</dt>
              <dd>
                {finding.evidence.map((e) => `${e.start}–${e.end}`).join(", ")}{" "}
                {t("finding.exclusive")}
              </dd>
            </div>
          </dl>
        </details>
      </div>
    </article>
  );
}
