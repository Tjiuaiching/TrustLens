import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  Check,
  ChevronDown,
  CircleHelp,
  FileSearch,
  ListChecks,
  Search,
  Shield,
  SlidersHorizontal,
} from "lucide-react";
import type { AnalysisResult, Severity } from "../types/analysis";
import { HighlightedText } from "./HighlightedText";

export function Results({ result }: { result: AnalysisResult }) {
  const [tab, setTab] = useState<"findings" | "original" | "coverage">(
    "findings",
  );
  const [category, setCategory] = useState("all");
  const [severity, setSeverity] = useState<Severity | "all">("all");
  const detailTabs: (typeof tab)[] =
    result.mode === "privacy"
      ? ["findings", "original", "coverage"]
      : ["findings", "original"];
  const concernCount = result.findings.filter((f) => f.weight > 0).length;
  const filtered = result.findings.filter(
    (f) =>
      (category === "all" || f.category === category) &&
      (severity === "all" || f.severity === severity),
  );
  const tone =
    (result.score ?? 0) >= 70
      ? "high"
      : (result.score ?? 0) >= 40
        ? "elevated"
        : (result.score ?? 0) >= 20
          ? "some"
          : "few";
  if (result.status !== "complete")
    return (
      <section className="analysis-feedback" role="status">
        <CircleHelp size={32} />
        <h2>Let’s get a little more context.</h2>
        <p>{result.summary}</p>
        <p className="muted">No score has been assigned.</p>
      </section>
    );
  return (
    <div className="results-content">
      <section
        className={`score-overview tone-${tone}`}
        aria-label="Analysis overview"
      >
        <div className="score-topline">
          <span className="eyebrow">Your analysis</span>
          <span className="version">Engine {result.engineVersion}</span>
        </div>
        <div className="score-layout">
          <div className="score-number">
            {result.score}
            <span>/ 100</span>
          </div>
          <div>
            <span className="score-label">
              {result.mode === "scam"
                ? "Risk indicator score"
                : "Concern score"}
            </span>
            <h2>{result.level}</h2>
          </div>
        </div>
        <div className="score-track">
          <span style={{ width: `${Math.max(1, result.score ?? 0)}%` }} />
        </div>
        <p>{result.summary}</p>
        <div className="score-meta">
          <span>
            {concernCount} weighted finding{concernCount === 1 ? "" : "s"}
          </span>
          <span>{result.findings.length} total observations</span>
          <span>
            {result.language === "id"
              ? "Indonesian"
              : result.language === "mixed"
                ? "English + Indonesian"
                : "English"}{" "}
            text
          </span>
        </div>
      </section>
      <section className="breakdown">
        <div className="compact-heading">
          <h3>What contributed to the score</h3>
          <Link to="/methodology">
            <CircleHelp size={15} /> Scoring
          </Link>
        </div>
        {result.categories.filter((c) => c.score > 0).length === 0 ? (
          <p className="muted small">
            No weighted indicators matched. Informational statements carry no
            points.
          </p>
        ) : (
          result.categories
            .filter((c) => c.score > 0)
            .map((c) => (
              <div className="category-row" key={c.id}>
                <span>{c.label}</span>
                <div className="category-track">
                  <span style={{ width: `${(c.score / c.cap) * 100}%` }} />
                </div>
                <strong>
                  {c.score}
                  <small> / {c.cap}</small>
                </strong>
              </div>
            ))
        )}
        <p className="score-footnote">
          Each category has a cap. The final total is capped at 100. This is not
          a probability.
        </p>
      </section>
      <div
        className="result-tabs"
        role="tablist"
        aria-label="Analysis detail"
        onKeyDown={(event) => {
          if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key))
            return;
          event.preventDefault();
          const index = detailTabs.indexOf(tab);
          const next =
            event.key === "Home"
              ? detailTabs[0]
              : event.key === "End"
                ? detailTabs.at(-1)
                : detailTabs[
                    (index +
                      (event.key === "ArrowRight"
                        ? 1
                        : detailTabs.length - 1)) %
                      detailTabs.length
                  ];
          if (next) {
            setTab(next);
            document.getElementById(`${next}-tab`)?.focus();
          }
        }}
      >
        <button
          id="findings-tab"
          role="tab"
          tabIndex={tab === "findings" ? 0 : -1}
          aria-selected={tab === "findings"}
          aria-controls="detail-panel"
          onClick={() => setTab("findings")}
        >
          <Search size={17} /> Evidence <span>{result.findings.length}</span>
        </button>
        <button
          id="original-tab"
          role="tab"
          tabIndex={tab === "original" ? 0 : -1}
          aria-selected={tab === "original"}
          aria-controls="detail-panel"
          onClick={() => setTab("original")}
        >
          <FileSearch size={17} /> Original text
        </button>
        {result.mode === "privacy" && (
          <button
            id="coverage-tab"
            role="tab"
            tabIndex={tab === "coverage" ? 0 : -1}
            aria-selected={tab === "coverage"}
            aria-controls="detail-panel"
            onClick={() => setTab("coverage")}
          >
            <ListChecks size={17} /> Coverage
          </button>
        )}
      </div>
      <section
        id="detail-panel"
        role="tabpanel"
        aria-labelledby={`${tab}-tab`}
        className="detail-panel"
      >
        {tab === "findings" && (
          <>
            <div className="filters">
              <SlidersHorizontal size={16} />
              <label className="sr-only" htmlFor="category-filter">
                Filter by category
              </label>
              <select
                id="category-filter"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="all">All categories</option>
                {result.categories
                  .filter((c) => c.count > 0)
                  .map((c) => (
                    <option value={c.id} key={c.id}>
                      {c.label}
                    </option>
                  ))}
              </select>
              <label className="sr-only" htmlFor="severity-filter">
                Filter by severity
              </label>
              <select
                id="severity-filter"
                value={severity}
                onChange={(e) =>
                  setSeverity(e.target.value as Severity | "all")
                }
              >
                <option value="all">All severities</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
                <option value="info">Informational</option>
              </select>
            </div>
            {filtered.length === 0 && (
              <div className="no-findings">
                <Shield size={28} />
                <h3>
                  {result.findings.length
                    ? "No observations match these filters."
                    : "No indicators matched these rules."}
                </h3>
                <p>
                  {result.findings.length
                    ? "Try another category or severity."
                    : "This is not a safety verdict. Use context and verify unexpected requests independently."}
                </p>
              </div>
            )}
            {filtered.map((f) => (
              <details
                key={f.id}
                className={`finding severity-${f.severity}`}
                open
              >
                <summary>
                  <span className="finding-symbol">
                    {f.weight > 0 ? (
                      <AlertTriangle size={17} />
                    ) : (
                      <CircleHelp size={17} />
                    )}
                  </span>
                  <span>
                    <strong>{f.title}</strong>
                    <span className="finding-category">
                      {
                        result.categories.find((c) => c.id === f.category)
                          ?.label
                      }{" "}
                      ·{" "}
                      {f.kind === "protective"
                        ? "Protective wording"
                        : f.kind === "disclosed"
                          ? "Disclosed practice"
                          : `${f.severity} concern`}
                    </span>
                  </span>
                  <span className="weight">
                    +{f.appliedWeight}
                    <small>pts</small>
                  </span>
                  <ChevronDown size={17} className="details-chevron" />
                </summary>
                <div className="finding-body">
                  {f.evidence.map((e) => (
                    <blockquote key={`${e.start}-${e.end}`}>
                      <p>“{e.text}”</p>
                      <cite>
                        Original text · characters {e.start}–{e.end}
                      </cite>
                    </blockquote>
                  ))}
                  <p>{f.explanation}</p>
                  <div className="finding-action">
                    <Check size={16} />
                    <p>{f.action.text}</p>
                  </div>
                  <p className="rule-meta">
                    Rule {f.ruleId} · Base weight {f.weight} · Applied{" "}
                    {f.appliedWeight}
                    {f.appliedWeight < f.weight
                      ? " (category cap reached)"
                      : ""}
                  </p>
                </div>
              </details>
            ))}
          </>
        )}
        {tab === "original" && (
          <>
            <p className="small muted">
              Highlighted text is exact evidence from your input. Overlapping
              matches are merged. Links remain plain text.
            </p>
            <HighlightedText
              text={result.originalText}
              evidence={result.findings.flatMap((f) => f.evidence)}
            />
          </>
        )}
        {tab === "coverage" && (
          <>
            <div className="coverage-intro">
              <h3>Disclosure coverage, separate from concern</h3>
              <p>
                {result.scope === "excerpt"
                  ? "You provided an excerpt. Missing topics may be covered elsewhere in the full policy."
                  : "These checks look for wording, not completeness or legal compliance."}{" "}
                Missing disclosures do not add score points.
              </p>
            </div>
            {result.coverage.map((c) => (
              <details className="coverage-row" key={c.id}>
                <summary>
                  <strong>{c.label}</strong>
                  <span className={`coverage-status ${c.status}`}>
                    {c.status === "detected"
                      ? "Detected"
                      : c.status === "unclear"
                        ? "Needs review"
                        : "Not detected in provided text"}
                  </span>
                  <ChevronDown size={15} />
                </summary>
                <p>{c.detail}</p>
                {c.evidence.map((e) => (
                  <blockquote key={e.start}>
                    “{e.text}”{" "}
                    <span className="muted">
                      ({e.start}–{e.end})
                    </span>
                  </blockquote>
                ))}
              </details>
            ))}
          </>
        )}
      </section>
      <section className="next-steps">
        <p className="eyebrow">A practical next step</p>
        <h3>Stay in control of the decision.</h3>
        <ol>
          {result.actions.map((action) => (
            <li key={action.id}>{action.text}</li>
          ))}
        </ol>
      </section>
      <details className="limitations" open>
        <summary>
          <CircleHelp size={17} /> What this analysis can’t tell you{" "}
          <ChevronDown size={16} />
        </summary>
        <ul>
          {result.limitations.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
        <Link to="/methodology">Read the full methodology</Link>
      </details>
    </div>
  );
}
