import { projects } from "../data/content";
import { placeholderPhoto } from "../data/images";
import "./ProjectsCarousel.css";

export default function ProjectsCarousel() {
  return (
    <section className="section section-alt projects">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Selected Work</span>
          <h2 className="section-heading">Projects</h2>
          <p className="section-sub">
            As an IT company, we pride ourselves on delivering customized solutions that meet our
            clients&rsquo; unique needs — spanning web development, mobile development, cloud
            computing, cybersecurity, and digital marketing.
          </p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <div
              className={`project-card ${project.isPlaceholder ? "is-placeholder" : ""}`}
              key={project.title}
            >
              {!project.isPlaceholder && (
                <img
                  className="project-card-image"
                  src={placeholderPhoto(project.seed, 900, 700)}
                  alt=""
                  loading="lazy"
                />
              )}
              <div className="project-card-overlay" />
              <div className="project-card-content">
                <span className="pill-tag project-tag">{project.tag}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
