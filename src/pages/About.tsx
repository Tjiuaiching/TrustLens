import { Fingerprint, HardDrive, LockKeyhole, Network } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/context";

export function About() {
  const { t } = useLanguage();
  return (
    <article className="document-page about-page page-width">
      <header className="document-header">
        <p className="eyebrow">
          <Fingerprint size={17} />
          {t("nav.about")}
        </p>
        <h1>
          {t("about.title")}
          <br /> <em>{t("about.subtitle")}</em>
        </h1>
        <p>{t("about.intro")}</p>
      </header>
      <div className="about-layout">
        <div className="about-body">
          <section>
            <h2>{t("about.tool")}</h2>
            <p>{t("about.context")}</p>
            <p>{t("about.principle")}</p>
          </section>
          <section className="privacy-principles">
            <h2>{t("about.privacy")}</h2>
            <div>
              <LockKeyhole size={23} />
              <p>
                <strong>{t("about.localTitle")}</strong> {t("about.local")}
              </p>
            </div>
            <div>
              <HardDrive size={23} />
              <p>
                <strong>{t("about.storageTitle")}</strong> {t("about.storage")}
              </p>
            </div>
            <div>
              <Network size={23} />
              <p>
                <strong>{t("about.trackingTitle")}</strong>{" "}
                {t("about.tracking")}
              </p>
            </div>
            <p>{t("about.host")}</p>
          </section>
          <section>
            <h2>{t("about.companion")}</h2>
            <p>{t("about.sherpaw")}</p>
          </section>
          <section>
            <h2>{t("about.boundaries")}</h2>
            <p>{t("about.fixed")}</p>
            <p>{t("about.caution")}</p>
          </section>
          <p className="project-credit">{t("about.credit")}</p>
        </div>
        <aside
          className="about-summary"
          aria-labelledby="privacy-summary-title"
        >
          <h2 id="privacy-summary-title">{t("about.summary")}</h2>
          <ul>
            {(["Local", "Account", "Upload", "History"] as const).map(
              (item) => (
                <li key={item}>{t(`about.summary${item}`)}</li>
              ),
            )}
          </ul>
          <Link to="/methodology" className="text-button">
            {t("about.read")}
          </Link>
        </aside>
      </div>
    </article>
  );
}
