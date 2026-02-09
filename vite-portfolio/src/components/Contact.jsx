import { useState } from "react";
import "../styles/contact.css";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);

  function onChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  function onSubmit(e) {
    e.preventDefault();
    // Placeholder submit: you can integrate EmailJS, Formspree, or your backend later.
    if (!form.name || !form.email || !form.message) {
      setStatus("Please fill out all fields.");
      return;
    }
    setStatus("Thanks! Your message has been recorded.");
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <section id="contact" className="anchor-offset section-bg">
      <div className="container fade-in">
        <h2 className="section-title">Contact</h2>
        <div className="grid grid-2">
          <div className="contact-side card">
            <h3>Let’s connect</h3>
            <p className="text-muted">
              I’m actively looking for web development opportunities. Reach out—happy to share more work.
            </p>
            <ul className="links">
              <li><a href="mailto:nilam@example.com">Email: nilam@example.com</a></li>
              <li><a href="https://github.com/your-username" target="_blank" rel="noreferrer">GitHub</a></li>
              <li><a href="https://www.linkedin.com/in/your-username" target="_blank" rel="noreferrer">LinkedIn</a></li>
            </ul>
          </div>

          <form className="contact-form card" onSubmit={onSubmit}>
            <div className="field">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" value={form.name} onChange={onChange} placeholder="Your name" />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" value={form.email} onChange={onChange} placeholder="you@example.com" />
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" value={form.message} onChange={onChange} placeholder="Tell me about your project or role" />
            </div>
            <button className="button" type="submit">Send message</button>
            {status && <p className="status">{status}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
