import { Link } from "react-router-dom";
import {
  ShieldCheck,
  ScanText,
  FileText,
  LockKeyhole,
  Languages,
  Search,
  Check,
  CircleHelp,
  ExternalLink,
} from "lucide-react";

export function Home() {
  return (
    <>
      <section className="home-hero page-width">
        <div className="hero-copy">
          <p className="eyebrow">
            <span /> A clearer view of digital trust
          </p>
          <h1>
            Understand
            <br />
            before you <em>trust.</em>
          </h1>
          <p className="hero-description">
            A suspicious message. A privacy policy you didn’t read.
            <br className="desktop-break" /> Get a clearer picture before you
            take the next step.
          </p>
          <div className="hero-actions">
            <Link to="/scam" className="button button-primary">
              <ScanText size={19} /> Check a message
            </Link>
            <Link to="/privacy" className="button button-secondary">
              Read a privacy policy
            </Link>
          </div>
          <p className="hero-assurance">
            <LockKeyhole size={15} /> Your text stays in your browser. Always.
          </p>
        </div>
        <div
          className="hero-illustration"
          aria-label="Illustration: a message examined for evidence"
        >
          <div className="illustration-orbit orbit-one" />
          <div className="illustration-orbit orbit-two" />
          <div className="specimen">
            <div className="specimen-top">
              <span className="specimen-sender">
                <span className="avatar">N</span>
                <span>
                  Northstar support<small>Fictional message</small>
                </span>
              </span>
              <span className="specimen-time">Just now</span>
            </div>
            <p>
              Your account will be <mark>suspended</mark>.<br />
              Send your <mark>verification code</mark>
              <br />
              <mark>immediately</mark> to restore access.
            </p>
            <div className="specimen-note">
              <Search size={15} /> Look closer before you respond.
            </div>
          </div>
          <div className="evidence-float">
            <span className="evidence-float-icon">
              <ShieldCheck size={27} />
            </span>
            <div>
              <strong>The evidence, explained.</strong>
              <span>Understand what deserves a second look.</span>
            </div>
          </div>
          <span className="illustration-caption">
            LESS GUESSWORK. MORE CONTEXT.
          </span>
        </div>
      </section>
      <section
        className="tool-section page-width"
        aria-labelledby="tools-title"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">Your digital second opinion</p>
            <h2 id="tools-title">What would you like to understand?</h2>
          </div>
          <span>Two tools. One more informed you.</span>
        </div>
        <div className="tool-grid">
          <Link className="tool-card" to="/scam">
            <div className="tool-card-top">
              <span className="tool-icon">
                <ScanText size={26} />
              </span>
              <span className="text-link">
                Open analyzer <ExternalLink size={15} />
              </span>
            </div>
            <h3>Does this message feel off?</h3>
            <p>
              Spot pressure, unusual requests and other scam indicators in
              messages, emails and offers.
            </p>
            <div className="tool-tags">
              <span>Messages & emails</span>
              <span>English & Indonesian</span>
            </div>
          </Link>
          <Link className="tool-card" to="/privacy">
            <div className="tool-card-top">
              <span className="tool-icon">
                <FileText size={26} />
              </span>
              <span className="text-link">
                Open analyzer <ExternalLink size={15} />
              </span>
            </div>
            <h3>What are you agreeing to?</h3>
            <p>
              Make sense of data sharing, tracking and the privacy choices
              buried in a policy.
            </p>
            <div className="tool-tags">
              <span>Policies & terms</span>
              <span>Full text or excerpts</span>
            </div>
          </Link>
        </div>
      </section>
      <section className="principles page-width">
        <div>
          <LockKeyhole />
          <h3>Private, by default.</h3>
          <p>No uploads, accounts or stored messages.</p>
        </div>
        <div>
          <Search />
          <h3>Evidence over guesswork.</h3>
          <p>Every finding points to your original text.</p>
        </div>
        <div>
          <Languages />
          <h3>Built for everyday words.</h3>
          <p>English and Indonesian. Plain explanations.</p>
        </div>
      </section>
      <section className="honesty-note page-width">
        <CircleHelp size={21} />
        <p>
          <strong>A useful lens, not a safety guarantee.</strong> TrustLens
          finds patterns using transparent rules. It can miss things. A low
          score doesn’t mean a message or policy is safe.
        </p>
        <Link to="/methodology">
          <Check size={15} /> See how it works
        </Link>
      </section>
    </>
  );
}
