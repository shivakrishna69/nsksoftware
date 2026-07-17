import { Link } from "react-router-dom";
import heroBanner from "../assets/hero-banner.jpg";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-blob hero-blob-a" aria-hidden="true" />
      <div className="hero-blob hero-blob-b" aria-hidden="true" />

      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="eyebrow eyebrow-inverse">Web · Mobile · Backend · Design</span>
          <h1>
            <mark>YOUR</mark> RELIABLE
            <br />
            TECH PARTNERS
          </h1>
          <p>
            Websites, applications, dashboards and eCommerce systems. Delivered on time,
            maintained long-term and 24/7 supported by our team.
          </p>
          <div className="hero-actions">
            <Link to="/services" className="btn btn-primary">
              Explore Services
              <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Get Free Consultation
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-visual-frame">
            <img src={heroBanner} alt="Futuristic AI and technology interface" />
          </div>
          <div className="hero-float-card">
            <strong>500+</strong>
            <span>projects delivered</span>
          </div>
        </div>
      </div>
    </section>
  );
}
