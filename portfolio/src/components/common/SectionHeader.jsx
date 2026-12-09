import "./SectionHeader.css";

/** Eyebrow label + title + short description shown at the top of each section. */
export default function SectionHeader({ eyebrow, title, description }) {
  return (
    <header className="section-header">
      <span className="section-header__eyebrow">{eyebrow}</span>
      <h1 className="section-header__title">{title}</h1>
      {description && <p className="section-header__description">{description}</p>}
    </header>
  );
}
