import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <div className="not-found page-width">
      <p className="eyebrow">Page not found · 404</p>
      <h1>A little off the path.</h1>
      <p>That page isn’t here. You can start a new analysis from home.</p>
      <Link className="button button-primary" to="/">
        Return home
      </Link>
    </div>
  );
}
