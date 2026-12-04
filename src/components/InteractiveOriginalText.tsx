import { useLanguage } from "../i18n/context";
import { useEffect, useMemo, useRef } from "react";
import type { RiskIndicator } from "../types/analysis";
import { evidenceSegments } from "../utils/investigation";

export interface EvidenceReveal {
  id: string;
  sequence: number;
  focus: boolean;
}
export function InteractiveOriginalText({
  text,
  findings,
  selectedIds,
  onSelect,
  reveal,
  visible,
}: {
  text: string;
  findings: RiskIndicator[];
  selectedIds: string[];
  onSelect: (ids: string[]) => void;
  reveal: EvidenceReveal | null;
  visible: boolean;
}) {
  const { t } = useLanguage();
  const root = useRef<HTMLDivElement>(null);
  const segments = useMemo(
    () => evidenceSegments(text, findings),
    [text, findings],
  );
  useEffect(() => {
    if (!visible || !reveal) return;
    const target = Array.from(
      root.current?.querySelectorAll<HTMLButtonElement>("[data-finding-ids]") ??
        [],
    ).find((button) =>
      button.dataset.findingIds?.split(" ").includes(reveal.id),
    );
    if (!target) return;
    if (reveal.focus) target.focus({ preventScroll: true });
    target.scrollIntoView({
      block: "nearest",
      inline: "nearest",
      behavior: "auto",
    });
  }, [reveal, visible]);
  return (
    <div
      className="interactive-original"
      ref={root}
      aria-label={t("source.original")}
    >
      {segments.map((segment) => {
        if (!segment.findingIds.length)
          return <span key={segment.start}>{segment.text}</span>;
        const selected = segment.findingIds.some((id) =>
          selectedIds.includes(id),
        );
        const weighted = findings.some(
          (f) => segment.findingIds.includes(f.id) && f.weight > 0,
        );
        const highConcern = findings.some(
          (f) =>
            segment.findingIds.includes(f.id) &&
            f.weight > 0 &&
            f.severity === "high",
        );
        return (
          <button
            type="button"
            key={segment.start}
            className={`evidence-highlight ${weighted ? "weighted" : "informational"}`}
            data-finding-ids={segment.findingIds.join(" ")}
            data-severity={highConcern ? "high" : undefined}
            aria-pressed={selected}
            aria-label={t("source.explore", {
              text: segment.text,
              count: segment.findingIds.length,
            })}
            onClick={() => onSelect(segment.findingIds)}
          >
            {segment.text}
          </button>
        );
      })}
    </div>
  );
}
