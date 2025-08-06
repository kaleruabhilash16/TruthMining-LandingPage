import React from "react";
import "./HeroService.css";

export default function HeroService() {
  return (
    <section
      className="hero-service"
      aria-label="Professional Investigation Services"
    >
      <div className="inner">
        <div className="badge">Professional Investigation Services</div>

        <h1>Professional Investigation Services</h1>

        <p>Uncovering truth with precision and confidentiality</p>

        <div className="buttons">
          <a href="/contact" className="btn-primary">
            Get Free Consultation
          </a>
          <a href="/services" className="btn-outline">
            View Our Services
          </a>
        </div>
      </div>
    </section>
  );
}
