import { Fingerprint, HardDrive, LockKeyhole, Network } from "lucide-react";
import { Link } from "react-router-dom";

export function About() {
  return (
    <article className="document-page about-page page-width">
      <header className="document-header">
        <p className="eyebrow">
          <Fingerprint size={17} /> About & privacy
        </p>
        <h1>
          Your trust.
          <br />
          <em>Your decision.</em>
        </h1>
        <p>
          TrustLens helps close the gap between what a digital message says and
          what it asks you to trust.
        </p>
      </header>
      <div className="about-body">
        <section>
          <h2>A practical tool for an uncertain digital world.</h2>
          <p>
            Built for UREEKA General Member Recruitment under “Building
            Resilience in an Uncertain World,” TrustLens explores the subtheme
            “Trusted & Secure Digital Society.” Students and everyday internet
            users deserve explanations they can inspect, without needing
            cybersecurity or legal expertise.
          </p>
          <p>
            The same principle connects both analyzers: reduce information
            asymmetry before a decision. Suspicious requests get context; dense
            policies become readable observations.
          </p>
        </section>
        <section className="privacy-principles">
          <h2>Privacy is part of the implementation.</h2>
          <div>
            <LockKeyhole size={23} />
            <p>
              <strong>Local analysis.</strong> The browser runs all rules.
              Submitted text and extracted evidence are never uploaded for
              analysis.
            </p>
          </div>
          <div>
            <HardDrive size={23} />
            <p>
              <strong>No saved messages.</strong> There is no account, history,
              database, local storage or session storage. Text stays in page
              memory until you clear it or reload. Navigating within TrustLens
              keeps your current case available; nothing is saved to browser
              storage.
            </p>
          </div>
          <div>
            <Network size={23} />
            <p>
              <strong>No tracking scripts.</strong> No third-party analytics,
              remote fonts or AI services. Analyzed URLs are never fetched or
              automatically opened.
            </p>
          </div>
          <p>
            The static host still receives ordinary page and asset requests,
            including standard connection metadata such as IP address. Don’t put
            sensitive text into a page URL. Source links on the methodology page
            open external sites only when you choose to follow them.
          </p>
        </section>
        <section>
          <h2>A companion for the investigation.</h2>
          <p>
            Sherpaw, our detective dog, adds a little encouragement as you
            explore. His expressions follow the engine’s concern labels. The
            evidence and formal recommendations always guide the analysis.
          </p>
        </section>
        <section>
          <h2>A reading aid with clear boundaries.</h2>
          <p>
            TrustLens is not a chatbot. It applies fixed, inspectable rules and
            returns reproducible results with exact evidence. It does not
            generate open-ended answers, authenticate senders, visit links or
            provide a legal compliance verdict.
          </p>
          <p>
            Rules can miss or misinterpret language. Always check a request
            independently when money, credentials or sensitive information are
            involved. Avoid pasting actual passwords, active OTPs, banking
            credentials or unnecessary personal details.
          </p>
          <Link to="/methodology" className="button button-secondary">
            Read the methodology
          </Link>
        </section>
      </div>
    </article>
  );
}
