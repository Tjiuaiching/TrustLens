import { useRef, useState } from "react";
import {
  ChevronDown,
  FileSearch,
  ListChecks,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import type { AnalysisResult, Severity } from "../types/analysis";
import { filterFindings, orderedFindings } from "../utils/investigation";
import {
  InteractiveOriginalText,
  type EvidenceReveal,
} from "./InteractiveOriginalText";
import { FindingAccordion } from "./FindingAccordion";
import {
  AnalysisLimitations,
  DisclosureCoverage,
  RecommendedActions,
  ScoreBreakdown,
} from "./ResultSections";

type DetailTab = "evidence" | "score" | "actions" | "coverage";
export function Results({
  result,
  stale = false,
}: {
  result: AnalysisResult;
  stale?: boolean;
}) {
  const [tab, setTab] = useState<DetailTab>("evidence");
  const [category, setCategory] = useState("all");
  const [severity, setSeverity] = useState<Severity | "all">("all");
  const [selected, setSelected] = useState<string[]>([]);
  const [openId, setOpenId] = useState<string | null>(null);
  const [reveal, setReveal] = useState<EvidenceReveal | null>(null);
  const [sourceOpen, setSourceOpen] = useState(
    () => !window.matchMedia("(max-width: 900px)").matches,
  );
  const sequence = useRef(0);
  const tabs: { id: DetailTab; label: string }[] = [
    { id: "evidence", label: "Evidence" },
    { id: "score", label: "Score breakdown" },
    { id: "actions", label: "Recommended actions" },
    ...(result.mode === "privacy"
      ? [{ id: "coverage" as const, label: "Disclosure coverage" }]
      : []),
  ];
  const filtered = filterFindings(result.findings, category, severity);
  const related = orderedFindings(result.findings).filter((f) =>
    selected.includes(f.id),
  );
  const revealSource = (id: string, focus: boolean) => {
    setSelected([id]);
    if (focus || window.matchMedia("(min-width: 901px)").matches) {
      setSourceOpen(true);
      setReveal({ id, sequence: ++sequence.current, focus });
    }
  };
  const focusFinding = (id: string) =>
    requestAnimationFrame(() => {
      const element = document.getElementById(`finding-summary-${id}`);
      element?.focus({ preventScroll: true });
      element?.scrollIntoView({ block: "nearest", behavior: "auto" });
    });
  const selectFromText = (ids: string[]) => {
    const first = orderedFindings(result.findings).find((f) =>
      ids.includes(f.id),
    );
    setSelected(ids);
    setCategory("all");
    setSeverity("all");
    setTab("evidence");
    setOpenId(first?.id ?? null);
    if (first) focusFinding(first.id);
  };
  const selectFinding = (id: string) => {
    setOpenId(openId === id ? null : id);
    revealSource(id, false);
  };
  const showFinding = (id: string) => {
    setTab("evidence");
    setCategory("all");
    setSeverity("all");
    setSelected([id]);
    setOpenId(id);
    focusFinding(id);
  };
  const resetSelection = () => {
    setSelected([]);
    setOpenId(null);
  };
  return (
    <>
      <div className="investigation-grid">
        <section className="source-panel" aria-labelledby="source-heading">
          <div className="source-toolbar">
            <h2 id="source-heading">
              <FileSearch size={18} /> Original text
            </h2>
            <button
              className="source-toggle text-button"
              aria-expanded={sourceOpen}
              aria-controls="source-body"
              onClick={() => setSourceOpen(!sourceOpen)}
            >
              {sourceOpen ? "Hide text" : "Show text"}
              <ChevronDown size={16} />
            </button>
            {openId && (
              <button
                className="text-button return-finding"
                onClick={() => {
                  if (window.matchMedia("(max-width:900px)").matches)
                    setSourceOpen(false);
                  showFinding(openId);
                }}
              >
                Return to finding
              </button>
            )}
          </div>
          <div id="source-body" hidden={!sourceOpen}>
            <div className="source-caption">
              <span>
                {stale ? "Previous analyzed version" : "Exact submitted text"}
              </span>
              <span>
                {result.originalText.length.toLocaleString()} characters
              </span>
            </div>
            <p className="source-hint">
              Select a highlight to explore its findings. Links remain plain
              text.
            </p>
            <InteractiveOriginalText
              text={result.originalText}
              findings={result.findings}
              selectedIds={selected}
              onSelect={selectFromText}
              reveal={reveal}
              visible={sourceOpen}
            />
            <div className="source-legend">
              <span>Concern wording</span>
              <span>Informational wording</span>
            </div>
          </div>
        </section>
        <section
          className="investigation-panel"
          aria-label="Investigation details"
        >
          <div
            className={`investigation-tabs tabs-${tabs.length}`}
            role="tablist"
            aria-label="Investigation sections"
            onKeyDown={(event) => {
              if (
                !["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)
              )
                return;
              event.preventDefault();
              const index = tabs.findIndex((t) => t.id === tab);
              const next =
                event.key === "Home"
                  ? tabs[0]
                  : event.key === "End"
                    ? tabs.at(-1)
                    : tabs[
                        (index +
                          (event.key === "ArrowRight" ? 1 : tabs.length - 1)) %
                          tabs.length
                      ];
              if (next) {
                setTab(next.id);
                document.getElementById(`case-tab-${next.id}`)?.focus();
              }
            }}
          >
            {tabs.map((item) => (
              <button
                key={item.id}
                id={`case-tab-${item.id}`}
                role="tab"
                aria-selected={tab === item.id}
                tabIndex={tab === item.id ? 0 : -1}
                aria-controls="investigation-tabpanel"
                onClick={() => setTab(item.id)}
              >
                {item.label}
                {item.id === "evidence" && (
                  <span>{result.findings.length}</span>
                )}
              </button>
            ))}
          </div>
          <div
            id="investigation-tabpanel"
            className="investigation-tabpanel"
            role="tabpanel"
            aria-labelledby={`case-tab-${tab}`}
          >
            {tab === "evidence" && (
              <>
                <div className="evidence-section-heading">
                  <div>
                    <h2>Follow the evidence.</h2>
                    <p>
                      Higher-priority concerns first. Select a finding to see
                      why it matters.
                    </p>
                  </div>
                  <Search size={22} />
                </div>
                <div className="case-filters">
                  <SlidersHorizontal size={16} />
                  <label className="sr-only" htmlFor="category-filter">
                    Filter by category
                  </label>
                  <select
                    id="category-filter"
                    value={category}
                    onChange={(e) => {
                      setCategory(e.target.value);
                      resetSelection();
                    }}
                  >
                    <option value="all">All categories</option>
                    {result.categories
                      .filter((c) => c.count > 0)
                      .map((c) => (
                        <option key={c.id} value={c.id}>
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
                    onChange={(e) => {
                      setSeverity(e.target.value as Severity | "all");
                      resetSelection();
                    }}
                  >
                    <option value="all">All severities</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                    <option value="info">Informational</option>
                  </select>
                </div>
                {selected.length > 0 && (
                  <div className="selection-context">
                    <div>
                      <span>
                        {related.length > 1
                          ? `${related.length} findings share this evidence`
                          : "Selected evidence"}
                      </span>
                      <button
                        className="icon-button"
                        aria-label="Clear evidence selection"
                        onClick={resetSelection}
                      >
                        <X size={16} />
                      </button>
                    </div>
                    {related.length > 1 && (
                      <div className="related-findings">
                        {related.map((f) => (
                          <button
                            key={f.id}
                            aria-pressed={openId === f.id}
                            onClick={() => {
                              setOpenId(f.id);
                              focusFinding(f.id);
                            }}
                          >
                            {f.title}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
                <p className="filter-count" role="status">
                  Showing {filtered.length} of {result.findings.length}{" "}
                  observations
                  {selected.length ? ` · ${selected.length} selected` : ""}
                </p>
                {!filtered.length && (
                  <div className="case-empty-message">
                    <h3>
                      {result.findings.length
                        ? "No observations match these filters."
                        : "No indicators matched these rules."}
                    </h3>
                    <p>
                      {result.findings.length
                        ? "Try another filter or clear both to see all observations."
                        : "This does not establish safety. Use context and independent verification before acting."}
                    </p>
                    {result.findings.length > 0 && (
                      <button
                        className="text-button"
                        onClick={() => {
                          setCategory("all");
                          setSeverity("all");
                        }}
                      >
                        Clear filters
                      </button>
                    )}
                  </div>
                )}
                <div
                  className="finding-list"
                  role="group"
                  aria-label="Analysis findings"
                >
                  {filtered.map((f) => (
                    <FindingAccordion
                      key={f.id}
                      finding={f}
                      result={result}
                      open={openId === f.id}
                      selected={selected.includes(f.id)}
                      onToggle={() => selectFinding(f.id)}
                      onReveal={() => revealSource(f.id, true)}
                    />
                  ))}
                </div>
              </>
            )}
            {tab === "score" && (
              <ScoreBreakdown result={result} onEvidence={showFinding} />
            )}
            {tab === "actions" && <RecommendedActions result={result} />}
            {tab === "coverage" && <DisclosureCoverage result={result} />}
          </div>
        </section>
      </div>
      <div className="case-bottom-note">
        <ListChecks size={18} />
        <p>
          Keep the context in view. A low score never establishes safety, and a
          high score does not confirm fraud or unlawful practices.
        </p>
      </div>
      <AnalysisLimitations result={result} />
    </>
  );
}
