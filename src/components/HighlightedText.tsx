import type { Evidence } from "../types/analysis";
import { highlightSegments } from "../utils/highlights";

export function HighlightedText({
  text,
  evidence,
}: {
  text: string;
  evidence: Evidence[];
}) {
  return (
    <div className="original-text">
      {highlightSegments(text, evidence).map((segment) =>
        segment.highlighted ? (
          <mark key={segment.start}>{segment.text}</mark>
        ) : (
          <span key={segment.start}>{segment.text}</span>
        ),
      )}
    </div>
  );
}
