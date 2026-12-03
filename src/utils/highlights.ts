import type { Evidence } from "../types/analysis";

export interface TextSegment {
  text: string;
  highlighted: boolean;
  start: number;
}
/** Merge overlapping ranges so text is rendered once, in its original order. */
export function highlightSegments(
  text: string,
  evidence: Evidence[],
): TextSegment[] {
  const ranges = evidence
    .filter(
      (e) =>
        e.start >= 0 &&
        e.end <= text.length &&
        e.start < e.end &&
        text.slice(e.start, e.end) === e.text,
    )
    .map((e) => ({ start: e.start, end: e.end }))
    .sort((a, b) => a.start - b.start || a.end - b.end);
  const merged: { start: number; end: number }[] = [];
  for (const range of ranges) {
    const last = merged.at(-1);
    if (last && range.start <= last.end)
      last.end = Math.max(last.end, range.end);
    else merged.push({ ...range });
  }
  const segments: TextSegment[] = [];
  let cursor = 0;
  for (const range of merged) {
    if (cursor < range.start)
      segments.push({
        text: text.slice(cursor, range.start),
        highlighted: false,
        start: cursor,
      });
    segments.push({
      text: text.slice(range.start, range.end),
      highlighted: true,
      start: range.start,
    });
    cursor = range.end;
  }
  if (cursor < text.length)
    segments.push({
      text: text.slice(cursor),
      highlighted: false,
      start: cursor,
    });
  return segments;
}
