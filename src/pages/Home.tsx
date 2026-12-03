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

const CLUES = {
  suspended: {
    title: "Pressure through consequences",
    explanation:
      "Threatening account suspension can pressure you into acting before verifying a request.",
  },
  code: {
    title: "A request for a secret",
    explanation:
      "Requests to share verification codes may be attempts to gain access to an account.",
  },
  immediately: {
    title: "An artificial deadline",
    explanation:
      "Urgency can discourage independent verification. Pause and check through a channel you know.",
  },
};
export function Home() {
  const [clue, setClue] = useState<keyof typeof CLUES>("code");
  const phrase = (id: keyof typeof CLUES, text: string) => (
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
          <p className="eyebrow">
            <span /> A closer look at digital trust
          </p>
          <h1>
            Understand
            <br />
            before you <em>trust.</em>
          </h1>
          <p className="hero-description">
            Look beyond a suspicious message or a privacy policy. See the
            evidence, understand the concern, choose your next step.
          </p>
          <div className="hero-actions">
            <Link to="/scam" className="button button-primary">
              <ScanText size={19} /> Check a message
            </Link>
            <Link to="/privacy" className="button button-secondary">
              <FileText size={18} /> Review a privacy policy
            </Link>
          </div>
          <p className="hero-assurance">
            <LockKeyhole size={17} />
            <span>
              Your text is processed in your browser and is not uploaded for
              analysis.
            </span>
          </p>
        </div>
        <div
          className="hero-case"
          aria-label="Interactive fictional message preview"
        >
          <div className="specimen interactive-specimen">
            <div className="specimen-top">
              <span className="specimen-sender">
                <span className="avatar">N</span>
                <span>
                  Northstar support<small>Fictional educational example</small>
                </span>
              </span>
              <Search size={19} />
            </div>
            <div
              className="specimen-message"
              role="group"
              aria-label="Select a phrase to explore its meaning"
            >
              Your account will be {phrase("suspended", "suspended")}.<br />
              Send your {phrase("code", "verification code")}{" "}
              {phrase("immediately", "immediately")} to restore access.
            </div>
            <p className="specimen-note">
              Select a highlighted phrase. This preview is curated, not a live
              analysis.
            </p>
          </div>
          <SherpawMascot
            state="ready"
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
            <span className="eyebrow">A clue worth checking</span>
            <strong>{CLUES[clue].title}</strong>
            <p>{CLUES[clue].explanation}</p>
          </div>
        </div>
      </section>
      <section className="home-tools page-width" aria-labelledby="tools-title">
        <div className="section-heading">
          <h2 id="tools-title">Choose what to investigate.</h2>
          <span>English & Bahasa Indonesia inputs</span>
        </div>
        <div className="home-tool-links">
          <Link to="/scam">
            <ScanText size={26} />
            <div>
              <h3>A message or offer</h3>
              <p>
                Examine pressure, sensitive requests and unusual payment
                patterns.
              </p>
            </div>
            <span>Scam analyzer</span>
          </Link>
          <Link to="/privacy">
            <FileText size={26} />
            <div>
              <h3>A policy or agreement</h3>
              <p>
                Review concerning clauses and what the provided text discloses.
              </p>
            </div>
            <span>Privacy analyzer</span>
          </Link>
        </div>
      </section>
      <section className="honesty-note page-width home-limit">
        <CircleHelp size={21} />
        <p>
          <strong>A reading aid, not a safety verdict.</strong> Transparent
          rules can miss or misinterpret wording. A low score does not establish
          safety.
        </p>
        <Link to="/methodology">How it works</Link>
      </section>
    </>
  );
}
