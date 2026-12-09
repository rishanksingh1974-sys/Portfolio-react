import "./Navbar.css";

/**
 * Floating pill-shaped navigation bar.
 * @param items    list of { id, label } — one button per section
 * @param activeId id of the section currently shown
 * @param onSelect called with the id of the clicked section
 */
export default function Navbar({ items, activeId, onSelect }) {
  return (
    <header className="navbar">
      <nav className="navbar__pill" aria-label="Main navigation">
        {items.map(({ id, label }) => {
          const isActive = id === activeId;

          return (
            <button
              key={id}
              type="button"
              className={`navbar__link ${isActive ? "navbar__link--active" : ""}`}
              aria-current={isActive ? "page" : undefined}
              onClick={() => onSelect(id)}
            >
              {label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
