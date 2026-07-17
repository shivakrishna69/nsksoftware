import { useState } from "react";
import "./ContactForm.css";

const initialForm = { name: "", email: "", phone: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus("success");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
      setErrorMessage(err.message);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-row">
        <label>
          Name
          <input type="text" name="name" required value={form.name} onChange={handleChange} />
        </label>
        <label>
          Email
          <input type="email" name="email" required value={form.email} onChange={handleChange} />
        </label>
      </div>

      <label>
        Phone (optional)
        <input type="tel" name="phone" value={form.phone} onChange={handleChange} />
      </label>

      <label>
        Message
        <textarea name="message" rows={5} required value={form.message} onChange={handleChange} />
      </label>

      <button type="submit" className="btn btn-primary" disabled={status === "loading"}>
        {status === "loading" ? "Sending..." : "Send Message"}
      </button>

      {status === "success" && (
        <p className="contact-form-note success">Thanks — we'll get back to you shortly.</p>
      )}
      {status === "error" && <p className="contact-form-note error">{errorMessage}</p>}
    </form>
  );
}
