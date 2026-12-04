import { useLanguage } from "../i18n/context";
import { Link } from "react-router-dom";

export function NotFound() {
  const { t } = useLanguage();
  return (
    <div className="not-found page-width">
      <p className="eyebrow">{t("notFound.label")}</p>
      <h1>{t("notFound.title")}</h1>
      <p>{t("notFound.body")}</p>
      <Link className="button button-primary" to="/">
        {t("notFound.home")}
      </Link>
    </div>
  );
}
