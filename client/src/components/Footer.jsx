import { NavLink } from "react-router-dom";
import { navLinks } from "../data/content";
import Newsletter from "./Newsletter";
import "./Footer.css";

const contactPlaceholders = ["Email", "Phone", "Address", "Social Media"];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col footer-col-brand">
          <div className="footer-logo">
            <span className="footer-logo-mark">N</span>
            NSK <span>Soft Tech</span>
          </div>
          <p className="footer-tagline">Your reliable tech partners.</p>
        </div>

        <div className="footer-col">
          <h4>Explore</h4>
          <ul>
            {navLinks
              .filter((l) => l.to !== "/")
              .map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to}>{link.label}</NavLink>
                </li>
              ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            {contactPlaceholders.map((item) => (
              <li key={item} className="footer-placeholder">
                {item} <span>(coming soon)</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Newsletter</h4>
          <p>Subscribe to stay informed about our products, services, and promotions.</p>
          <Newsletter />
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} NSK Soft Tech. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
