import { Link } from "react-router-dom";
import {
  BookOpen,
  ExternalLink,
  FlaskConical,
  LockKeyhole,
} from "lucide-react";
import { CATEGORIES, ENGINE_VERSION, LEVELS } from "../rules/categories";
import { SCAM_RULES } from "../rules/scam";
import { PRIVACY_RULES } from "../rules/privacy";
import { COMPOUND_RULES } from "../engines/scam/compounds";

export function Methodology() {
  return (
    <article className="document-page page-width">
      <header className="document-header">
        <p className="eyebrow">
          <BookOpen size={16} /> Our methodology · Engine {ENGINE_VERSION}
        </p>
        <h1>
          No black box.
          <br />
          <em>Just a closer look.</em>
        </h1>
        <p>
          Every score starts with a rule. Every finding comes with evidence.
          Here’s what TrustLens can tell you, and where its limits begin.
        </p>
      </header>
      <div className="document-layout">
        <aside className="document-nav" aria-label="On this page">
          <a href="#how">How it works</a>
          <a href="#score">The score</a>
          <a href="#rules">Rules & weights</a>
          <a href="#coverage">Policy coverage</a>
          <a href="#limits">Known limitations</a>
          <a href="#sources">Sources</a>
        </aside>
        <div className="document-body">
          <section id="how">
            <p className="eyebrow">Transparent by design</p>
            <h2>Patterns, explained in context.</h2>
            <p>
              TrustLens uses deterministic English and Indonesian rules, not a
              generative AI model. Your browser normalizes text, looks for
              contextual patterns, parses URL structure offline and extracts the
              exact original evidence. No external service receives your input.
            </p>
            <ol className="method-steps">
              <li>
                <strong>Read the text.</strong> Unicode compatibility
                normalization and case folding help match variations. A
                character map preserves original UTF-16 offsets.
              </li>
              <li>
                <strong>Check context.</strong> Nearby wording and basic
                negation checks reduce obvious false positives. “Never share
                your OTP” is treated differently from “Send your OTP now.”
              </li>
              <li>
                <strong>Keep the evidence.</strong> Each rule creates one
                observation with up to three exact spans. Repetition never
                multiplies the rule’s weight.
              </li>
              <li>
                <strong>Add bounded weights.</strong> Category caps limit
                accumulation; combinations can add points when indicators occur
                nearby.
              </li>
            </ol>
            <div className="inline-note">
              <LockKeyhole size={20} />
              <p>
                Analyzed links are plain text. TrustLens never visits, fetches,
                resolves or opens their destinations.
              </p>
            </div>
          </section>
          <section id="score">
            <h2>What the number means.</h2>
            <p>
              The <strong>risk indicator score</strong> for messages and{" "}
              <strong>concern score</strong> for policies describe matched
              wording. Neither is a probability, confidence measure or safety
              rating.
            </p>
            <pre className="formula">
              {
                "total before cap = sum(capped category contributions)\nfinal score = min(100, total before cap)"
              }
            </pre>
            <p>
              Combined signals form their own category capped at 40. Within a
              category, rules receive weight in the documented rule order, up to
              the cap. The result shows both base and applied weights. In the
              Score breakdown, you can inspect the total before the overall cap
              and trace combined signals back to their evidence. Combined
              signals are counted once in their own category.
            </p>
            <div className="level-list">
              {LEVELS.map((l) => (
                <div key={l.min}>
                  <strong>
                    {l.min}–{l.max}
                  </strong>
                  <span>{l.label}</span>
                </div>
              ))}
            </div>
            <p>
              Example: urgency (12) + a secret request (28) + their compound
              rule (15) = <strong>55 / 100, elevated concern</strong>, assuming
              no other rules match.
            </p>
            <p className="callout">
              <FlaskConical size={20} /> Weights, caps and thresholds are
              original prototype design decisions. They are not scientifically
              validated and are not endorsed by the reference organizations.
            </p>
          </section>
          <section id="rules">
            <h2>The active rules.</h2>
            <p>
              Zero-point observations describe disclosed practices or protective
              wording. They do not reduce concern points, and they do not verify
              how a provider behaves.
            </p>
            {(["scam", "privacy"] as const).map((mode) => (
              <div key={mode}>
                <h3>
                  {mode === "scam" ? "Scam indicators" : "Privacy observations"}
                </h3>
                <div className="table-scroll">
                  <table>
                    <caption className="sr-only">
                      {mode} rules and weights
                    </caption>
                    <thead>
                      <tr>
                        <th>Rule</th>
                        <th>Observation</th>
                        <th>Weight</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(mode === "scam" ? SCAM_RULES : PRIVACY_RULES).map(
                        (r) => (
                          <tr key={r.id}>
                            <td>{r.id}</td>
                            <td>{r.title}</td>
                            <td>{r.weight}</td>
                          </tr>
                        ),
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
            <h3>Offline URL structure</h3>
            <p>
              U01 shortened host: 12. U02 numeric address: 14. U03 punycode
              hostname: 10. U04 embedded user information, more than five
              hostname labels or a URL longer than 220 characters: 12. URL
              findings share the link category cap of 22. A hostname’s
              reputation is never checked.
            </p>
            <h3>Combined message signals</h3>
            <ul>
              {COMPOUND_RULES.map((r) => (
                <li key={r.id}>
                  {r.id}: {r.title} — {r.weight} points.
                </li>
              ))}
            </ul>
            <p>
              Supporting findings must occur within 600 original-text
              characters. The job context must also appear within 180 characters
              of fee evidence. This is a proximity heuristic, not semantic
              understanding.
            </p>
            <h3>Category caps</h3>
            <div className="cap-grid">
              {CATEGORIES.map((c) => (
                <div key={c.id}>
                  <span>{c.label}</span>
                  <strong>{c.cap}</strong>
                </div>
              ))}
            </div>
          </section>
          <section id="coverage">
            <h2>Disclosure is a separate question.</h2>
            <p>
              Privacy analysis checks nine disclosure topics: collection,
              recipients, tracking, retention, user controls, policy changes,
              content usage, international transfers and purposes. Each receives
              “Detected,” “Not detected in provided text” or “Unclear or needs
              review.”
            </p>
            <p>
              Missing disclosures add <strong>zero points</strong>. In excerpt
              mode, an absent topic may appear elsewhere in the complete policy.
              “Detected” means related wording exists, not that it is complete
              or legally sufficient. This is not a regulatory compliance
              checklist.
            </p>
          </section>
          <section id="limits">
            <h2>A lens has limits.</h2>
            <ul>
              <li>
                A low score is never proof of safety. New scams, subtle wording,
                sarcasm, obfuscation and context can escape these rules.
              </li>
              <li>
                Negation handling is deliberately basic. Reported speech, mixed
                clauses and long dependencies can produce false positives or
                misses.
              </li>
              <li>
                Only English and Indonesian are supported; language detection
                uses a small vocabulary and may reject unusual valid text.
              </li>
              <li>
                URL checks cannot establish reputation, destination contents,
                ownership, or whether a link is harmful.
              </li>
              <li>
                Policy wording cannot verify implementation, lawful processing,
                enforceability or a provider’s trustworthiness.
              </li>
              <li>
                Inputs below 20 characters or four words receive no score.
                Inputs are limited to 100,000 UTF-16 characters; use excerpts
                for longer documents.
              </li>
            </ul>
          </section>
          <section id="sources">
            <h2>The ideas behind the rules.</h2>
            <p>
              These sources inform general indicators and transparency concepts.
              TrustLens’s numeric scoring is independent prototype work.
            </p>
            <a
              className="source-link"
              href="https://consumer.ftc.gov/articles/how-avoid-scam"
              target="_blank"
              rel="noreferrer"
            >
              FTC — How to avoid a scam <ExternalLink size={16} />
            </a>
            <a
              className="source-link"
              href="https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams"
              target="_blank"
              rel="noreferrer"
            >
              FTC — Recognize and avoid phishing <ExternalLink size={16} />
            </a>
            <a
              className="source-link"
              href="https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/what-privacy-information-should-we-provide/"
              target="_blank"
              rel="noreferrer"
            >
              ICO — Privacy information and transparency{" "}
              <ExternalLink size={16} />
            </a>
            <p>
              There is no affiliation or endorsement. ICO guidance is a
              conceptual reference for disclosure, not a legal verdict about a
              service.
            </p>
            <Link to="/scam" className="button button-primary">
              Try the analyzer
            </Link>
          </section>
        </div>
      </div>
    </article>
  );
}
