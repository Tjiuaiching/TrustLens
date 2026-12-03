import { useEffect, useReducer, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Fingerprint, Menu, X } from "lucide-react";
import { Logo } from "../components/Logo";
import { initialSessions, sessionReducer } from "../utils/analyzerSession";

export function AppLayout() {
  const [open, setOpen] = useState(false);
  const [sessions, dispatch] = useReducer(
    sessionReducer,
    undefined,
    initialSessions,
  );
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const titles: Record<string, string> = {
      "/": "Understand before you trust.",
      "/scam": "Scam analyzer",
      "/privacy": "Privacy policy analyzer",
      "/methodology": "Our methodology",
      "/about": "About & privacy",
    };
    document.title = `TrustLens — ${titles[pathname] ?? "Page not found"}`;
  }, [pathname]);
  return (
    <div className="app-shell">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="site-header">
        <div className="header-inner">
          <Link
            to="/"
            className="brand-link"
            aria-label="TrustLens home"
            onClick={() => setOpen(false)}
          >
            <Logo />
          </Link>
          <button
            className="mobile-menu icon-button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav
            id="main-nav"
            className={open ? "main-nav is-open" : "main-nav"}
            aria-label="Main navigation"
          >
            <NavLink to="/scam" onClick={() => setOpen(false)}>
              Scam analyzer
            </NavLink>
            <NavLink to="/privacy" onClick={() => setOpen(false)}>
              Privacy analyzer
            </NavLink>
            <NavLink to="/methodology" onClick={() => setOpen(false)}>
              Our methodology
            </NavLink>
          </nav>
          <span className="header-private">
            <Fingerprint size={17} /> Private by design
          </span>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <Outlet context={{ sessions, dispatch }} />
      </main>
      <footer className="site-footer">
        <div>
          <Logo small />
          <span>Understand before you trust.</span>
        </div>
        <Link to="/about">About & privacy</Link>
      </footer>
    </div>
  );
}
