import { useEffect, useState } from "react";
import { testimonials } from "../data/content";
import { placeholderAvatar } from "../data/images";
import "./Testimonials.css";

export default function Testimonials() {
  const pairs = [];
  for (let i = 0; i < testimonials.length; i += 2) {
    pairs.push(testimonials.slice(i, i + 2));
  }

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % pairs.length);
    }, 5000);
    return () => clearInterval(id);
  }, [pairs.length]);

  return (
    <section className="section section-alt testimonials">
      <div className="container">
        <div className="testimonials-header">
          <div>
            <span className="eyebrow">Client Stories</span>
            <h2 className="section-heading">What partners say about working with us</h2>
          </div>
          <div className="testimonials-nav">
            <button
              type="button"
              aria-label="Previous"
              onClick={() => setIndex((i) => (i - 1 + pairs.length) % pairs.length)}
            >
              &larr;
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={() => setIndex((i) => (i + 1) % pairs.length)}
            >
              &rarr;
            </button>
          </div>
        </div>

        <div className="testimonial-pair">
          {pairs[index].map((t) => (
            <div className="testimonial-card card" key={t.name}>
              <span className="testimonial-quote-mark">&ldquo;</span>
              <h3>{t.title}</h3>
              <p>{t.quote}</p>
              <div className="testimonial-author">
                <img
                  className="testimonial-avatar"
                  src={placeholderAvatar(t.name)}
                  alt={t.name}
                  loading="lazy"
                />
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="testimonials-dots">
          {pairs.map((_, i) => (
            <button
              key={i}
              type="button"
              className={i === index ? "is-active" : ""}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
