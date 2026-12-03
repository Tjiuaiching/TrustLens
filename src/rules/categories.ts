import type { RiskCategory } from "../types/analysis";

export const CATEGORIES: RiskCategory[] = [
  { id: "urgency", label: "Urgency & pressure", cap: 18, mode: "scam" },
  { id: "threat", label: "Threats & intimidation", cap: 20, mode: "scam" },
  { id: "credentials", label: "Sensitive information", cap: 30, mode: "scam" },
  { id: "financial", label: "Financial manipulation", cap: 28, mode: "scam" },
  {
    id: "impersonation",
    label: "Impersonation signals",
    cap: 12,
    mode: "scam",
  },
  { id: "links", label: "Link behavior", cap: 22, mode: "scam" },
  { id: "secrecy", label: "Secrecy & isolation", cap: 15, mode: "scam" },
  { id: "installation", label: "Access & installation", cap: 25, mode: "scam" },
  { id: "collection", label: "Data collection", cap: 16, mode: "privacy" },
  { id: "sharing", label: "Data sharing", cap: 28, mode: "privacy" },
  { id: "tracking", label: "Tracking & profiling", cap: 20, mode: "privacy" },
  { id: "retention", label: "Data retention", cap: 18, mode: "privacy" },
  { id: "control", label: "Your controls", cap: 15, mode: "privacy" },
  { id: "changes", label: "Policy changes", cap: 12, mode: "privacy" },
  { id: "usage", label: "Content & data usage", cap: 20, mode: "privacy" },
  {
    id: "transfers",
    label: "International transfers",
    cap: 10,
    mode: "privacy",
  },
  { id: "purpose", label: "Purpose of processing", cap: 12, mode: "privacy" },
  { id: "compound", label: "Combined signals", cap: 40, mode: "both" },
];
export const ENGINE_VERSION = "1.0.0";
export const MAX_INPUT_LENGTH = 100_000;
export const MIN_INPUT_LENGTH = 20;
export const LEVELS = [
  { min: 0, max: 19, label: "Few indicators detected" },
  { min: 20, max: 39, label: "Some concerns" },
  { min: 40, max: 69, label: "Elevated concern" },
  { min: 70, max: 100, label: "High concern" },
] as const;
