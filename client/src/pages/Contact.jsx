import ContactForm from "../components/ContactForm";
import PageHeader from "../components/PageHeader";
import "./Contact.css";

const contactPlaceholders = [
  { label: "Email", value: "Not yet provided", icon: "✉" },
  { label: "Phone", value: "Not yet provided", icon: "☎" },
  { label: "Address", value: "Not yet provided", icon: "📍" },
  { label: "Social Media", value: "Not yet provided", icon: "🔗" },
];

export default function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="Let's talk"
        title="Got Any Questions?"
        description="Share your requirement and goals — we'll review and get back to you with next steps."
      />

      <section className="section">
        <div className="container contact-layout">
          <div className="contact-info">
            <h2>Contact Details</h2>
            {contactPlaceholders.map((item) => (
              <div className="contact-info-item" key={item.label}>
                <span className="contact-info-icon">{item.icon}</span>
                <div>
                  <strong>{item.label}</strong>
                  <span className="contact-info-value">{item.value}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="contact-form-card card">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
