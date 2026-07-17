import { whyChooseUs } from "../data/content";
import { featureIconMap } from "../icons/FeatureIcons";
import "./WhyChooseUs.css";

export default function WhyChooseUs() {
  return (
    <section className="section why-choose-us">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Why NSK Soft Tech</span>
          <h2 className="section-heading">Built for teams who can't afford downtime</h2>
        </div>

        <div className="why-grid">
          {whyChooseUs.map((item, i) => {
            const Icon = featureIconMap[item.icon];
            return (
              <div className="why-card card" key={item.title}>
                <span className="why-index">0{i + 1}</span>
                <div className="why-icon">
                  <Icon />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
