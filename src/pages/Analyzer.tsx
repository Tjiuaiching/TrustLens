import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertCircle,
  BookOpen,
  Check,
  FileText,
  Fingerprint,
  FlaskConical,
  LockKeyhole,
  ScanText,
  Search,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import type { AnalysisMode, AnalysisResult } from "../types/analysis";
import { EXAMPLES } from "../data/examples";
import { analyze } from "../engines/analyze";
import { MAX_INPUT_LENGTH } from "../rules/categories";
import { Results } from "../components/Results";

export function Analyzer({ mode }: { mode: AnalysisMode }) {
  const [text, setText] = useState("");
  const [scope, setScope] = useState<"full" | "excerpt">("full");
  const [example, setExample] = useState("");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [dirty, setDirty] = useState(false);
  const textarea = useRef<HTMLTextAreaElement>(null);
  const resultsHeading = useRef<HTMLHeadingElement>(null);
  const isScam = mode === "scam";
  const Icon = isScam ? ScanText : FileText;
  const updateText = (value: string) => {
    setText(value);
    setExample("");
    setError("");
    if (result) setDirty(true);
  };
  const clear = () => {
    setText("");
    setResult(null);
    setError("");
    setExample("");
    setDirty(false);
    textarea.current?.focus();
  };
  const run = async () => {
    setError("");
    if (!text.trim()) {
      setError("Paste a message or policy, or load a fictional example first.");
      textarea.current?.focus();
      return;
    }
    setBusy(true);
    // Yield one frame so long documents do not hide the accessible working state.
    await new Promise<void>((resolve) =>
      requestAnimationFrame(() => resolve()),
    );
    try {
      setResult(analyze({ text, mode, scope }));
      setDirty(false);
    } catch {
      setError(
        "The analysis could not finish. Try a shorter excerpt. Your text has not been uploaded.",
      );
    } finally {
      setBusy(false);
    }
    requestAnimationFrame(() => resultsHeading.current?.focus());
  };
  return (
    <div className="page-width analyzer-page">
      <div className="page-intro">
        <p className="eyebrow">
          <Icon size={16} />{" "}
          {isScam ? "Scam analyzer" : "Privacy policy analyzer"}
        </p>
        <h1>
          {isScam
            ? "A second look before you respond."
            : "Know what’s in the fine print."}
        </h1>
        <p>
          {isScam
            ? "Look for pressure, unusual requests and patterns that deserve a closer look."
            : "Understand data practices, concerning clauses and the choices available to you."}
        </p>
      </div>
      <div className="analysis-workspace">
        <section className="input-pane" aria-labelledby="input-title">
          <div className="pane-heading">
            <h2 id="input-title">{isScam ? "Your message" : "Your policy"}</h2>
            <span>English / Bahasa Indonesia</span>
          </div>
          <div className="example-picker">
            <FlaskConical size={17} />
            <label className="sr-only" htmlFor="example-select">
              Load a fictional example
            </label>
            <select
              id="example-select"
              value={example}
              disabled={busy}
              onChange={(e) => {
                const ex = EXAMPLES.find((x) => x.id === e.target.value);
                setExample(e.target.value);
                if (ex) {
                  setText(ex.text);
                  setScope(ex.scope ?? "full");
                  setError("");
                  if (result) setDirty(true);
                }
              }}
            >
              <option value="">Try a fictional example</option>
              {EXAMPLES.filter((e) => e.mode === mode).map((e) => (
                <option key={e.id} value={e.id}>
                  {e.title} ({e.language})
                </option>
              ))}
            </select>
          </div>
          {example && (
            <p className="example-label">
              <Check size={14} /> Fictional demo text. No real organization or
              person.
            </p>
          )}
          {!isScam && (
            <fieldset className="scope-field">
              <legend>What are you analyzing?</legend>
              <label>
                <input
                  type="radio"
                  name="scope"
                  value="full"
                  checked={scope === "full"}
                  disabled={busy}
                  onChange={() => {
                    setScope("full");
                    if (result) setDirty(true);
                  }}
                />{" "}
                Full policy
              </label>
              <label>
                <input
                  type="radio"
                  name="scope"
                  value="excerpt"
                  checked={scope === "excerpt"}
                  disabled={busy}
                  onChange={() => {
                    setScope("excerpt");
                    if (result) setDirty(true);
                  }}
                />{" "}
                Partial excerpt
              </label>
            </fieldset>
          )}
          <label htmlFor="analysis-text" className="sr-only">
            {isScam ? "Message to analyze" : "Policy to analyze"}
          </label>
          <textarea
            ref={textarea}
            id="analysis-text"
            value={text}
            disabled={busy}
            maxLength={MAX_INPUT_LENGTH}
            onChange={(e) => updateText(e.target.value)}
            placeholder={
              isScam
                ? "Paste an SMS, WhatsApp message, email or offer here…\n\nThe more context you include, the more useful the analysis."
                : "Paste a privacy policy, terms of service or a specific clause here…\n\nIf this is only part of the policy, select “Partial excerpt” above."
            }
            aria-invalid={Boolean(error)}
            aria-describedby="input-help input-count input-error"
            spellCheck={false}
          />
          <div className="input-toolbar">
            <button
              type="button"
              className="text-button"
              disabled={!text || busy}
              onClick={clear}
            >
              <Trash2 size={15} /> Clear text
            </button>
            <span id="input-count">
              {text.length.toLocaleString()} / 100,000 characters
            </span>
          </div>
          <div className="privacy-notice" id="input-help">
            <LockKeyhole size={17} />
            <p>
              <strong>Your text stays with you.</strong> Processed in your
              browser, never uploaded for analysis. Avoid pasting actual
              passwords, active OTPs or financial credentials.
            </p>
          </div>
          <div id="input-error" role="alert">
            {error && (
              <p className="error-message">
                <AlertCircle size={17} />
                {error}
              </p>
            )}
          </div>
          <button
            type="button"
            className="button button-primary analyze-button"
            disabled={busy}
            onClick={() => void run()}
          >
            <Search size={19} />
            {busy
              ? "Analyzing in your browser…"
              : isScam
                ? "Analyze message"
                : "Analyze policy"}
          </button>
          <p className="input-disclaimer">
            A reading aid, not a verdict.{" "}
            <Link to="/methodology">How the analysis works</Link>
          </p>
        </section>
        <section
          className="result-pane"
          aria-labelledby="result-title"
          aria-busy={busy}
        >
          <div className="pane-heading">
            <h2 id="result-title" ref={resultsHeading} tabIndex={-1}>
              Your insights
            </h2>
            {result && (
              <button className="text-button" onClick={clear} disabled={busy}>
                Start fresh
              </button>
            )}
          </div>
          {dirty && (
            <p className="stale-notice" role="status">
              <AlertCircle size={17} /> Text or scope changed. Run analysis
              again to update these results.
            </p>
          )}
          <div className="sr-only" role="status" aria-live="polite">
            {busy
              ? "Analysis in progress"
              : result
                ? `Analysis finished. ${result.level}. ${result.score === null ? "No score assigned." : `Score ${result.score} out of 100.`}`
                : ""}
          </div>
          {result ? (
            <Results
              key={`${result.originalText}-${result.scope}`}
              result={result}
            />
          ) : (
            <div className="insight-empty">
              <div className="empty-lens">
                <ShieldCheck size={42} strokeWidth={1.4} />
                <span />
              </div>
              <p className="eyebrow">A little context goes a long way</p>
              <h3>Clarity starts here.</h3>
              <p>
                {isScam
                  ? "Add a message to see what deserves a closer look, and why."
                  : "Add policy text to see concerning clauses and disclosure coverage."}
              </p>
              <div className="empty-steps">
                <span>
                  <Search size={17} /> Transparent, rule-based insights
                </span>
                <span>
                  <BookOpen size={17} /> Evidence from your original text
                </span>
                <span>
                  <Fingerprint size={17} /> Nothing leaves your browser
                </span>
              </div>
            </div>
          )}
        </section>
      </div>
      <div className="analyzer-bottom">
        <ShieldCheck size={18} />
        <p>
          TrustLens can help you notice patterns. It cannot verify identity,
          guarantee safety or determine legal compliance.
        </p>
        <Link to={isScam ? "/privacy" : "/scam"}>
          Try the {isScam ? "privacy" : "scam"} analyzer
        </Link>
      </div>
    </div>
  );
}
