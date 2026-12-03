import type { Ref } from "react";
import { Check, FlaskConical, LockKeyhole, Search, Trash2 } from "lucide-react";
import type { AnalysisMode } from "../types/analysis";
import type { AnalyzerSession } from "../utils/analyzerSession";
import { EXAMPLES } from "../data/examples";
import { MAX_INPUT_LENGTH } from "../rules/categories";

export function AnalyzerInput({
  mode,
  session,
  busy,
  error,
  inputRef,
  onText,
  onScope,
  onExample,
  onClear,
  onRun,
}: {
  mode: AnalysisMode;
  session: AnalyzerSession;
  busy: boolean;
  error: string;
  inputRef: Ref<HTMLTextAreaElement>;
  onText: (text: string) => void;
  onScope: (scope: AnalyzerSession["scope"]) => void;
  onExample: (id: string) => void;
  onClear: () => void;
  onRun: () => void;
}) {
  return (
    <form
      className="case-input-form"
      aria-labelledby="input-title"
      onSubmit={(event) => {
        event.preventDefault();
        onRun();
      }}
    >
      <div className="input-heading">
        <h2 id="input-title">
          {mode === "scam" ? "Your message" : "Policy text"}
        </h2>
        <span>English / Bahasa Indonesia</span>
      </div>
      <div className="example-picker">
        <FlaskConical size={18} />
        <label className="sr-only" htmlFor="example-select">
          Load a fictional example
        </label>
        <select
          id="example-select"
          value={session.example}
          disabled={busy}
          onChange={(event) => onExample(event.target.value)}
        >
          <option value="">Try a fictional example</option>
          {EXAMPLES.filter((e) => e.mode === mode).map((e) => (
            <option value={e.id} key={e.id}>
              {e.title} ({e.language})
            </option>
          ))}
        </select>
      </div>
      {session.example && (
        <p className="loaded-example">
          <Check size={14} /> Fictional demo text. No real organization or
          person.
        </p>
      )}
      {mode === "privacy" && (
        <fieldset className="case-scope">
          <legend>Provided text</legend>
          <label>
            <input
              type="radio"
              name="scope"
              value="full"
              checked={session.scope === "full"}
              disabled={busy}
              onChange={() => onScope("full")}
            />{" "}
            Full policy
          </label>
          <label>
            <input
              type="radio"
              name="scope"
              value="excerpt"
              checked={session.scope === "excerpt"}
              disabled={busy}
              onChange={() => onScope("excerpt")}
            />{" "}
            Partial excerpt
          </label>
        </fieldset>
      )}
      <label htmlFor="analysis-text" className="sr-only">
        {mode === "scam" ? "Message to analyze" : "Policy to analyze"}
      </label>
      <textarea
        id="analysis-text"
        ref={inputRef}
        value={session.text}
        maxLength={MAX_INPUT_LENGTH}
        disabled={busy}
        onChange={(event) => onText(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby="input-help input-count input-error"
        placeholder={
          mode === "scam"
            ? "Paste an SMS, WhatsApp message, email or offer…"
            : "Paste a privacy policy, terms of service or a specific clause…"
        }
        spellCheck={false}
      />
      <div className="case-input-toolbar">
        <button
          type="button"
          className="text-button"
          disabled={busy || (!session.text && !session.result)}
          onClick={onClear}
        >
          <Trash2 size={15} /> Clear text
        </button>
        <span id="input-count">
          {session.text.length.toLocaleString()} / 100,000 characters
        </span>
      </div>
      <div id="input-error" role="alert">
        {error && <p className="error-message">{error}</p>}
      </div>
      <button
        type="submit"
        className="button button-primary case-analyze"
        disabled={busy}
      >
        <Search size={18} />
        {busy
          ? "Analyzing in your browser…"
          : mode === "scam"
            ? "Analyze message"
            : "Analyze policy"}
      </button>
      <p className="case-input-privacy" id="input-help">
        <LockKeyhole size={17} />
        <span>
          Your text is processed in your browser and is not uploaded for
          analysis. Avoid actual passwords, active OTPs or financial
          credentials.
        </span>
      </p>
    </form>
  );
}
