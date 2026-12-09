import { profile } from "../../data/profile.js";
import "./Footer.css";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__content">
        <span className="footer__signature">{profile.firstName}</span>
        <p className="footer__motto">{profile.motto}</p>
        <div className="footer__divider" />
        <p className="footer__copyright">
          © {CURRENT_YEAR} <span className="footer__name">{profile.name}</span>. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
