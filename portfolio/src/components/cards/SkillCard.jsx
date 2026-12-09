import "./SkillCard.css";

export default function SkillCard({ group }) {
  const { icon, title, description, skills } = group;

  return (
    <article className="card card--interactive skill-card">
      <span className="skill-card__icon" aria-hidden="true">
        {icon}
      </span>
      <h2 className="skill-card__title">{title}</h2>
      <p className="skill-card__description">{description}</p>

      <ul className="pill-list skill-card__skills">
        {skills.map((skill) => (
          <li key={skill} className="pill skill-card__skill">
            {skill}
          </li>
        ))}
      </ul>
    </article>
  );
}
