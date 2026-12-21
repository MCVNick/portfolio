import { Link } from "react-router-dom";
import { site } from "../data/site";

export function HomePage() {
  return (
    <section className="hero">
      <div className="hero__panel">
        <p className="eyebrow">Portfolio</p>
        <h1>{site.name}</h1>
        <h2>{site.title}</h2>
        <p className="hero__copy">
          Utah Valley University and DevMountain graduate. I enjoy solving
          problems, writing code, and building useful websites.
        </p>
        <div className="hero__actions">
          <Link className="button" to="/Projects">
            View projects
          </Link>
          <Link className="button button--ghost" to="/Contact-Me">
            Contact me
          </Link>
        </div>
      </div>
    </section>
  );
}
