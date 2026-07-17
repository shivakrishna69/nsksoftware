import { Link } from "react-router-dom";
import "./CtaBanner.css";

export default function CtaBanner() {
  return (
    <section className="section cta-section">
      <div className="container">
        <div className="cta-banner">
          <div className="cta-blob" aria-hidden="true" />
          <div className="cta-banner-inner">
            <h2>
              Need IT Solutions?
              <br />
              Let&rsquo;s start now
            </h2>
            <p>Tell us about your project and we&rsquo;ll come back with a clear plan.</p>
            <Link to="/contact" className="btn btn-primary">
              Get Free Consultation
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
