import SkillCard from "../components/cards/SkillCard.jsx";
import SectionHeader from "../components/common/SectionHeader.jsx";
import { skillGroups } from "../data/skills.js";

export default function Skills() {
  return (
    <section className="section">
      <SectionHeader
        eyebrow="My Tech Arsenal"
        title="Skills & Technologies"
        description="The tools and technologies I use to turn ideas into reality."
      />

      <div className="card-grid" style={{ "--grid-min": "420px" }}>
        {skillGroups.map((group) => (
          <SkillCard key={group.title} group={group} />
        ))}
      </div>
    </section>
  );
}
