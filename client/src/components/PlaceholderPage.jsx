import { Link } from "react-router-dom";
import "./PlaceholderPage.css";

export default function PlaceholderPage({ title, description }) {
  return (
    <div className="placeholder-page">
      <div className="placeholder-icon">🛠</div>
      <span className="placeholder-badge">Content coming soon</span>
      <h1>{title}</h1>
      <p>{description}</p>
      <Link to="/contact" className="btn btn-primary">
        Get in touch
      </Link>
    </div>
  );
}
