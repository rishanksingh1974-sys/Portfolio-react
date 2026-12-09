import { ExternalLinkIcon } from "../common/Icons.jsx";
import "./ContactCard.css";

export default function ContactCard({ channel }) {
  const { icon, name, handle, href, cta, description } = channel;
  // mailto: links open the mail app, so only open web links in a new tab
  const isWebLink = href.startsWith("http");

  return (
    <article className="card card--interactive contact-card">
      <span className="icon-tile contact-card__icon" aria-hidden="true">
        {icon}
      </span>

      <h3 className="contact-card__name">{name}</h3>
      <p className="contact-card__handle">{handle}</p>
      <p className="contact-card__description">{description}</p>

      <a
        href={href}
        className="btn btn--ghost btn--block"
        {...(isWebLink && { target: "_blank", rel: "noopener noreferrer" })}
      >
        <span>{cta}</span>
        <ExternalLinkIcon />
      </a>
    </article>
  );
}
