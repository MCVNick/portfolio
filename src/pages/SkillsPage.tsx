import { skills } from "../data/site";

export function SkillsPage() {
  return (
    <section className="stack">
      <div className="section-heading">
        <p className="eyebrow">Toolbox</p>
        <h1>Skills</h1>
      </div>
      <ul className="skill-grid">
        {skills.map((skill) => (
          <li key={skill.name}>
            <a href={skill.href} target="_blank" rel="noopener noreferrer">
              <img src={skill.icon} alt="" />
              <span>{skill.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
