import React from "react";
import { FaGithub, FaLinkedinIn, FaEnvelope } from "react-icons/fa";
const Contact = () => {
  return (
    <section id="Contact" className="contact">
      <div className="contact-container">
        <div className="contact-form-section">
          <h2>Contact</h2>
          <form
            className="contact-form"
            action="https://formsubmit.co/YOUR_EMAIL"
            method="POST"
          >
            <input
              type="hidden"
              name="_subject"
              value="New Portfolio Contact Message"
            />
            <input type="hidden" name="_captcha" value="false" />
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
            <button type="submit" className="contact-submit">
              Send Message <span>↗</span>
            </button>
          </form>
        </div>
        <div className="contact-info">
          <h2>Let's work together.</h2>
          <p>
            Have a question or want to work together? Feel free to send me a
            message. I'd love to hear from you.
          </p>
          <div className="social-links">
            <a
              href="https://github.com/chirag299051"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="YOUR_LINKEDIN_URL"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>
            <a href="mailto:YOUR_EMAIL" aria-label="Email">
              <FaEnvelope />
            </a>
          </div>
        </div>
      </div>
      <div className="copyright">
        Copyright © 2027 - <a href="http://chirag9.com">Chirag Singh</a>
      </div>
    </section>
  );
};
export default Contact;
