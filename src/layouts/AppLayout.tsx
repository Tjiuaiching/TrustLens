import { useEffect, useReducer, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Globe2, Menu, X } from "lucide-react";
import { Logo } from "../components/Logo";
import { initialSessions, sessionReducer } from "../utils/analyzerSession";
import { useLanguage } from "../i18n/context";
import { translate, type TranslationKey } from "../i18n/translate";
import { startInvestigation } from "../utils/investigationNavigation";

export function AppLayout() {
  const { locale, setLocale, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [sessions, dispatch] = useReducer(
    sessionReducer,
    undefined,
    initialSessions,
  );
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  useEffect(() => {
    const titles: Record<string, TranslationKey> = {
      "/": "title.home",
      "/scam": "nav.scam",
      "/privacy": "title.privacy",
      "/methodology": "nav.methodology",
      "/about": "nav.about",
    };
    document.title = `TrustLens — ${translate(locale, titles[pathname] ?? "notFound.label")}`;
  }, [pathname, locale]);
  return (
    <div className="app-shell">
      <a href="#main" className="skip-link">
        {t("nav.skip")}
      </a>
      <header className="site-header">
        <div className="header-inner">
          <Link
            to="/"
            className="brand-link"
            aria-label={t("nav.home")}
            onClick={() => setOpen(false)}
          >
            <Logo />
          </Link>
          <button
            className="mobile-menu icon-button"
            aria-label={t(open ? "nav.close" : "nav.open")}
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav
            id="main-nav"
            className={open ? "main-nav is-open" : "main-nav"}
            aria-label={t("nav.main")}
          >
            <NavLink
              to="/scam"
              onClick={(event) => {
                if (pathname === "/")
                  startInvestigation(event, dispatch, "scam");
                setOpen(false);
              }}
            >
              {t("nav.scam")}
            </NavLink>
            <NavLink
              to="/privacy"
              onClick={(event) => {
                if (pathname === "/")
                  startInvestigation(event, dispatch, "privacy");
                setOpen(false);
              }}
            >
              {t("nav.privacy")}
            </NavLink>
            <NavLink to="/methodology" onClick={() => setOpen(false)}>
              {t("nav.methodology")}
            </NavLink>
            <div
              className="language-switch"
              role="group"
              aria-label={t("nav.language")}
            >
              <Globe2 size={16} aria-hidden="true" />
              <button
                type="button"
                lang="en"
                aria-label="English"
                aria-pressed={locale === "en"}
                onClick={() => setLocale("en")}
              >
                EN
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                lang="id"
                aria-label="Bahasa Indonesia"
                aria-pressed={locale === "id"}
                onClick={() => setLocale("id")}
              >
                ID
              </button>
            </div>
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <Outlet context={{ sessions, dispatch }} />
      </main>
      <footer className="site-footer">
        <div>
          <Logo small />
          <span>{t("title.home")}</span>
        </div>
        <Link to="/about">{t("nav.about")}</Link>
      </footer>
    </div>
  );
}
