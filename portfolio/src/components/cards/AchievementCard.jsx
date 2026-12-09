import "./AchievementCard.css";

export default function AchievementCard({ achievement }) {
  const { icon, category, value, description } = achievement;

  return (
    <article className="card card--interactive achievement-card">
      <div className="achievement-card__header">
        <span className="icon-tile" aria-hidden="true">
          {icon}
        </span>
        <span className="achievement-card__category">{category}</span>
      </div>

      <h2 className="achievement-card__value">{value}</h2>
      <p className="achievement-card__description">{description}</p>
    </article>
  );
}
