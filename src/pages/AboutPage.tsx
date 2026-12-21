import { site } from "../data/site";

export function AboutPage() {
  return (
    <section className="content-card">
      <p className="eyebrow">Introduction</p>
      <h1>About Me</h1>
      <p>{site.about}</p>
    </section>
  );
}
