"use client";

import '../styles/contact.css';

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Get In <span>Touch</span></h2>
        <div className="contact-container">
          <div className="contact-form">
            <form onSubmit={(e) => { e.preventDefault(); alert('Thank you for your interest! We will contact you shortly.'); }}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" required placeholder="John Doe" />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" required placeholder="john@example.com" />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows={5} required placeholder="Tell us about your fitness goals..."></textarea>
              </div>
              <button type="submit" className="btn">Send Message</button>
            </form>
          </div>
          <div className="contact-info">
            <h3>Visit Us</h3>
            <div className="info-item">
              <h4>Location</h4>
              <p>Askari IV Main Rd, Askari IV Askari 4, Karachi</p>
            </div>
            <div className="info-item">
              <h4>Hours</h4>
              <p>Mon - Sat: 7:00 AM - 11:00 PM</p>
              <p>Sunday: Closed</p>
            </div>
            <div className="info-item">
              <h4>Contact</h4>
              <p>
                WhatsApp: <a href="https://wa.me/923095777720" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent)' }}>0309 5777720</a>
              </p>
              <p>Email: info@parallellifestyle.com</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
