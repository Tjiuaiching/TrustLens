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
import { useLanguage } from "../i18n/context";
import { categoryLabel, levelLabel, ruleTitle } from "../i18n/presentation";

export function Methodology() {
  const { t, locale } = useLanguage();
  const links = [
    { id: "how", key: "method.how" },
    { id: "score", key: "method.score" },
    { id: "rules", key: "method.rules" },
    { id: "coverage", key: "method.coverage" },
    { id: "limits", key: "method.limits" },
    { id: "sources", key: "method.sources" },
  ] as const;
  const sources = [
    {
      url: "https://consumer.ftc.gov/articles/how-avoid-scam",
      key: "method.ftcScam",
    },
    {
      url: "https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams",
      key: "method.ftcPhishing",
    },
    {
      url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/what-privacy-information-should-we-provide/",
      key: "method.ico",
    },
  ] as const;
  return (
    <article className="document-page page-width">
      <header className="document-header">
        <p className="eyebrow">
          <BookOpen size={16} />
          {t("nav.methodology")} ·{" "}
          {t("method.engine", { version: ENGINE_VERSION })}
        </p>
        <h1>
          {t("method.title")}
          <br /> <em>{t("method.subtitle")}</em>
        </h1>
        <p>{t("method.intro")}</p>
      </header>
      <div className="document-layout">
        <aside className="document-nav" aria-label={t("method.onPage")}>
          {links.map(({ id, key }) => (
            <a key={id} href={`#${id}`}>
              {t(key)}
            </a>
          ))}
        </aside>
        <div className="document-body">
          <section id="how">
            <p className="eyebrow">{t("method.transparent")}</p>
            <h2>{t("method.patterns")}</h2>
            <p>{t("method.process")}</p>
            <ol className="method-steps">
              {([1, 2, 3, 4] as const).map((step) => (
                <li key={step}>
                  <strong>{t(`method.step${step}.title`)}</strong>{" "}
                  {t(`method.step${step}.body`)}
                </li>
              ))}
            </ol>
            <div className="inline-note">
              <LockKeyhole size={20} />
              <p>{t("method.links")}</p>
            </div>
          </section>
          <section id="score">
            <h2>{t("method.number")}</h2>
            <p>{t("method.meaning")}</p>
            <pre className="formula">{t("method.formula")}</pre>
            <p>{t("method.capsBody")}</p>
            <div className="level-list">
              {LEVELS.map((level) => (
                <div key={level.min}>
                  <strong>
                    {level.min}–{level.max}
                  </strong>
                  <span>
                    {levelLabel(
                      { level: level.label, status: "complete" },
                      locale,
                    )}
                  </span>
                </div>
              ))}
            </div>
            <p>{t("method.example")}</p>
            <p className="callout">
              <FlaskConical size={20} />
              {t("method.prototype")}
            </p>
          </section>
          <section id="rules">
            <h2>{t("method.active")}</h2>
            <p>{t("method.zero")}</p>
            {(["scam", "privacy"] as const).map((mode) => (
              <div key={mode}>
                <h3>
                  {t(
                    mode === "scam"
                      ? "method.scamRules"
                      : "method.privacyRules",
                  )}
                </h3>
                <div className="table-scroll">
                  <table>
                    <caption className="sr-only">
                      {t("method.caption", { mode: t(`nav.${mode}`) })}
                    </caption>
                    <thead>
                      <tr>
                        <th>{t("finding.rule")}</th>
                        <th>{t("method.observation")}</th>
                        <th>{t("method.weight")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(mode === "scam" ? SCAM_RULES : PRIVACY_RULES).map(
                        (rule) => (
                          <tr key={rule.id}>
                            <td>{rule.id}</td>
                            <td>{ruleTitle(locale, rule.id, rule.title)}</td>
                            <td>{rule.weight}</td>
                          </tr>
                        ),
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
            <h3>{t("method.urls")}</h3>
            <p>{t("method.urlsBody")}</p>
            <p>{t("method.contextual")}</p>
            <p>{t("method.interpretation")}</p>
            <h3>{t("method.combined")}</h3>
            <ul>
              {COMPOUND_RULES.map((rule) => (
                <li key={rule.id}>
                  {rule.id}: {ruleTitle(locale, rule.id, rule.title)} —{" "}
                  {t("method.points", { count: rule.weight })}.
                </li>
              ))}
            </ul>
            <p>{t("method.proximity")}</p>
            <h3>{t("method.categoryCaps")}</h3>
            <div className="cap-grid">
              {CATEGORIES.map((category) => (
                <div key={category.id}>
                  <span>
                    {categoryLabel(locale, category.id, category.label)}
                  </span>
                  <strong>{category.cap}</strong>
                </div>
              ))}
            </div>
          </section>
          <section id="coverage">
            <h2>{t("method.disclosure")}</h2>
            <p>{t("method.topics")}</p>
            <p>{t("method.missing")}</p>
          </section>
          <section id="limits">
            <h2>{t("method.lensLimits")}</h2>
            <ul>
              {([1, 2, 3, 4, 5, 6] as const).map((n) => (
                <li key={n}>{t(`method.limit${n}`)}</li>
              ))}
            </ul>
          </section>
          <section id="sources">
            <h2>{t("method.ideas")}</h2>
            <p>{t("method.sourceIntro")}</p>
            {sources.map((source) => (
              <a
                key={source.key}
                className="source-link"
                href={source.url}
                target="_blank"
                rel="noreferrer"
              >
                {t(source.key)}
                <ExternalLink size={16} />
              </a>
            ))}
            <p>{t("method.affiliation")}</p>
            <Link to="/scam" className="button button-primary">
              {t("method.try")}
            </Link>
          </section>
        </div>
      </div>
    </article>
  );
}
