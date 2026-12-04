import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ScanText,
  FileText,
  LockKeyhole,
  Search,
  CircleHelp,
} from "lucide-react";
import { SherpawMascot } from "../components/SherpawMascot";
import { useLanguage } from "../i18n/context";

type Clue = "suspended" | "code" | "immediately";
export function Home() {
  const { t } = useLanguage();
  const [clue, setClue] = useState<Clue | null>(null);
  const phrase = (id: Clue, text: string) => (
    <button
      className="hero-clue"
      aria-pressed={clue === id}
      aria-controls="hero-clue-copy"
      onClick={() => setClue(id)}
    >
      {text}
    </button>
  );
  return (
    <>
      <section className="home-hero page-width refined-hero">
        <div className="hero-copy">
          <h1>
            {t("home.understand")}
            <br /> {t("home.before")} <em>{t("home.trust")}</em>
          </h1>
          <p className="hero-description">{t("home.description")}</p>
          <div className="hero-actions">
            <Link to="/scam" className="button button-primary">
              <ScanText size={19} />
              {t("home.check")}
            </Link>
            <Link to="/privacy" className="button button-secondary">
              <FileText size={18} />
              {t("home.review")}
            </Link>
          </div>
          <p className="hero-assurance">
            <LockKeyhole size={17} />
            <span>{t("privacy.local")}</span>
          </p>
        </div>
        <div className="hero-case" aria-label={t("home.preview")}>
          <div className="specimen interactive-specimen">
            <div className="specimen-top">
              <span className="specimen-sender">
                <span className="avatar">N</span>
                <span>
                  <span lang="en">Northstar support</span>
                  <small>{t("home.fictional")}</small>
                </span>
              </span>
              <Search size={19} aria-hidden="true" />
            </div>
            <div
              className="specimen-message"
              role="group"
              lang="en"
              aria-label={t("home.select")}
            >
              Your account will be {phrase("suspended", "suspended")}.<br />
              Send your {phrase("code", "verification code")}{" "}
              {phrase("immediately", "immediately")} to restore access.
            </div>
            <p className="specimen-note">{t("home.curated")}</p>
          </div>
          <SherpawMascot
            state={clue === "code" ? "high" : clue ? "some" : "ready"}
            variant="hero"
            dialogue={false}
            priority
          />
          <div
            className="hero-clue-note"
            id="hero-clue-copy"
            aria-live="polite"
            aria-atomic="true"
          >
            <span className="eyebrow">{t("home.clue")}</span>
            <strong>{t(`home.${clue ?? "default"}.title`)}</strong>
            <p>{t(`home.${clue ?? "default"}.body`)}</p>
          </div>
        </div>
      </section>
      <section className="home-tools page-width" aria-labelledby="tools-title">
        <div className="section-heading">
          <h2 id="tools-title">{t("home.tools")}</h2>
          <span>{t("input.languages")}</span>
        </div>
        <div className="home-tool-links">
          <Link to="/scam">
            <ScanText size={26} />
            <div>
              <h3>{t("home.message")}</h3>
              <p>{t("home.message.body")}</p>
            </div>
            <span>{t("nav.scam")}</span>
          </Link>
          <Link to="/privacy">
            <FileText size={26} />
            <div>
              <h3>{t("home.policy")}</h3>
              <p>{t("home.policy.body")}</p>
            </div>
            <span>{t("nav.privacy")}</span>
          </Link>
        </div>
      </section>
      <section className="honesty-note page-width home-limit">
        <CircleHelp size={21} />
        <p>
          <strong>{t("home.boundary.title")}</strong> {t("home.boundary.body")}
        </p>
        <Link to="/methodology">{t("method.how")}</Link>
      </section>
    </>
  );
}
