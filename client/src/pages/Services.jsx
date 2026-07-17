import { Link } from "react-router-dom";
import { services } from "../data/content";
import PageHeader from "../components/PageHeader";
import { placeholderPhoto } from "../data/images";
import "./Services.css";

export default function Services() {
  return (
    <>
      <PageHeader
        eyebrow="What we do"
        title="Services"
        description="Web development, mobile apps, backend systems, and design — everything you need to build and run your product, delivered by one team."
      />

      <section className="section">
        <div className="container">
          <div className="services-grid">
            {services.map((service) => (
              <div className="service-card card" key={service.title}>
                <div className="service-card-image">
                  <img src={placeholderPhoto(service.seed, 600, 400)} alt="" loading="lazy" />
                </div>
                <div className="service-card-body">
                  <h2>{service.title}</h2>
                  <p>{service.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="services-cta">
            <Link to="/contact" className="btn btn-primary">
              Get Free Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
