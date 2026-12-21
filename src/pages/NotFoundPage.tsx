import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <section className="content-card">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p>That page is not part of this portfolio.</p>
      <Link className="button" to="/">
        Back home
      </Link>
    </section>
  );
}
