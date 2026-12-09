import CodeTerminal from "../components/common/CodeTerminal.jsx";
import { profile } from "../data/profile.js";
import { socials } from "../data/socials.js";
import "./Home.css";

export default function Home() {
  return (
    <section className="section home">
      {/* Left card: photo, headline, bio, links */}
      <div className="card home__card home__profile">
        <figure className="home__photo">
          <img src={profile.photo} alt={profile.photoAlt} />
        </figure>

        <span className="home__status">
          <span className="home__status-dot" />
          {profile.status}
        </span>

        <h1 className="home__headline">
          From Intelligent Devices to <span className="text-gradient">Interactive Experiences</span>.
        </h1>

        <p className="home__subheadline">Bringing together IoT, Web Development &amp; Problem Solving</p>

        <p className="home__bio">
          I'm a Computer Science undergraduate passionate about building innovative solutions through technology. My
          interests span <strong>Full-Stack Web Development (MERN)</strong>, <strong>IoT</strong>, and{" "}
          <strong>Data Structures &amp; Algorithms in C++</strong>. I'm also a member of the{" "}
          <strong>Web Development team at GDG (Google Developer Groups)</strong>. Alongside exploring diverse domains,
          I maintain a strong academic foundation, securing a <strong>9.2 CGPA</strong> in my first year. With a{" "}
          <strong>JEE rank of 94,662</strong>, I'm driven by curiosity, continuous learning, and the ambition to turn
          ideas into impactful real-world solutions.
        </p>

        <div className="home__socials">
          {socials.map(({ name, icon, href }) => (
            <a
              key={name}
              href={href}
              className="btn btn--ghost btn--sm"
              title={`${name} profile`}
              {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
            >
              {icon} {name}
            </a>
          ))}
        </div>

        <ul className="pill-list home__skills">
          {profile.coreSkills.map((skill) => (
            <li key={skill} className="pill">
              {skill}
            </li>
          ))}
        </ul>
      </div>

      {/* Right card: code terminal + highlight stats */}
      <div className="card home__card home__details">
        <CodeTerminal fileName="developer.js" variableName="developer" value={profile.developerObject} />

        <div className="home__stats">
          {profile.highlights.map(({ value, label, caption }) => (
            <div key={label} className="home__stat">
              <p className="home__stat-value">{value}</p>
              <p className="home__stat-label">{label}</p>
              <p className="home__stat-caption">{caption}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
