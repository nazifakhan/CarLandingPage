import { useState } from "react";
import { FaEnvelope, FaUser, FaCommentDots, FaPaperPlane, FaShieldAlt } from "react-icons/fa";
import "../styles/Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        alert("Your details have been submitted successfully!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        alert("Error submitting form. Please try again.");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("Server error. Please try again later.");
    }
  };

  return (
    <div className="contact-section">
      <div className="contact-intro">
        <span className="contact-eyebrow">AUTOLUX CONCIERGE</span>
        <h2 className="contact-title">Get in <span>Touch</span></h2>
        <p>We'd love to hear from you. Reach out for a personal consultation, a viewing, or any questions.</p>
      </div>
      <form className="public-contact-form" onSubmit={handleSubmit}>
        <div className="contact-form-heading">
          <span className="contact-form-icon"><FaEnvelope aria-hidden="true" /></span>
          <span>Send us a message</span>
        </div>
        <label className="contact-field">
          <span>Your name</span>
          <span className="contact-input-wrap">
            <FaUser aria-hidden="true" />
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              autoComplete="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </span>
        </label>
        <label className="contact-field">
          <span>Email address</span>
          <span className="contact-input-wrap">
            <FaEnvelope aria-hidden="true" />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </span>
        </label>
        <label className="contact-field">
          <span>Your message</span>
          <span className="contact-input-wrap contact-message-wrap">
            <FaCommentDots aria-hidden="true" />
            <textarea
              name="message"
              placeholder="Tell us how we can help..."
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            />
          </span>
        </label>
        <button type="submit" className="submit-btn">
          <FaPaperPlane aria-hidden="true" /> Send enquiry
        </button>
        <p className="contact-privacy"><FaShieldAlt aria-hidden="true" /> Your information is private and secure.</p>
      </form>
    </div>
  );
}
