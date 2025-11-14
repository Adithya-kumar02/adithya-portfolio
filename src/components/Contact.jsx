// src/components/Contact.jsx
import React from "react";

export default function Contact() {
  const onSubmit = (e) => {
    e.preventDefault();
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
      submitBtn.style.background = "#10b981";
      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        submitBtn.style.background = "";
        e.target.reset();
      }, 2000);
    }, 1500);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header fade-in">
          <h2>Get In Touch</h2>
          <p>Let's discuss opportunities and collaborate on exciting projects</p>
        </div>

        <div className="contact-content">
          <div className="contact-form fade-in">
            <form onSubmit={onSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" required />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="6" required />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
                <i className="fas fa-paper-plane" /> Send Message
              </button>
            </form>
          </div>

          <div className="contact-info fade-in">
            <h3>Let's Connect</h3>
            <p>I'm always open to discussing new opportunities, interesting projects, or just having a chat about technology and innovation.</p>
            <div className="social-links">
              <a className="social-link" title="GitHub" href="https://github.com/Adithya-kumar02"><i className="fab fa-github" /></a>
              <a className="social-link" title="LinkedIn" href="https://www.linkedin.com/in/adithya-kumarr/"><i className="fab fa-linkedin" /></a>
              <a className="social-link" title="Email" href="#"><i className="fas fa-envelope" /></a>
              <a className="social-link" title="Twitter" href="https://www.instagram.com/_.ad_i_th_ya._"><i className="fab fa-instagram" /></a>
            </div>

            <div style={{ marginTop: "2rem" }}>
              <p><i className="fas fa-envelope" style={{ marginRight: 10, color: "var(--accent)" }} /> adithyakumar2402@gmail.com</p>
              <p><i className="fas fa-phone" style={{ marginRight: 10, color: "var(--accent)" }} /> +91 6361600211</p>
              <p><i className="fas fa-map-marker-alt" style={{ marginRight: 10, color: "var(--accent)" }} /> Mangaluru, Karnataka, India</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
