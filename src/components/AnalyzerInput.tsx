import { useLanguage } from "../i18n/context";
import type { Ref } from "react";
import { Check, FlaskConical, LockKeyhole, Search, Trash2 } from "lucide-react";
import type { AnalysisMode } from "../types/analysis";
import type { AnalyzerSession } from "../utils/analyzerSession";
import { EXAMPLES } from "../data/examples";
import { MAX_INPUT_LENGTH } from "../rules/categories";
import type { TranslationKey } from "../i18n/translate";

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
  const { t, number } = useLanguage();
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
          {mode === "scam" ? t("input.message") : t("input.policy")}
        </h2>
        <span>{t("input.languages")}</span>
      </div>
      <div className="example-picker">
        <FlaskConical size={18} />
        <label className="sr-only" htmlFor="example-select">
          {t("input.load")}
        </label>
        <select
          id="example-select"
          value={session.example}
          disabled={busy}
          onChange={(event) => onExample(event.target.value)}
        >
          <option value="">{t("input.try")}</option>
          {EXAMPLES.filter((e) => e.mode === mode).map((e) => (
            <option value={e.id} key={e.id}>
              {t(`example.${e.id}` as TranslationKey)} ({e.language})
            </option>
          ))}
        </select>
      </div>
      {session.example && (
        <p className="loaded-example">
          <Check size={14} />
          {t("input.fiction")}
        </p>
      )}
      {mode === "privacy" && (
        <fieldset className="case-scope">
          <legend>{t("input.provided")}</legend>
          <label>
            <input
              type="radio"
              name="scope"
              value="full"
              checked={session.scope === "full"}
              disabled={busy}
              onChange={() => onScope("full")}
            />{" "}
            {t("input.full")}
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
            {t("input.excerpt")}
          </label>
        </fieldset>
      )}
      <label htmlFor="analysis-text" className="sr-only">
        {mode === "scam" ? t("input.messageLabel") : t("input.policyLabel")}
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
            ? t("input.messagePlaceholder")
            : t("input.policyPlaceholder")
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
          <Trash2 size={15} />
          {t("input.clear")}
        </button>
        <span id="input-count">
          {t("input.count", {
            count: number(session.text.length),
            max: number(MAX_INPUT_LENGTH),
          })}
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
          ? t("input.pending")
          : mode === "scam"
            ? t("input.analyzeMessage")
            : t("input.analyzePolicy")}
      </button>
      <p className="case-input-privacy" id="input-help">
        <LockKeyhole size={17} />
        <span>
          {t("privacy.local")} {t("input.secrets")}
        </span>
      </p>
    </form>
  );
}
