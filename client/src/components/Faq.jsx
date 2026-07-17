import { useState } from "react";
import { faqs } from "../data/content";
import "./Faq.css";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section">
      <div className="container faq-layout">
        <div className="faq-heading">
          <span className="eyebrow">FAQ</span>
          <h2 className="section-heading">
            Got Any
            <br />
            Questions?
          </h2>
          <p className="section-sub">
            Can&rsquo;t find what you&rsquo;re looking for? Reach out and we&rsquo;ll get back to
            you personally.
          </p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div className={`faq-item ${isOpen ? "active" : ""}`} key={faq.question}>
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>
                  <span className="faq-icon">{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && <div className="faq-answer">{faq.answer}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
