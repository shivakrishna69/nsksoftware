import { Link } from "react-router-dom";
import { services } from "../data/content";
import { placeholderPhoto } from "../data/images";
import "./ServicesAccordion.css";

export default function ServicesAccordion() {
  return (
    <section className="section services-section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">What we do</span>
          <h2 className="section-heading">Services built around your product</h2>
        </div>

        <div className="services-teaser-grid">
          {services.map((service) => (
            <div className="services-teaser-card card" key={service.title}>
              <div className="services-teaser-image">
                <img src={placeholderPhoto(service.seed, 500, 340)} alt="" loading="lazy" />
              </div>
              <div className="services-teaser-body">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="services-teaser-cta">
          <Link to="/services" className="btn btn-ghost">
            View all services
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
