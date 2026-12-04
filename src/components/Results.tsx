import { useLanguage } from "../i18n/context";
import { useRef, useState } from "react";
import {
  ChevronDown,
  FileSearch,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import type { AnalysisResult, Severity } from "../types/analysis";
import { filterFindings, orderedFindings } from "../utils/investigation";
import { localizeResult } from "../i18n/presentation";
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
  result: rawResult,
  stale = false,
}: {
  result: AnalysisResult;
  stale?: boolean;
}) {
  const { t, locale, number } = useLanguage();
  const result = localizeResult(rawResult, locale);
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
    { id: "evidence", label: t("tab.evidence") },
    { id: "score", label: t("tab.score") },
    { id: "actions", label: t("tab.actions") },
    ...(result.mode === "privacy"
      ? [{ id: "coverage" as const, label: t("tab.coverage") }]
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
              <FileSearch size={18} />
              {t("source.title")}
            </h2>
            <button
              className="source-toggle text-button"
              aria-expanded={sourceOpen}
              aria-controls="source-body"
              onClick={() => setSourceOpen(!sourceOpen)}
            >
              {sourceOpen ? t("source.hide") : t("source.show")}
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
                {t("source.return")}
              </button>
            )}
          </div>
          <div id="source-body" hidden={!sourceOpen}>
            <div className="source-caption">
              <span>{stale ? t("source.previous") : ""}</span>
              <span>
                {t("source.count", {
                  count: number(result.originalText.length),
                })}
              </span>
            </div>
            <p className="source-hint">{t("source.hint")}</p>
            <InteractiveOriginalText
              text={result.originalText}
              findings={result.findings}
              selectedIds={selected}
              onSelect={selectFromText}
              reveal={reveal}
              visible={sourceOpen}
            />
            <div className="source-legend">
              <span>{t("source.concern")}</span>
              <span>{t("source.info")}</span>
            </div>
          </div>
        </section>
        <section
          className="investigation-panel"
          aria-label={t("results.details")}
        >
          <div
            className={`investigation-tabs tabs-${tabs.length}`}
            role="tablist"
            aria-label={t("results.sections")}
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
                    <h2>{t("results.findings")}</h2>
                    <p>{t("results.hint")}</p>
                  </div>
                  <Search size={22} />
                </div>
                <div className="case-filters">
                  <SlidersHorizontal size={16} />
                  <label className="sr-only" htmlFor="category-filter">
                    {t("filter.category")}
                  </label>
                  <select
                    id="category-filter"
                    value={category}
                    onChange={(e) => {
                      setCategory(e.target.value);
                      resetSelection();
                    }}
                  >
                    <option value="all">{t("filter.allCategories")}</option>
                    {result.categories
                      .filter((c) => c.count > 0)
                      .map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label}
                        </option>
                      ))}
                  </select>
                  <label className="sr-only" htmlFor="severity-filter">
                    {t("filter.severity")}
                  </label>
                  <select
                    id="severity-filter"
                    value={severity}
                    onChange={(e) => {
                      setSeverity(e.target.value as Severity | "all");
                      resetSelection();
                    }}
                  >
                    <option value="all">{t("filter.allSeverities")}</option>
                    <option value="high">{t("severity.high")}</option>
                    <option value="medium">{t("severity.medium")}</option>
                    <option value="low">{t("severity.low")}</option>
                    <option value="info">{t("severity.info")}</option>
                  </select>
                </div>
                {selected.length > 0 && (
                  <div className="selection-context">
                    <div>
                      <span>
                        {related.length > 1
                          ? t("selection.shared", { count: related.length })
                          : t("selection.selected")}
                      </span>
                      <button
                        className="icon-button"
                        aria-label={t("selection.clear")}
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
                            data-kind={
                              f.weight > 0 ? "concern" : "informational"
                            }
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
                {filtered.length !== result.findings.length && (
                  <p className="filter-count" role="status">
                    {t("filter.count", {
                      count: filtered.length,
                      total: result.findings.length,
                    })}
                  </p>
                )}
                {!filtered.length && (
                  <div className="case-empty-message">
                    <h3>
                      {result.findings.length
                        ? t("filter.empty")
                        : t("results.empty")}
                    </h3>
                    <p>
                      {result.findings.length
                        ? t("filter.retry")
                        : t("results.emptyHint")}
                    </p>
                    {result.findings.length > 0 && (
                      <button
                        className="text-button"
                        onClick={() => {
                          setCategory("all");
                          setSeverity("all");
                        }}
                      >
                        {t("filter.clear")}
                      </button>
                    )}
                  </div>
                )}
                <div
                  className="finding-list"
                  role="group"
                  aria-label={t("results.group")}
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
      <AnalysisLimitations result={result} />
    </>
  );
}
