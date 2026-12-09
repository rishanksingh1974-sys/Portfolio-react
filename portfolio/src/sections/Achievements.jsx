import AchievementCard from "../components/cards/AchievementCard.jsx";
import SectionHeader from "../components/common/SectionHeader.jsx";
import { achievements } from "../data/achievements.js";

export default function Achievements() {
  return (
    <section className="section">
      <SectionHeader
        eyebrow="My Journey So Far"
        title="Achievements & Milestones"
        description="A reflection of dedication, continuous learning, and technical milestones."
      />

      <div className="card-grid" style={{ "--grid-min": "320px" }}>
        {achievements.map((achievement) => (
          <AchievementCard key={achievement.category} achievement={achievement} />
        ))}
      </div>
    </section>
  );
}
