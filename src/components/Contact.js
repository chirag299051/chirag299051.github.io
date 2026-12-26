import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  FaLinkedinIn,
  FaGithub,
  FaInstagram,
  FaFacebookF,
} from "react-icons/fa";

const Contact = () => {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus("");
    const templateParams = {
      from_name: e.target.name.value,
      from_email: e.target.email.value,
      message: e.target.message.value,
    };
    try {
      await emailjs.send(
        "service_7kcx0pb",
        "template_45njm23",
        templateParams,
        "GJPweZdJagKqHaAQL",
      );
      setStatus("Message sent successfully!");
      e.target.reset();
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("Failed to send message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="Contact" className="contact">
      <div className="contact-container">
        <div className="contact-form-section">
          <h2>Contact</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="Your name"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Your email address"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Your message..."
                required
              />
            </div>
            <button type="submit" className="contact-submit" disabled={sending}>
              {sending ? "Sending..." : "Send Message"} <span>↗</span>
            </button>
            <p className="form-status">{status || "\u00A0"}</p>
          </form>
        </div>
        <div className="contact-divider">
          <span></span>
        </div>
        <div className="contact-info">
          <h2>Let's work together.</h2>
          <p>
            Have a question or want to work together? Feel free to send me a
            message. I'd love to hear from you.
          </p>
          <div className="social-links">
            <a
              href="https://www.linkedin.com/in/chirag9/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="https://github.com/chirag299051"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.instagram.com/chirag.singh92/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.facebook.com/chirag1509"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>
          </div>
        </div>
      </div>
      <div className="copyright">
        Copyright © {new Date().getFullYear()} -{" "}
        <a href="https://chirag9.com">Chirag Singh</a>
      </div>
    </section>
  );
};

export default Contact;
