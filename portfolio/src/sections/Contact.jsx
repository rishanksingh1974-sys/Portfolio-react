import ContactCard from "../components/cards/ContactCard.jsx";
import SectionHeader from "../components/common/SectionHeader.jsx";
import { socials } from "../data/socials.js";

export default function Contact() {
  return (
    <section className="section">
      <SectionHeader
        eyebrow="Get In Touch"
        title="Let's Build Something Great Together."
        description="Have an interesting idea, opportunity, or project in mind? I'd love to connect and explore possibilities together."
      />

      <div className="card-grid" style={{ "--grid-min": "240px" }}>
        {socials.map((channel) => (
          <ContactCard key={channel.name} channel={channel} />
        ))}
      </div>
    </section>
  );
}
